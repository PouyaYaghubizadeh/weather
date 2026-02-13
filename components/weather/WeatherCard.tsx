import { FC } from 'react';
import WeatherAnimation from '@/components/WeatherAnimation';
import { WeatherData } from '@/lib/types';
import { getGradientByCondition, getConditionFa } from '@/lib/utils';
import { convertTemp, TempUnit } from '@/lib/temperature';

interface WeatherCardProps {
  weather: WeatherData;
  isNight: boolean;
  tempUnit: TempUnit;
  onToggleFavorite: () => void;
}

export const WeatherCard: FC<WeatherCardProps> = ({
  weather,
  isNight,
  tempUnit,
  onToggleFavorite,
}) => {
  return (
    <div className={`relative overflow-hidden rounded-3xl md:rounded-[2.5rem] bg-linear-to-br ${getGradientByCondition(weather.condition, isNight)} shadow-2xl`}>
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-40 h-40 md:w-64 md:h-64 bg-white/10 rounded-full -ml-20 md:-ml-32 -mt-20 md:-mt-32 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 md:w-64 md:h-64 bg-black/20 rounded-full -mr-20 md:-mr-32 -mb-20 md:-mb-32 blur-3xl"></div>
      
      {/* Content */}
      <div className="relative p-5 md:p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-6 md:mb-8">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <svg className="w-4 h-4 md:w-5 md:h-5 shrink-0 text-white/90" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              <h2 className="text-2xl md:text-3xl font-bold truncate">{weather.cityNameFa || weather.cityName}</h2>
            </div>
            <p className="text-sm md:text-base text-white/70 truncate">
              {new Date(weather.createdAt).toLocaleDateString('fa-IR', { 
                weekday: 'long', 
                month: 'long', 
                day: 'numeric' 
              })}
            </p>
          </div>
          <button 
            onClick={onToggleFavorite} 
            className="p-2.5 md:p-3 rounded-2xl bg-white/10 hover:bg-white/20 active:scale-95 transition-all shrink-0 backdrop-blur-sm"
            aria-label={weather.isFavorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
          >
            <svg 
              className={`w-5 h-5 md:w-6 md:h-6 ${weather.isFavorite ? 'fill-yellow-400' : 'fill-none'}`} 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </button>
        </div>

        {/* Main Temperature Display */}
        <div className="flex items-center justify-between mb-6 md:mb-8">
          <div className="flex-1">
            <div className="flex items-baseline gap-1 mb-2">
              <div className="text-6xl md:text-8xl font-bold leading-none">
                {Math.round(convertTemp(weather.temperature, tempUnit))}
              </div>
              <div className="text-3xl md:text-4xl font-light text-white/80">
                °{tempUnit}
              </div>
            </div>
            <p className="text-xl md:text-2xl font-medium text-white/90">
              {getConditionFa(weather.condition)}
            </p>
          </div>
          <div className="scale-110 md:scale-125 shrink-0 ml-4">
            <WeatherAnimation condition={weather.condition} size="large" isNight={isNight} />
          </div>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-4 gap-3 md:gap-4 pt-6 md:pt-8 border-t border-white/20">
          <div className="text-center">
            <div className="flex justify-center mb-1.5">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
              </svg>
            </div>
            <p className="text-xs md:text-sm text-white/60 mb-1">رطوبت</p>
            <p className="text-lg md:text-2xl font-bold">{weather.humidity}%</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-1.5">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <p className="text-xs md:text-sm text-white/60 mb-1">دید</p>
            <p className="text-lg md:text-2xl font-bold">
              {weather.visibility ? `${(weather.visibility / 1000).toFixed(0)}km` : '8km'}
            </p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-1.5">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <p className="text-xs md:text-sm text-white/60 mb-1">فشار</p>
            <p className="text-lg md:text-2xl font-bold">{weather.pressure}</p>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-1.5">
              <svg className="w-5 h-5 md:w-6 md:h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
            <p className="text-xs md:text-sm text-white/60 mb-1">باد</p>
            <p className="text-lg md:text-2xl font-bold">{weather.windSpeed?.toFixed(0)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
