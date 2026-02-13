/**
 * Weather Service using Open-Meteo API (No API Key Required!)
 * با پشتیبانی کامل از Session Isolation
 */

import { prisma } from './prisma';
import type { WeatherData, ForecastData, CityData } from './types';

const OPEN_METEO_BASE_URL = 'https://api.open-meteo.com/v1';
const GEOCODING_API = 'https://geocoding-api.open-meteo.com/v1';
const UPDATE_THRESHOLD_MINUTES = 10;

/**
 * Normalize city name - capitalize each word properly
 * Example: "new york" -> "New York", "los angeles" -> "Los Angeles"
 */
function normalizeCityName(cityName: string): string {
  return cityName
    .trim()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

// Persian city names mapping
const PERSIAN_CITY_NAMES: Record<string, string> = {
  'Tehran': 'تهران',
  'Mashhad': 'مشهد',
  'Isfahan': 'اصفهان',
  'Shiraz': 'شیراز',
  'Tabriz': 'تبریز',
  'Karaj': 'کرج',
  'Ahvaz': 'اهواز',
  'Qom': 'قم',
  'Kermanshah': 'کرمانشاه',
  'Rasht': 'رشت',
  'London': 'لندن',
  'Paris': 'پاریس',
  'New York': 'نیویورک',
  'Tokyo': 'توکیو',
  'Dubai': 'دبی',
  'Istanbul': 'استانبول',
};

// Weather code to condition mapping
const WEATHER_CODE_MAP: Record<number, { condition: string; description: string }> = {
  0: { condition: 'Clear', description: 'آسمان صاف' },
  1: { condition: 'Clear', description: 'عمدتاً صاف' },
  2: { condition: 'Clouds', description: 'نیمه ابری' },
  3: { condition: 'Clouds', description: 'ابری' },
  45: { condition: 'Fog', description: 'مه' },
  48: { condition: 'Fog', description: 'مه یخ زده' },
  51: { condition: 'Drizzle', description: 'نم نم باران خفیف' },
  53: { condition: 'Drizzle', description: 'نم نم باران متوسط' },
  55: { condition: 'Drizzle', description: 'نم نم باران شدید' },
  61: { condition: 'Rain', description: 'باران خفیف' },
  63: { condition: 'Rain', description: 'باران متوسط' },
  65: { condition: 'Rain', description: 'باران شدید' },
  71: { condition: 'Snow', description: 'برف خفیف' },
  73: { condition: 'Snow', description: 'برف متوسط' },
  75: { condition: 'Snow', description: 'برف شدید' },
  77: { condition: 'Snow', description: 'دانه برف' },
  80: { condition: 'Rain', description: 'رگبار خفیف' },
  81: { condition: 'Rain', description: 'رگبار متوسط' },
  82: { condition: 'Rain', description: 'رگبار شدید' },
  85: { condition: 'Snow', description: 'بارش برف خفیف' },
  86: { condition: 'Snow', description: 'بارش برف شدید' },
  95: { condition: 'Thunderstorm', description: 'رعد و برق' },
  96: { condition: 'Thunderstorm', description: 'رعد و برق با تگرگ خفیف' },
  99: { condition: 'Thunderstorm', description: 'رعد و برق با تگرگ شدید' },
};

interface GeocodingResult {
  results?: Array<{
    name: string;
    latitude: number;
    longitude: number;
    country: string;
    country_code: string;
  }>;
}

interface OpenMeteoWeatherResponse {
  current: {
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
    pressure_msl: number;
    cloud_cover: number;
  };
  daily: {
    sunrise: string[];
    sunset: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
  };
}

/**
 * Get coordinates for a city name
 */
async function getCityCoordinates(cityName: string): Promise<{ lat: number; lon: number; country: string }> {
  const url = `${GEOCODING_API}/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error('خطا در جستجوی شهر');
  }
  
  const data: GeocodingResult = await response.json();
  
  if (!data.results || data.results.length === 0) {
    throw new Error('شهر مورد نظر یافت نشد');
  }
  
  const result = data.results[0];
  return {
    lat: result.latitude,
    lon: result.longitude,
    country: result.country_code.toUpperCase(),
  };
}

/**
 * Get weather by coordinates with session support
 */
export async function getWeatherByCoordinates(lat: number, lon: number, sessionId: string = 'default'): Promise<WeatherData> {
  // First, get city name from coordinates using reverse geocoding
  let cityName = 'Unknown Location';
  let country = 'XX';
  
  try {
    const geoUrl = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1&accept-language=en`;
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    
    const geoResponse = await fetch(geoUrl, {
      headers: {
        'User-Agent': 'WeatherMonitoringApp/1.0',
      },
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    
    if (geoResponse.ok) {
      const geoData: any = await geoResponse.json();
      const address = geoData.address || {};
      
      cityName = address.city || 
                 address.town || 
                 address.village || 
                 address.municipality || 
                 address.county ||
                 address.state ||
                 geoData.name ||
                 'Unknown Location';
      
      country = address.country_code?.toUpperCase() || 'XX';
    }
  } catch (error) {
    console.error('Geocoding error:', error);
  }

  // Normalize city name BEFORE using it
  // This ensures consistent naming across all operations
  const normalizedCityName = normalizeCityName(cityName);
  
  console.log('getWeatherByCoordinates:', {
    original: cityName,
    normalized: normalizedCityName,
    sessionId
  });

  const url = `${OPEN_METEO_BASE_URL}/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,cloud_cover&daily=sunrise,sunset,temperature_2m_max,temperature_2m_min&timezone=auto`;
  
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);
  
  try {
    const response = await fetch(url, { 
      signal: controller.signal,
      next: { revalidate: 0 } 
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error('خطا در دریافت اطلاعات هواشناسی');
    }

    const apiData: OpenMeteoWeatherResponse = await response.json();
    
    // Find or create city with session isolation
    let city = await prisma.city.findFirst({
      where: { 
        name: normalizedCityName,
        sessionId: sessionId
      },
    });

    if (!city) {
      city = await prisma.city.create({
        data: {
          name: normalizedCityName,
          nameFa: PERSIAN_CITY_NAMES[normalizedCityName] || normalizedCityName,
          country: country,
          lat: lat,
          lon: lon,
          sessionId: sessionId,
        },
      });
    }

    const weatherInfo = WEATHER_CODE_MAP[apiData.current.weather_code] || {
      condition: 'Unknown',
      description: 'نامشخص',
    };

    // Save weather record
    const record = await prisma.weatherRecord.create({
      data: {
        temperature: apiData.current.temperature_2m,
        tempMin: apiData.daily.temperature_2m_min[0],
        tempMax: apiData.daily.temperature_2m_max[0],
        feelsLike: apiData.current.apparent_temperature,
        humidity: apiData.current.relative_humidity_2m,
        condition: weatherInfo.condition,
        description: weatherInfo.description,
        windSpeed: apiData.current.wind_speed_10m,
        windDeg: apiData.current.wind_direction_10m,
        pressure: apiData.current.pressure_msl,
        cloudiness: apiData.current.cloud_cover,
        sunrise: new Date(apiData.daily.sunrise[0]),
        sunset: new Date(apiData.daily.sunset[0]),
        cityId: city.id,
      },
    });

    return {
      id: record.id,
      temperature: record.temperature,
      tempMin: record.tempMin || undefined,
      tempMax: record.tempMax || undefined,
      feelsLike: record.feelsLike || undefined,
      humidity: record.humidity,
      condition: record.condition,
      description: record.description || undefined,
      windSpeed: record.windSpeed || undefined,
      windDeg: record.windDeg || undefined,
      pressure: record.pressure || undefined,
      cloudiness: record.cloudiness || undefined,
      sunrise: record.sunrise || undefined,
      sunset: record.sunset || undefined,
      createdAt: record.createdAt,
      cityName: city.name,
      cityNameFa: city.nameFa || undefined,
      country: city.country || undefined,
      lat: city.lat || undefined,
      lon: city.lon || undefined,
      isFavorite: city.isFavorite,
    };
  } catch (error) {
    clearTimeout(timeoutId);
    console.error('Weather fetch error:', error);
    throw new Error('خطا در دریافت اطلاعات هواشناسی');
  }
}

/**
 * Get enhanced weather data with session support
 */
export async function getEnhancedWeatherData(cityName: string, sessionId: string = 'default'): Promise<WeatherData> {
  const normalizedCityName = normalizeCityName(cityName);
  
  if (!normalizedCityName) {
    throw new Error('نام شهر الزامی است');
  }

  // Find city in database with session isolation
  let city = await prisma.city.findFirst({
    where: { 
      name: normalizedCityName,
      sessionId: sessionId
    },
    include: {
      weatherRecords: {
        orderBy: { createdAt: 'desc' },
        take: 1,
      },
    },
  });

  const latestRecord = city?.weatherRecords[0];
  let shouldFetchNewData = false;

  if (!latestRecord) {
    shouldFetchNewData = true;
  } else {
    const now = new Date();
    const diffInMinutes = (now.getTime() - latestRecord.createdAt.getTime()) / (1000 * 60);
    if (diffInMinutes > UPDATE_THRESHOLD_MINUTES) {
      shouldFetchNewData = true;
    }
  }

  if (shouldFetchNewData) {
    // Get coordinates
    const coords = await getCityCoordinates(normalizedCityName);
    
    const url = `${OPEN_METEO_BASE_URL}/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,cloud_cover&daily=sunrise,sunset,temperature_2m_max,temperature_2m_min&timezone=auto`;
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);
    
    try {
      const response = await fetch(url, { 
        signal: controller.signal,
        next: { revalidate: 0 } 
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error('خطا در دریافت اطلاعات هواشناسی');
      }

      const apiData: OpenMeteoWeatherResponse = await response.json();

      if (!city) {
        city = await prisma.city.create({
          data: {
            name: normalizedCityName,
            nameFa: PERSIAN_CITY_NAMES[normalizedCityName] || normalizedCityName,
            country: coords.country,
            lat: coords.lat,
            lon: coords.lon,
            sessionId: sessionId,
          },
          include: {
            weatherRecords: true,
          },
        });
      } else {
        city = await prisma.city.update({
          where: { id: city.id },
          data: {
            country: coords.country,
            lat: coords.lat,
            lon: coords.lon,
          },
          include: {
            weatherRecords: true,
          },
        });
      }

      const weatherInfo = WEATHER_CODE_MAP[apiData.current.weather_code] || {
        condition: 'Unknown',
        description: 'نامشخص',
      };

      const newRecord = await prisma.weatherRecord.create({
        data: {
          temperature: apiData.current.temperature_2m,
          tempMin: apiData.daily.temperature_2m_min[0],
          tempMax: apiData.daily.temperature_2m_max[0],
          feelsLike: apiData.current.apparent_temperature,
          humidity: apiData.current.relative_humidity_2m,
          condition: weatherInfo.condition,
          description: weatherInfo.description,
          windSpeed: apiData.current.wind_speed_10m,
          windDeg: apiData.current.wind_direction_10m,
          pressure: apiData.current.pressure_msl,
          cloudiness: apiData.current.cloud_cover,
          sunrise: new Date(apiData.daily.sunrise[0]),
          sunset: new Date(apiData.daily.sunset[0]),
          cityId: city.id,
        },
      });

      // Add to search history with session
      if (city) {
        await prisma.searchHistory.create({
          data: { 
            cityName: city.name,
            sessionId: sessionId
          },
        });
      }

      return {
        id: newRecord.id,
        temperature: newRecord.temperature,
        tempMin: newRecord.tempMin || undefined,
        tempMax: newRecord.tempMax || undefined,
        feelsLike: newRecord.feelsLike || undefined,
        humidity: newRecord.humidity,
        condition: newRecord.condition,
        description: newRecord.description || undefined,
        windSpeed: newRecord.windSpeed || undefined,
        windDeg: newRecord.windDeg || undefined,
        pressure: newRecord.pressure || undefined,
        cloudiness: newRecord.cloudiness || undefined,
        sunrise: newRecord.sunrise || undefined,
        sunset: newRecord.sunset || undefined,
        createdAt: newRecord.createdAt,
        cityName: city?.name || normalizedCityName,
        cityNameFa: city?.nameFa || undefined,
        country: city?.country || undefined,
        lat: city?.lat || undefined,
        lon: city?.lon || undefined,
        isFavorite: city?.isFavorite || false,
      };
    } catch (error) {
      clearTimeout(timeoutId);
      console.error('Weather API fetch error:', error);
      throw new Error('خطا در دریافت اطلاعات هواشناسی');
    }
  }

  // Return cached data
  return {
    id: latestRecord!.id,
    temperature: latestRecord!.temperature,
    tempMin: latestRecord!.tempMin || undefined,
    tempMax: latestRecord!.tempMax || undefined,
    feelsLike: latestRecord!.feelsLike || undefined,
    humidity: latestRecord!.humidity,
    condition: latestRecord!.condition,
    description: latestRecord!.description || undefined,
    windSpeed: latestRecord!.windSpeed || undefined,
    windDeg: latestRecord!.windDeg || undefined,
    pressure: latestRecord!.pressure || undefined,
    cloudiness: latestRecord!.cloudiness || undefined,
    sunrise: latestRecord!.sunrise || undefined,
    sunset: latestRecord!.sunset || undefined,
    createdAt: latestRecord!.createdAt,
    cityName: city!.name,
    cityNameFa: city!.nameFa || undefined,
    country: city!.country || undefined,
    lat: city!.lat || undefined,
    lon: city!.lon || undefined,
    isFavorite: city!.isFavorite,
  };
}

/**
 * Get 7-day forecast with session support
 */
export async function get7DayForecast(cityName: string, sessionId: string = 'default'): Promise<ForecastData[]> {
  // Normalize city name - capitalize each word properly
  const normalizedCityName = normalizeCityName(cityName);
  
  const city = await prisma.city.findFirst({
    where: { 
      name: normalizedCityName,
      sessionId: sessionId
    },
  });

  if (!city || !city.lat || !city.lon) {
    throw new Error('شهر یافت نشد');
  }

  const url = `${OPEN_METEO_BASE_URL}/forecast?latitude=${city.lat}&longitude=${city.lon}&daily=temperature_2m_max,temperature_2m_min,weather_code,precipitation_probability_mean,wind_speed_10m_max&timezone=auto`;
  
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(url, { 
      signal: controller.signal,
      next: { revalidate: 0 } 
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error('خطا در دریافت پیش‌بینی هوا');
    }

    const apiData: any = await response.json();

    // Clear old forecasts
    await prisma.forecast.deleteMany({
      where: { cityId: city.id },
    });

    const forecasts: ForecastData[] = [];
    
    for (let i = 0; i < Math.min(7, apiData.daily.time.length); i++) {
      const weatherInfo = WEATHER_CODE_MAP[apiData.daily.weather_code[i]] || {
        condition: 'Unknown',
        description: 'نامشخص',
      };

      const forecast = await prisma.forecast.create({
        data: {
          date: new Date(apiData.daily.time[i]),
          tempMin: apiData.daily.temperature_2m_min[i],
          tempMax: apiData.daily.temperature_2m_max[i],
          condition: weatherInfo.condition,
          description: weatherInfo.description,
          humidity: 0,
          windSpeed: apiData.daily.wind_speed_10m_max[i],
          pop: apiData.daily.precipitation_probability_mean[i] / 100,
          cityId: city.id,
        },
      });

      forecasts.push({
        id: forecast.id,
        date: forecast.date,
        tempMin: forecast.tempMin,
        tempMax: forecast.tempMax,
        condition: forecast.condition,
        description: forecast.description || undefined,
        humidity: forecast.humidity,
        windSpeed: forecast.windSpeed || undefined,
        pop: forecast.pop || undefined,
      });
    }

    return forecasts;
  } catch (error) {
    clearTimeout(timeoutId);
    console.error('Forecast fetch error:', error);
    throw new Error('خطا در دریافت پیش‌بینی هوا');
  }
}

/**
 * Toggle favorite status with session support
 */
export async function toggleFavorite(cityName: string, sessionId: string = 'default'): Promise<boolean> {
  // Normalize city name - capitalize each word properly
  const normalizedCityName = normalizeCityName(cityName);
  
  console.log('Toggle favorite called:', { 
    original: cityName, 
    normalized: normalizedCityName, 
    sessionId 
  });
  
  // Try to find city with normalized name first
  let city = await prisma.city.findFirst({
    where: { 
      name: normalizedCityName,
      sessionId: sessionId
    },
  });

  console.log('City search with normalized name:', city ? { id: city.id, name: city.name, sessionId: city.sessionId } : 'NOT FOUND');

  // If not found, try with original name (case-insensitive search)
  if (!city) {
    console.log('Trying case-insensitive search with original name:', cityName.trim());
    city = await prisma.city.findFirst({
      where: { 
        name: {
          equals: cityName.trim(),
          mode: 'insensitive'
        },
        sessionId: sessionId
      },
    });
    console.log('Case-insensitive search result:', city ? { id: city.id, name: city.name, sessionId: city.sessionId } : 'NOT FOUND');
  }

  // If still not found, try to find ANY city with this name (ignore sessionId)
  if (!city) {
    console.log('Trying to find city without sessionId filter');
    const allCities = await prisma.city.findMany({
      where: {
        name: {
          equals: normalizedCityName,
          mode: 'insensitive'
        }
      }
    });
    console.log('All cities with this name:', allCities.map(c => ({ id: c.id, name: c.name, sessionId: c.sessionId })));
  }

  if (!city) {
    const errorMsg = `شهر "${cityName}" با sessionId "${sessionId}" پیدا نشد. ابتدا باید شهر را جستجو کنید`;
    console.error(errorMsg);
    throw new Error(errorMsg);
  }

  console.log('Updating city favorite status:', { 
    cityId: city.id, 
    currentFavorite: city.isFavorite, 
    newFavorite: !city.isFavorite 
  });

  const updated = await prisma.city.update({
    where: { id: city.id },
    data: { isFavorite: !city.isFavorite },
  });

  console.log('City updated successfully:', { id: updated.id, name: updated.name, isFavorite: updated.isFavorite });

  return updated.isFavorite;
}

/**
 * Get favorite cities with session support
 */
export async function getFavoriteCities(sessionId: string = 'default'): Promise<CityData[]> {
  const cities = await prisma.city.findMany({
    where: { 
      isFavorite: true,
      sessionId: sessionId
    },
    orderBy: { updatedAt: 'desc' },
  });

  return cities.map((city) => ({
    id: city.id,
    name: city.name,
    nameFa: city.nameFa || undefined,
    country: city.country || undefined,
    lat: city.lat || undefined,
    lon: city.lon || undefined,
    isFavorite: city.isFavorite,
  }));
}

/**
 * Get all cities from database with session support
 */
export async function getAllCities(sessionId: string = 'default') {
  const cities = await prisma.city.findMany({
    where: { sessionId },
    orderBy: { updatedAt: 'desc' },
    distinct: ['name'],
  });

  return cities.map((city) => city.name);
}

/**
 * Get historical weather data for a city with session support
 */
export async function getHistoricalWeatherData(cityName: string, sessionId: string = 'default', limit: number = 24) {
  // Normalize city name - capitalize each word properly
  const normalizedCityName = normalizeCityName(cityName);
  
  const city = await prisma.city.findFirst({
    where: { 
      name: normalizedCityName,
      sessionId: sessionId
    },
    include: {
      weatherRecords: {
        orderBy: { createdAt: 'desc' },
        take: limit,
      },
    },
  });

  if (!city) {
    throw new Error('شهر یافت نشد');
  }

  return city.weatherRecords.map((record: any) => ({
    id: record.id,
    temperature: record.temperature,
    humidity: record.humidity,
    condition: record.condition,
    description: record.description,
    createdAt: record.createdAt,
  }));
}

// Backward compatibility exports (deprecated - use session-aware versions)
export const getCurrentWeather = (cityName: string) => getEnhancedWeatherData(cityName, 'default');
