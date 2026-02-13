'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import WeatherChart from '@/components/WeatherChart';
import Sidebar from '@/components/Sidebar';
import { Navbar } from '@/components/ui/Navbar';
import { useSession } from '@/hooks/useSession';
import type { WeatherData } from '@/lib/types';
import { getCurrentTime } from '@/lib/utils';

function HistoryContent() {
  const searchParams = useSearchParams();
  const cityParam = searchParams.get('city');

  const [cityInput, setCityInput] = useState(cityParam || '');
  const [selectedCity, setSelectedCity] = useState(cityParam || '');
  const [historicalData, setHistoricalData] = useState<WeatherData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cities, setCities] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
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
      fetchCities();
    }
    if (cityParam && sessionId) {
      fetchHistory(cityParam);
    }
  }, [cityParam, sessionId]);

  const fetchCities = async () => {
    try {
      const response = await fetch(`/api/cities?sessionId=${encodeURIComponent(sessionId)}`);
      const result = await response.json();
      if (result.success) {
        setCities(result.data);
      }
    } catch (error) {
      console.error('Failed to fetch cities:', error);
    }
  };

  const fetchHistory = async (city: string) => {
    if (!city.trim()) {
      setError('لطفاً نام شهر را وارد کنید');
      return;
    }

    setLoading(true);
    setError(null);
    setHistoricalData([]);

    try {
      const response = await fetch(
        `/api/weather/history?city=${encodeURIComponent(city)}&limit=50&sessionId=${encodeURIComponent(sessionId)}`
      );
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'خطا در دریافت داده‌های تاریخی');
      }

      if (result.data.length === 0) {
        setError('داده تاریخی برای این شهر یافت نشد');
      } else {
        setHistoricalData(result.data);
        setSelectedCity(city);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطایی رخ داد');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchHistory(cityInput);
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString('fa-IR', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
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
        {/* Hero Section */}
        <div className="text-center mb-6 md:mb-10">
          <div className="inline-flex items-center gap-2 md:gap-3 mb-3 md:mb-4 animate-fade-in">
            <div className="p-2 md:p-3 bg-blue-500/20 rounded-xl md:rounded-2xl backdrop-blur-sm border border-blue-400/20">
              <svg className="w-6 h-6 md:w-10 md:h-10 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-3 text-blue-400">
            تاریخچه هواشناسی
          </h2>
          <p className="text-gray-400 text-sm md:text-base lg:text-lg">مشاهده روند تغییرات آب و هوا در طول زمان</p>
        </div>

        {/* Search Card */}
        <div className="bg-linear-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl md:rounded-3xl p-4 md:p-6 lg:p-8 mb-6 md:mb-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
            {/* City Input */}
            <div>
              <label htmlFor="city" className="flex items-center gap-2 text-sm md:text-base lg:text-lg font-bold text-white mb-3">
                <svg className="w-4 h-4 md:w-5 md:h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                جستجوی شهر
              </label>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative group">
                  <div className="absolute -inset-0.5 bg-blue-500 rounded-xl opacity-20 group-hover:opacity-40 blur transition duration-300"></div>
                  <input
                    id="city"
                    type="text"
                    value={cityInput}
                    onChange={(e) => setCityInput(e.target.value)}
                    placeholder="مثلاً: Tehran, London, Dubai"
                    className="relative w-full px-4 py-3 md:px-5 md:py-4 bg-white/10 backdrop-blur-xl border-2 border-white/20 rounded-xl focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 text-white placeholder-gray-400 text-sm md:text-base lg:text-lg font-medium transition-all"
                    disabled={loading}
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="sm:w-auto px-6 py-3 md:px-8 md:py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold disabled:opacity-50 shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2 text-sm md:text-base"
                >
                  {loading ? (
                    <>
                      <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span className="hidden sm:inline">در حال بارگذاری...</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      <span>مشاهده تاریخچه</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Recent Cities Dropdown */}
            {cities.length > 0 && (
              <div className="relative">
                <label className="block text-xs md:text-sm font-semibold text-gray-300 mb-2">شهرهای اخیر</label>
                <button
                  type="button"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="w-full px-4 py-3 md:px-5 md:py-3.5 bg-white/5 backdrop-blur-xl border-2 border-white/10 rounded-xl hover:border-white/20 focus:ring-2 focus:ring-blue-400/50 text-white text-sm md:text-base font-medium transition-all cursor-pointer text-right flex items-center justify-between group"
                >
                  <span className={selectedCity ? 'text-white' : 'text-gray-400'}>
                    {selectedCity || 'انتخاب کنید...'}
                  </span>
                  <svg 
                    className={`w-4 h-4 md:w-5 md:h-5 text-gray-400 group-hover:text-blue-400 transition-all ${dropdownOpen ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                
                {dropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setDropdownOpen(false)}
                    ></div>
                    <div className="absolute z-20 w-full mt-2 bg-gray-900/98 backdrop-blur-2xl border-2 border-white/20 rounded-xl shadow-2xl max-h-60 overflow-y-auto">
                      {cities.map((city) => (
                        <button
                          key={city}
                          type="button"
                          onClick={() => {
                            setCityInput(city);
                            setSelectedCity(city);
                            setDropdownOpen(false);
                            fetchHistory(city);
                          }}
                          className="w-full px-4 py-3 md:px-5 md:py-3 text-right hover:bg-blue-500/20 border-b border-white/10 last:border-b-0 transition-all duration-200 text-white text-sm md:text-base font-medium flex items-center gap-2 md:gap-3 group"
                        >
                          <svg className="w-4 h-4 md:w-5 md:h-5 text-blue-400 group-hover:text-blue-300" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                          </svg>
                          <span className="group-hover:text-blue-300 transition-colors">{city}</span>
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </form>

          {error && (
            <div className="mt-4 p-4 bg-red-500/20 border-2 border-red-500/50 rounded-xl flex items-center gap-3 animate-fade-in">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-red-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-red-200 text-sm md:text-base font-medium">{error}</p>
            </div>
          )}
        </div>

        {historicalData.length > 0 && (
          <div className="space-y-4 md:space-y-6">
            {/* Chart Card */}
            <div className="bg-linear-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl md:rounded-3xl p-4 md:p-6 lg:p-8 hover:border-blue-400/30 transition-all shadow-2xl animate-fade-in">
              <div className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6">
                <div className="p-2 md:p-2.5 bg-blue-500/20 rounded-lg md:rounded-xl">
                  <svg className="w-5 h-5 md:w-6 md:h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="text-base md:text-xl lg:text-2xl font-bold text-blue-400">
                  نمودار روند تغییرات
                </h3>
              </div>
              <div className="bg-black/20 rounded-xl p-2 md:p-4 overflow-hidden">
                <WeatherChart data={historicalData} />
              </div>
            </div>

            {/* Data Table Card */}
            <div className="bg-linear-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 rounded-2xl md:rounded-3xl overflow-hidden hover:border-blue-400/30 transition-all shadow-2xl animate-fade-in">
              <div className="p-4 md:p-6 lg:p-8 border-b border-white/10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 md:gap-3">
                    <div className="p-2 md:p-2.5 bg-blue-500/20 rounded-lg md:rounded-xl">
                      <svg className="w-5 h-5 md:w-6 md:h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    </div>
                    <h3 className="text-base md:text-xl lg:text-2xl font-bold text-blue-400">
                      جزئیات داده‌ها
                    </h3>
                  </div>
                  <div className="px-3 py-1.5 md:px-4 md:py-2 bg-blue-500/20 rounded-full border border-blue-400/30">
                    <span className="text-blue-300 font-bold text-xs md:text-sm">{historicalData.length} رکورد</span>
                  </div>
                </div>
              </div>
              
              {/* Mobile Cards View */}
              <div className="block md:hidden divide-y divide-white/10">
                {historicalData.map((record) => (
                  <div key={record.id} className="p-4 hover:bg-white/5 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="text-xs text-gray-400">
                        {formatDate(record.createdAt)}
                      </div>
                      <div className="px-2 py-1 bg-blue-500/20 text-blue-300 rounded-lg text-xs font-medium">
                        {record.condition}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-white/5 rounded-lg p-3">
                        <div className="text-xs text-gray-400 mb-1">دما</div>
                        <div className="text-xl font-bold text-white">{Math.round(record.temperature)}°C</div>
                      </div>
                      <div className="bg-white/5 rounded-lg p-3">
                        <div className="text-xs text-gray-400 mb-1">رطوبت</div>
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                            <div className="h-full bg-blue-400 rounded-full" style={{ width: `${record.humidity}%` }}></div>
                          </div>
                          <span className="text-sm font-bold text-white">{record.humidity}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Desktop Table View */}
              <div className="hidden md:block overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-white/5">
                    <tr className="border-b border-white/10">
                      <th className="px-4 lg:px-6 py-3 lg:py-4 text-right text-xs lg:text-sm font-bold text-blue-300 uppercase tracking-wider">
                        تاریخ و زمان
                      </th>
                      <th className="px-4 lg:px-6 py-3 lg:py-4 text-right text-xs lg:text-sm font-bold text-blue-300 uppercase tracking-wider">
                        دما
                      </th>
                      <th className="px-4 lg:px-6 py-3 lg:py-4 text-right text-xs lg:text-sm font-bold text-blue-300 uppercase tracking-wider">
                        رطوبت
                      </th>
                      <th className="px-4 lg:px-6 py-3 lg:py-4 text-right text-xs lg:text-sm font-bold text-blue-300 uppercase tracking-wider">
                        وضعیت
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {historicalData.map((record) => (
                      <tr key={record.id} className="hover:bg-blue-500/10 transition-all">
                        <td className="px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap text-xs lg:text-sm text-gray-300">
                          {formatDate(record.createdAt)}
                        </td>
                        <td className="px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap">
                          <span className="text-lg lg:text-xl font-bold text-white">
                            {Math.round(record.temperature)}°C
                          </span>
                        </td>
                        <td className="px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <div className="w-20 lg:w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                              <div className="h-full bg-blue-400 rounded-full transition-all" style={{ width: `${record.humidity}%` }}></div>
                            </div>
                            <span className="text-sm lg:text-base font-bold text-white">{record.humidity}%</span>
                          </div>
                        </td>
                        <td className="px-4 lg:px-6 py-3 lg:py-4 whitespace-nowrap">
                          <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-lg text-xs lg:text-sm font-medium border border-blue-400/20">
                            {record.condition}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function HistoryPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-linear-to-br from-gray-900 via-gray-800 to-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mb-4"></div>
          <p>در حال بارگذاری...</p>
        </div>
      </div>
    }>
      <HistoryContent />
    </Suspense>
  );
}
