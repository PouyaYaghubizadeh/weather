import { FC } from 'react';
import Link from 'next/link';
import { TempUnit } from '@/lib/temperature';

interface NavbarProps {
  currentTime: string;
  tempUnit?: TempUnit;
  detectingLocation?: boolean;
  onMenuClick: () => void;
  onTempUnitToggle?: () => void;
  onLocationDetect?: () => void;
  showWeatherControls?: boolean;
}

export const Navbar: FC<NavbarProps> = ({
  currentTime,
  tempUnit,
  detectingLocation,
  onMenuClick,
  onTempUnitToggle,
  onLocationDetect,
  showWeatherControls = false,
}) => {
  return (
    <header className="bg-linear-to-b from-black/40 to-transparent backdrop-blur-xl border-b border-white/5 sticky top-0 z-40 w-full">
      <div className="max-w-7xl mx-auto w-full">
        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Top Bar */}
          <div className="flex items-center justify-between px-4 py-3">
            <button 
              onClick={onMenuClick} 
              className="p-2.5 rounded-xl hover:bg-white/10 active:scale-95 transition-all"
              aria-label="منو"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
              <h1 className="text-lg font-bold">هواشناسی</h1>
            </div>
            
            {showWeatherControls && onLocationDetect && (
              <button 
                onClick={onLocationDetect}
                disabled={detectingLocation} 
                className="p-2.5 rounded-xl hover:bg-white/10 active:scale-95 transition-all disabled:opacity-50"
                aria-label="تشخیص موقعیت"
              >
                {detectingLocation ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                )}
              </button>
            )}
          </div>

          {/* Bottom Info Bar */}
          <div className="flex items-center justify-between px-4 pb-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 backdrop-blur-md rounded-full border border-white/10">
              <svg className="w-3.5 h-3.5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium tabular-nums">{currentTime || '00:00:00'}</span>
            </div>
            
            {showWeatherControls && tempUnit && onTempUnitToggle && (
              <button
                onClick={onTempUnitToggle}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 backdrop-blur-md rounded-full border border-white/10 hover:bg-white/10 active:scale-95 transition-all"
                aria-label="تغییر واحد دما"
              >
                <span className={`text-xs font-semibold ${tempUnit === 'C' ? 'text-white' : 'text-gray-400'}`}>°C</span>
                <div className="w-7 h-3.5 bg-white/10 rounded-full relative">
                  <div className={`absolute top-0.5 w-2.5 h-2.5 bg-white rounded-full transition-all ${tempUnit === 'F' ? 'left-0.5' : 'left-3.5'}`} />
                </div>
                <span className={`text-xs font-semibold ${tempUnit === 'F' ? 'text-white' : 'text-gray-400'}`}>°F</span>
              </button>
            )}
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden md:flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button 
              onClick={onMenuClick} 
              className="p-2 rounded-lg hover:bg-white/10 transition"
              aria-label="منو"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                <svg className="w-5 h-5 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-lg font-semibold tabular-nums">{currentTime || '00:00:00'}</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold">هواشناسی من</h1>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {showWeatherControls && tempUnit && onTempUnitToggle && (
              <button
                onClick={onTempUnitToggle}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full hover:bg-white/20 transition"
                aria-label="تغییر واحد دما"
              >
                <span className={tempUnit === 'C' ? 'text-white font-semibold' : 'text-gray-400'}>°C</span>
                <div className="w-10 h-5 bg-white/20 rounded-full relative">
                  <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-all ${tempUnit === 'F' ? 'left-0.5' : 'left-5'}`} />
                </div>
                <span className={tempUnit === 'F' ? 'text-white font-semibold' : 'text-gray-400'}>°F</span>
              </button>
            )}
            {showWeatherControls && onLocationDetect && (
              <button 
                onClick={onLocationDetect}
                disabled={detectingLocation} 
                className="p-2 rounded-lg hover:bg-white/10 transition disabled:opacity-50"
                title="تشخیص موقعیت مکانی"
                aria-label="تشخیص موقعیت"
              >
                {detectingLocation ? (
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
