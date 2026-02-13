class LocationService {
  async getLocationByIP(): Promise<string | null> {
    const response = await fetch('/api/location');
    const data = await response.json();

    if (data.success && data.city) {
      return data.city;
    }

    return null;
  }
}

export const locationService = new LocationService();
