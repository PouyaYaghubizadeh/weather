import { FC } from 'react';

export const DetectingLocation: FC = () => {
  return (
    <div className="mt-4 p-4 bg-blue-500/20 border border-blue-500/50 rounded-xl">
      <div className="flex items-center gap-3">
        <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-blue-200">در حال تشخیص موقعیت مکانی شما...</p>
      </div>
    </div>
  );
};
