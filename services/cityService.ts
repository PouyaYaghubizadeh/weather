interface City {
  name: string;
  admin1?: string;
  country: string;
}

class CityService {
  async searchCities(query: string): Promise<City[]> {
    try {
      const response = await fetch(`/api/cities/search?q=${encodeURIComponent(query)}`);
      const result = await response.json();

      if (!response.ok || !result.success) {
        console.error('City search failed:', result.error);
        return [];
      }

      return result.data || [];
    } catch (error) {
      console.error('City search error:', error);
      return [];
    }
  }
}

export const cityService = new CityService();
