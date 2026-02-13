'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import WeatherAnimation from '@/components/WeatherAnimation';
import Sidebar from '@/components/Sidebar';
import { Navbar } from '@/components/ui/Navbar';
import { useSession } from '@/hooks/useSession';
import type { WeatherData } from '@/lib/types';
import { getGradientByCondition, getCurrentTime } from '@/lib/utils';

export default function DashboardPage() {
  const [cities, setCities] = useState<string[]>([]);
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const sessionId = useSession();

  const [currentTime, setCurrentTime] = useState(getCurrentTime());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(getCurrentTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (sessionId) {
      fetchDashboardData();
    }
  }, [sessionId]);

  const fetchDashboardData = async () => {
    try {
      const citiesResponse = await fetch(`/api/cities?sessionId=${encodeURIComponent(sessionId)}`);
      const citiesResult = await citiesResponse.json();

      if (citiesResult.success && citiesResult.data.length > 0) {
        const cityList = citiesResult.data;
        setCities(cityList);

        const weatherPromises = cityList.slice(0, 6).map((city: string) =>
          fetch(`/api/weather/current?city=${encodeURIComponent(city)}&sessionId=${encodeURIComponent(sessionId)}`)
            .then((res) => res.json())
            .then((result) => (result.success ? result.data : null))
            .catch(() => null)
        );

        const weatherResults = await Promise.all(weatherPromises);
        setWeatherData(weatherResults.filter((data) => data !== null));
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-black text-white" dir="rtl">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <Navbar
        currentTime={currentTime}
        onMenuClick={() => setSidebarOpen(true)}
        showWeatherControls={false}
      />

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 md:gap-3 mb-3 md:mb-4">
            <div className="p-2 md:p-3 bg-blue-500/20 rounded-xl md:rounded-2xl">
              <svg className="w-6 h-6 md:w-10 md:h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl md:text-5xl font-bold mb-2 md:mb-3 text-blue-400">داشبورد هواشناسی</h2>
          <p className="text-gray-400 text-sm md:text-lg">نمای کلی شهرهای مورد نظر شما</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-12 h-12 md:w-16 md:h-16 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
            <p className="text-white mt-4 text-base md:text-lg">در حال بارگذاری...</p>
          </div>
        ) : weatherData.length === 0 ? (
          <div className="bg-white/5 backdrop-blur-xl border-2 border-white/10 rounded-2xl md:rounded-3xl p-8 md:p-16 text-center">
            <div className="inline-flex p-4 md:p-6 bg-blue-500/10 rounded-full mb-4 md:mb-6">
              <svg className="w-12 h-12 md:w-20 md:h-20 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </div>
            <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3">هنوز شهری اضافه نشده</h3>
            <p className="text-gray-400 text-sm md:text-lg mb-4 md:mb-6 max-w-md mx-auto">برای مشاهده داشبورد، ابتدا یک شهر را جستجو کنید</p>
            <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 md:px-8 md:py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 shadow-lg shadow-blue-600/30 transition-all text-sm md:text-base">
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              جستجوی شهر
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {weatherData.map((weather) => (
              <Link key={weather.id} href={`/?city=${encodeURIComponent(weather.cityName)}`}>
                <div className={`group relative overflow-hidden rounded-2xl md:rounded-3xl bg-linear-to-br ${getGradientByCondition(weather.condition)} p-4 md:p-6 shadow-2xl hover:shadow-3xl transition-all duration-300 cursor-pointer border-2 border-white/10 hover:border-white/20 hover:-translate-y-2`}>
                  <div className="absolute top-0 right-0 w-32 md:w-40 h-32 md:h-40 bg-white/10 rounded-full -mr-16 md:-mr-20 -mt-16 md:-mt-20 blur-3xl group-hover:blur-2xl transition-all"></div>
                  <div className="absolute bottom-0 left-0 w-32 md:w-40 h-32 md:h-40 bg-black/20 rounded-full -ml-16 md:-ml-20 -mb-16 md:-mb-20 blur-3xl"></div>
                  
                  <div className="relative">
                    <div className="flex items-start justify-between mb-3 md:mb-4">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold mb-0.5 md:mb-1">{weather.cityNameFa || weather.cityName}</h3>
                        <p className="text-xs md:text-sm text-white/70 flex items-center gap-1">
                          <svg className="w-3 h-3 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                          </svg>
                          {weather.country}
                        </p>
                      </div>
                      {weather.isFavorite && (
                        <div className="p-1.5 md:p-2 bg-yellow-400/20 rounded-full">
                          <svg className="w-4 h-4 md:w-5 md:h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between mb-4 md:mb-6">
                      <div className="text-4xl md:text-6xl font-bold">{Math.round(weather.temperature)}°</div>
                      <div className="scale-90 md:scale-110 group-hover:scale-100 md:group-hover:scale-125 transition-transform">
                        <WeatherAnimation condition={weather.condition} size="medium" isNight={false} />
                      </div>
                    </div>
                    
                    <p className="text-base md:text-lg font-semibold text-white/90 mb-3 md:mb-4">{weather.description}</p>
                    
                    <div className="grid grid-cols-2 gap-3 md:gap-4 pt-3 md:pt-4 border-t border-white/20">
                      <div className="flex items-center gap-2">
                        <div className="p-1.5 md:p-2 bg-white/10 rounded-lg">
                          <svg className="w-3 h-3 md:w-4 md:h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-[10px] md:text-xs text-white/60">رطوبت</p>
                          <p className="text-sm md:font-bold">{weather.humidity}%</p>
                        </div>
                      </div>
                      {weather.windSpeed && (
                        <div className="flex items-center gap-2">
                          <div className="p-1.5 md:p-2 bg-white/10 rounded-lg">
                            <svg className="w-3 h-3 md:w-4 md:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-[10px] md:text-xs text-white/60">باد</p>
                            <p className="text-sm md:font-bold">{weather.windSpeed.toFixed(1)} م/ث</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {cities.length > 6 && (
          <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl">
              <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-gray-300">
                نمایش {Math.min(6, cities.length)} از {cities.length} شهر
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
