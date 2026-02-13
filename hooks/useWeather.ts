import { useState } from 'react';
import { WeatherData, ForecastData } from '@/lib/types';
import { weatherService } from '@/services/weatherService';
import { isPersian, persianToEnglish } from '@/lib/cityMapping';
import { useSession } from './useSession';

interface UseWeatherReturn {
  weather: WeatherData | null;
  forecast: ForecastData[];
  loading: boolean;
  error: string | null;
  detectingLocation: boolean;
  setWeather: (weather: WeatherData | null) => void;
  setForecast: (forecast: ForecastData[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setDetectingLocation: (detecting: boolean) => void;
  fetchWeather: (city: string) => Promise<void>;
  fetchWeatherByCoordinates: (lat: number, lon: number) => Promise<void>;
  fetchForecast: (city: string) => Promise<void>;
  toggleFavorite: () => Promise<void>;
}

export const useWeather = (
  onSuccess?: (message: string) => void,
  onError?: (message: string) => void
): UseWeatherReturn => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [detectingLocation, setDetectingLocation] = useState(true);
  const sessionId = useSession();

  const fetchWeather = async (city: string) => {
    if (!city.trim()) {
      setError('لطفاً نام شهر را وارد کنید');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // اگر فارسی است، به انگلیسی تبدیل کن
      const searchCity = isPersian(city) ? persianToEnglish(city) : city;
      
      // Wait for sessionId to be ready
      const currentSessionId = sessionId || 'default';
      
      const data = await weatherService.getCurrentWeather(searchCity, currentSessionId);
      setWeather(data);
      onSuccess?.('اطلاعات آب و هوا دریافت شد');
      
      // Fetch forecast after sessionId is ready
      if (currentSessionId) {
        fetchForecast(searchCity).catch(() => {
          // Forecast unavailable, continuing without it
        });
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'خطایی رخ داد';
      setError(message);
      onError?.(message);
    } finally {
      setLoading(false);
      setDetectingLocation(false);
    }
  };

  const fetchWeatherByCoordinates = async (lat: number, lon: number) => {
    setLoading(true);
    try {
      // Wait for sessionId to be ready
      const currentSessionId = sessionId || 'default';
      
      const data = await weatherService.getWeatherByCoordinates(lat, lon, currentSessionId);
      setWeather(data);
      onSuccess?.(`آب و هوای ${data.cityNameFa || data.cityName}`);
      
      // Fetch forecast after sessionId is ready
      if (currentSessionId) {
        fetchForecast(data.cityName).catch(() => {
          // Forecast unavailable, continuing without it
        });
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'خطایی رخ داد';
      setError(message);
      onError?.('خطا در دریافت اطلاعات');
    } finally {
      setLoading(false);
      setDetectingLocation(false);
    }
  };

  const fetchForecast = async (city: string) => {
    try {
      // Make sure sessionId is available before calling API
      if (!sessionId) {
        console.warn('SessionId not ready yet, skipping forecast');
        return;
      }
      const data = await weatherService.getForecast(city, sessionId);
      setForecast(data);
    } catch (err) {
      console.error('Forecast error:', err);
      // Don't show error to user, weather data is more important
    }
  };

  const toggleFavorite = async () => {
    if (!weather) return;

    // Make sure sessionId is ready
    if (!sessionId) {
      onError?.('در حال بارگذاری، لطفاً کمی صبر کنید');
      return;
    }

    try {
      const result = await weatherService.toggleFavorite(weather.cityName, sessionId);
      setWeather({ ...weather, isFavorite: result.isFavorite });
      onSuccess?.(result.isFavorite ? 'به علاقه‌مندی‌ها اضافه شد' : 'از علاقه‌مندی‌ها حذف شد');
    } catch (err) {
      console.error('Toggle favorite error:', err);
      const errorMessage = err instanceof Error ? err.message : 'خطا در به‌روزرسانی علاقه‌مندی‌ها';
      onError?.(errorMessage);
    }
  };

  return {
    weather,
    forecast,
    loading,
    error,
    detectingLocation,
    setWeather,
    setForecast,
    setLoading,
    setError,
    setDetectingLocation,
    fetchWeather,
    fetchWeatherByCoordinates,
    fetchForecast,
    toggleFavorite,
  };
};
