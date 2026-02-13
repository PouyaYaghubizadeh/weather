import { FC } from 'react';

interface LoadingSpinnerProps {
  message?: string;
}

export const LoadingSpinner: FC<LoadingSpinnerProps> = ({ message = 'در حال بارگذاری...' }) => {
  return (
    <div className="text-center py-12">
      <div className="inline-block w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
      <p className="text-white mt-4">{message}</p>
    </div>
  );
};
