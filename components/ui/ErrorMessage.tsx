import { FC } from 'react';

interface ErrorMessageProps {
  message: string;
}

export const ErrorMessage: FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-xl">
      <p className="text-red-200">{message}</p>
    </div>
  );
};
