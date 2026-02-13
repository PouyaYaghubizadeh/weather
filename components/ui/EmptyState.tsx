import { FC } from 'react';
import WeatherAnimation from '@/components/WeatherAnimation';

interface EmptyStateProps {
  detectingLocation: boolean;
  onDetectLocation: () => void;
}

export const EmptyState: FC<EmptyStateProps> = ({ detectingLocation, onDetectLocation }) => {
  return (
    <div className="text-center py-12">
      <WeatherAnimation condition="Clear" size="large" isNight={false} />
      <h2 className="text-3xl font-bold mt-6 mb-4">به هواشناسی من خوش آمدید</h2>
      <p className="text-gray-400 text-lg mb-6">
        برای مشاهده آب و هوا، نام شهر را جستجو کنید یا از موقعیت مکانی استفاده کنید
      </p>
      
      <div className="flex flex-col items-center gap-4">
        <button
          onClick={onDetectLocation}
          disabled={detectingLocation}
          className="px-6 py-3 bg-linear-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 inline-flex items-center gap-2 disabled:opacity-50 transition-all"
        >
          {detectingLocation ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              در حال تشخیص...
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              تشخیص خودکار موقعیت
            </>
          )}
        </button>
        
        <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl max-w-md">
          <p className="text-sm text-gray-300 text-right">
            💡 <span className="font-semibold">نکته:</span> سیستم ابتدا از GPS مرورگر استفاده می‌کند. 
            اگر موفق نشد، از آدرس IP شما موقعیت تقریبی را تشخیص می‌دهد.
          </p>
        </div>
      </div>
    </div>
  );
};
