'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import Toast from '@/components/Toast';
import { Navbar } from '@/components/ui/Navbar';
import { SearchBox } from '@/components/ui/SearchBox';
import { EmptyState } from '@/components/ui/EmptyState';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { ErrorMessage } from '@/components/ui/ErrorMessage';
import { DetectingLocation } from '@/components/ui/DetectingLocation';
import { WeatherCard } from '@/components/weather/WeatherCard';
import { ForecastHourly } from '@/components/weather/ForecastHourly';
import { ForecastWeekly } from '@/components/weather/ForecastWeekly';
import { useWeather } from '@/hooks/useWeather';
import { useCitySearch } from '@/hooks/useCitySearch';
import { useLocation } from '@/hooks/useLocation';
import { useLiveTime } from '@/hooks/useLiveTime';
import { TempUnit } from '@/lib/temperature';

export default function Home() {
  const [cityInput, setCityInput] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [tempUnit, setTempUnit] = useState<TempUnit>('C');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  const currentTime = useLiveTime();
  
  const showToast = (message: string, type: 'success' | 'error' | 'info') => {
    setToast({ message, type });
  };

  const {
    weather,
    forecast,
    loading,
    error,
    detectingLocation,
    setDetectingLocation,
    fetchWeather,
    fetchWeatherByCoordinates,
    toggleFavorite,
  } = useWeather(
    (message) => showToast(message, 'success'),
    (message) => showToast(message, 'error')
  );

  const {
    suggestions,
    showSuggestions,
    searchCities,
    setShowSuggestions,
    clearSuggestions,
  } = useCitySearch();

  const { detectUserLocation } = useLocation();

  const isNightTime = (): boolean => {
    if (weather?.sunrise && weather?.sunset) {
      const now = new Date();
      const sunrise = new Date(weather.sunrise);
      const sunset = new Date(weather.sunset);
      return now < sunrise || now > sunset;
    }
    const hour = new Date().getHours();
    return hour < 6 || hour >= 19;
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const cityParam = urlParams.get('city');
    
    if (cityParam) {
      setCityInput(cityParam);
      fetchWeather(cityParam);
    } else {
      handleDetectLocation();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDetectLocation = () => {
    setDetectingLocation(true);
    detectUserLocation(
      (lat, lon) => fetchWeatherByCoordinates(lat, lon),
      (city) => {
        setCityInput(city);
        showToast(`موقعیت شما: ${city}`, 'success');
        fetchWeather(city);
      },
      () => {
        setDetectingLocation(false);
        showToast('لطفاً نام شهر را وارد کنید', 'info');
      }
    );
  };

  const handleCityInputChange = (value: string) => {
    setCityInput(value);
    searchCities(value);
  };

  const handleSelectCity = (cityName: string) => {
    setCityInput(cityName);
    clearSuggestions();
    fetchWeather(cityName);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchWeather(cityInput);
    setShowSuggestions(false);
  };

  const handleClearInput = () => {
    setCityInput('');
    clearSuggestions();
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-black text-white overflow-x-hidden max-w-full">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <Navbar
        currentTime={currentTime}
        tempUnit={tempUnit}
        detectingLocation={detectingLocation}
        onMenuClick={() => setSidebarOpen(true)}
        onTempUnitToggle={() => setTempUnit(tempUnit === 'C' ? 'F' : 'C')}
        onLocationDetect={handleDetectLocation}
        showWeatherControls={true}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-8 pb-safe">
        <div className="max-w-2xl mx-auto mb-5 md:mb-8">
          <SearchBox
            value={cityInput}
            loading={loading}
            suggestions={suggestions}
            showSuggestions={showSuggestions}
            onChange={handleCityInputChange}
            onSubmit={handleSearchSubmit}
            onSelectCity={handleSelectCity}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
          />
          {error && <ErrorMessage message={error} />}
          {detectingLocation && <DetectingLocation />}
        </div>

        {loading && !weather && !detectingLocation && <LoadingSpinner />}

        {!loading && !detectingLocation && !weather && (
          <EmptyState
            detectingLocation={detectingLocation}
            onDetectLocation={handleDetectLocation}
          />
        )}

        {weather && (
          <div className="space-y-4 md:space-y-6">
            <WeatherCard
              weather={weather}
              isNight={isNightTime()}
              tempUnit={tempUnit}
              onToggleFavorite={toggleFavorite}
            />

            {forecast.length > 0 && (
              <>
                <ForecastHourly forecast={forecast} tempUnit={tempUnit} />
                <ForecastWeekly forecast={forecast} tempUnit={tempUnit} />
              </>
            )}
          </div>
        )}
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
