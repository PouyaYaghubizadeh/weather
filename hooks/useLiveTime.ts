import { useState, useEffect } from 'react';
import { getCurrentTime } from '@/lib/utils';

export const useLiveTime = (): string => {
  const [currentTime, setCurrentTime] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setCurrentTime(getCurrentTime());
    
    const timer = setInterval(() => {
      setCurrentTime(getCurrentTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Return empty string during SSR to avoid hydration mismatch
  if (!mounted) return '';
  
  return currentTime;
};
