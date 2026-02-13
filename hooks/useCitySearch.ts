import { useState } from 'react';
import { cityService } from '@/services/cityService';
import { isPersian, persianToEnglish } from '@/lib/cityMapping';

interface City {
  name: string;
  admin1?: string;
  country: string;
}

interface UseCitySearchReturn {
  suggestions: City[];
  showSuggestions: boolean;
  searchCities: (query: string) => Promise<void>;
  setShowSuggestions: (show: boolean) => void;
  clearSuggestions: () => void;
}

export const useCitySearch = (): UseCitySearchReturn => {
  const [suggestions, setSuggestions] = useState<City[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const searchCities = async (query: string) => {
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }

    try {
      // اگر فارسی است، به انگلیسی تبدیل کن
      const searchQuery = isPersian(query) ? persianToEnglish(query) : query;
      
      // اگر تبدیل نشد (شهر در mapping نیست)، از query اصلی استفاده کن
      const finalQuery = searchQuery === query && isPersian(query) ? query : searchQuery;
      
      const cities = await cityService.searchCities(finalQuery);
      setSuggestions(cities);
      setShowSuggestions(cities.length > 0);
    } catch (err) {
      console.error('Search error:', err);
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const clearSuggestions = () => {
    setSuggestions([]);
    setShowSuggestions(false);
  };

  return {
    suggestions,
    showSuggestions,
    searchCities,
    setShowSuggestions,
    clearSuggestions,
  };
};
