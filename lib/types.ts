/**
 * Type definitions for the Weather Monitoring Application
 */

export interface WeatherData {
  id: string;
  temperature: number;
  tempMin?: number;
  tempMax?: number;
  feelsLike?: number;
  humidity: number;
  condition: string;
  description?: string;
  windSpeed?: number;
  windDeg?: number;
  pressure?: number;
  visibility?: number;
  cloudiness?: number;
  sunrise?: Date;
  sunset?: Date;
  createdAt: Date;
  cityName: string;
  cityNameFa?: string;
  country?: string;
  lat?: number;
  lon?: number;
  isFavorite?: boolean;
}

export interface ForecastData {
  id: string;
  date: Date;
  tempMin: number;
  tempMax: number;
  condition: string;
  description?: string;
  humidity: number;
  windSpeed?: number;
  pop?: number; // Probability of precipitation
}

export interface CityData {
  id: string;
  name: string;
  nameFa?: string;
  country?: string;
  lat?: number;
  lon?: number;
  isFavorite: boolean;
}

export interface OpenWeatherResponse {
  coord: {
    lat: number;
    lon: number;
  };
  main: {
    temp: number;
    temp_min: number;
    temp_max: number;
    feels_like: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
    deg: number;
  };
  clouds: {
    all: number;
  };
  visibility: number;
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };
  name: string;
}

export interface OpenWeatherForecastResponse {
  list: Array<{
    dt: number;
    main: {
      temp_min: number;
      temp_max: number;
      humidity: number;
    };
    weather: Array<{
      main: string;
      description: string;
    }>;
    wind: {
      speed: number;
    };
    pop: number;
  }>;
}

export interface GeolocationResponse {
  lat: number;
  lon: number;
}

export interface SearchHistoryItem {
  id: string;
  cityName: string;
  searchedAt: Date;
}
