'use client';

/**
 * Sidebar Component - منوی کناری
 */

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CityData } from '@/lib/types';
import { useSession } from '@/hooks/useSession';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [favorites, setFavorites] = useState<CityData[]>([]);
  const [loading, setLoading] = useState(true);

  const sessionId = useSession();

  useEffect(() => {
    if (isOpen) {
      fetchFavorites();
    }
  }, [isOpen]);

  const fetchFavorites = async () => {
    try {
      const response = await fetch(`/api/favorites?sessionId=${encodeURIComponent(sessionId)}`);
      const result = await response.json();
      if (result.success) {
        setFavorites(result.data);
      }
    } catch (error) {
      console.error('خطا در دریافت شهرهای مورد علاقه:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-100 transition-opacity"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-[85vw] bg-linear-to-b from-gray-900 to-black shadow-2xl z-110 transform transition-transform duration-300 ease-in-out border-l border-white/10 overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        dir="rtl"
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <h2 className="text-2xl font-bold text-white">منو</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/10 transition-colors text-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              {/* Main Menu */}
              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-3">منوی اصلی</h3>
                <div className="space-y-2">
                  <Link
                    href="/"
                    onClick={onClose}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors text-white"
                  >
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span className="font-medium">صفحه اصلی</span>
                  </Link>
                  <Link
                    href="/dashboard"
                    onClick={onClose}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors text-white"
                  >
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    <span className="font-medium">داشبورد</span>
                  </Link>
                  <Link
                    href="/history"
                    onClick={onClose}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition-colors text-white"
                  >
                    <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    <span className="font-medium">تاریخچه</span>
                  </Link>
                </div>
              </div>

              {/* Favorite Cities */}
              <div>
                <h3 className="text-sm font-semibold text-gray-400 mb-3">شهرهای مورد علاقه</h3>
                {loading ? (
                  <p className="text-gray-500 text-sm">در حال بارگذاری...</p>
                ) : favorites.length === 0 ? (
                  <p className="text-gray-500 text-sm">شهری به لیست علاقه‌مندی‌ها اضافه نشده است</p>
                ) : (
                  <div className="space-y-2">
                    {favorites.map((city) => (
                      <Link
                        key={city.id}
                        href={`/?city=${encodeURIComponent(city.name)}`}
                        onClick={onClose}
                        className="flex items-center justify-between p-3 rounded-lg hover:bg-white/10 transition-colors group"
                      >
                        <div className="flex items-center gap-3">
                          <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <div>
                            <p className="font-medium text-white">{city.nameFa || city.name}</p>
                            {city.country && (
                              <p className="text-xs text-gray-400">{city.country}</p>
                            )}
                          </div>
                        </div>
                        <svg className="w-5 h-5 text-gray-500 group-hover:text-blue-400 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </nav>

          {/* Footer */}
          <div className="p-6 border-t border-white/10">
            <p className="text-sm text-gray-400 text-center">
              سیستم هواشناسی پیشرفته
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
