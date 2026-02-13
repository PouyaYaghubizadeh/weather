import { FC } from 'react';
import WeatherAnimation from '@/components/WeatherAnimation';
import { ForecastData } from '@/lib/types';
import { getConditionFa } from '@/lib/utils';
import { convertTemp, TempUnit } from '@/lib/temperature';

interface ForecastHourlyProps {
  forecast: ForecastData[];
  tempUnit: TempUnit;
}

export const ForecastHourly: FC<ForecastHourlyProps> = ({ forecast, tempUnit }) => {
  return (
    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl md:rounded-[2.5rem] p-4 md:p-6">
      <h3 className="text-base md:text-xl font-bold mb-4 md:mb-6 px-1">پیش‌بینی ساعتی</h3>
      <div className="overflow-x-auto -mx-4 md:mx-0 scrollbar-hide">
        <div className="flex gap-3 md:gap-4 pb-2 px-4 md:px-0">
          {forecast.slice(0, 7).map((day, i) => {
            const hour = new Date(day.date);
            hour.setHours(8 + i * 3);
            return (
              <div 
                key={day.id} 
                className="flex-none w-20 md:w-32 text-center px-3 py-2 md:p-5 rounded-2xl md:rounded-3xl bg-white/5 hover:bg-white/10 active:scale-95 transition-all duration-300 border border-white/10"
              >
                <p className="text-[10px] md:text-sm text-gray-300 mb-1.5 md:mb-3 font-medium">
                  {hour.toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })}
                </p>
                <div className="flex justify-center mb-1.5 md:mb-3 scale-[0.6] md:scale-100">
                  <WeatherAnimation condition={day.condition} size="small" isNight={false} />
                </div>
                <p className="text-base md:text-2xl font-bold mb-0.5 md:mb-1">{Math.round(convertTemp((day.tempMax + day.tempMin) / 2, tempUnit))}°</p>
                <p className="text-[9px] md:text-xs text-gray-400 truncate px-0.5">{getConditionFa(day.condition)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
