import { locationService } from '@/services/locationService';

interface UseLocationReturn {
  detectUserLocation: (
    onSuccess: (lat: number, lon: number) => void,
    onCityDetected: (city: string) => void,
    onError: () => void
  ) => Promise<void>;
}

export const useLocation = (): UseLocationReturn => {
  const detectUserLocation = async (
    onSuccess: (lat: number, lon: number) => void,
    onCityDetected: (city: string) => void,
    onError: () => void
  ) => {
    // First try browser geolocation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            onSuccess(latitude, longitude);
          } catch (err) {
            console.error('خطا در دریافت آب و هوا:', err);
            // If GPS fails, try IP-based location
            await tryIPBasedLocation(onCityDetected, onError);
          }
        },
        async () => {
          // If GPS fails, try IP-based location
          await tryIPBasedLocation(onCityDetected, onError);
        },
        {
          enableHighAccuracy: false,
          timeout: 10000,
          maximumAge: 300000,
        }
      );
    } else {
      // Browser doesn't support geolocation, try IP-based
      await tryIPBasedLocation(onCityDetected, onError);
    }
  };

  const tryIPBasedLocation = async (
    onCityDetected: (city: string) => void,
    onError: () => void
  ) => {
    try {
      const city = await locationService.getLocationByIP();
      if (city) {
        onCityDetected(city);
      } else {
        onError();
      }
    } catch (err) {
      console.error('خطا در دریافت موقعیت از IP:', err);
      onError();
    }
  };

  return {
    detectUserLocation,
  };
};
