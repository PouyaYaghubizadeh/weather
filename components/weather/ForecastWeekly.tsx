import { FC } from 'react';
import WeatherAnimation from '@/components/WeatherAnimation';
import { ForecastData } from '@/lib/types';
import { getConditionFa, getDayFa } from '@/lib/utils';
import { convertTemp, TempUnit } from '@/lib/temperature';

interface ForecastWeeklyProps {
  forecast: ForecastData[];
  tempUnit: TempUnit;
}

export const ForecastWeekly: FC<ForecastWeeklyProps> = ({ forecast, tempUnit }) => {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl md:rounded-[2.5rem] p-4 md:p-8">
      <h3 className="text-base md:text-2xl font-bold mb-4 md:mb-6 px-1">پیش‌بینی هفتگی</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 md:gap-4">
        {forecast.map((day, i) => (
          <div 
            key={day.id} 
            className="bg-white/5 p-3 md:p-5 rounded-2xl md:rounded-3xl text-center hover:bg-white/10 active:scale-95 transition-all border border-white/10"
          >
            <p className="text-xs md:text-sm font-semibold text-gray-300 mb-2 md:mb-3 truncate">
              {i === 0 ? 'امروز' : getDayFa(day.date)}
            </p>
            <div className="flex justify-center mb-2 md:mb-3 scale-90 md:scale-100">
              <WeatherAnimation condition={day.condition} size="small" isNight={false} />
            </div>
            <p className="text-[10px] md:text-xs text-gray-400 mb-2 md:mb-3 truncate px-1">{getConditionFa(day.condition)}</p>
            <div className="flex justify-center items-center gap-1 md:gap-2">
              <span className="text-base md:text-lg font-bold text-red-400">
                {Math.round(convertTemp(day.tempMax, tempUnit))}°
              </span>
              <span className="text-gray-500 text-sm">|</span>
              <span className="text-base md:text-lg font-bold text-blue-400">
                {Math.round(convertTemp(day.tempMin, tempUnit))}°
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
