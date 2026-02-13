import { WeatherData, ForecastData } from '@/lib/types';

class WeatherService {
  async getCurrentWeather(city: string, sessionId: string = 'default'): Promise<WeatherData> {
    const response = await fetch(`/api/weather/current?city=${encodeURIComponent(city)}&sessionId=${encodeURIComponent(sessionId)}`);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error);
    }

    return result.data;
  }

  async getWeatherByCoordinates(lat: number, lon: number, sessionId: string = 'default'): Promise<WeatherData> {
    const response = await fetch(`/api/weather/current?lat=${lat}&lon=${lon}&sessionId=${encodeURIComponent(sessionId)}`);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error);
    }

    return result.data;
  }

  async getForecast(city: string, sessionId: string = 'default'): Promise<ForecastData[]> {
    const response = await fetch(`/api/weather/forecast?city=${encodeURIComponent(city)}&sessionId=${encodeURIComponent(sessionId)}`);
    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.error || 'Failed to fetch forecast');
    }

    return result.data;
  }

  async toggleFavorite(cityName: string, sessionId: string = 'default'): Promise<{ success: boolean; isFavorite: boolean }> {
    console.log('toggleFavorite called with:', { cityName, sessionId });
    
    const response = await fetch('/api/favorites', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cityName, sessionId }),
    });

    const result = await response.json();
    
    // Debug logging
    console.log('Toggle favorite response:', { 
      ok: response.ok, 
      status: response.status,
      result 
    });

    if (!response.ok || !result.success) {
      console.error('Toggle favorite failed:', result);
      throw new Error(result.error || 'Failed to toggle favorite');
    }

    return result;
  }
}

export const weatherService = new WeatherService();
