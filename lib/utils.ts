// Utility functions

export const getGradientByCondition = (condition: string, isNight: boolean = false): string => {
  if (isNight && condition === 'Clear') {
    return 'from-slate-900 via-indigo-950 to-slate-900';
  }
  
  if (condition === 'Clear') {
    return 'from-sky-400 via-blue-400 to-cyan-400';
  }
  
  if (condition === 'Clouds') {
    return isNight 
      ? 'from-slate-800 via-gray-800 to-slate-700'
      : 'from-gray-400 via-slate-500 to-gray-600';
  }
  
  if (condition === 'Rain' || condition === 'Drizzle') {
    return isNight
      ? 'from-slate-700 via-blue-900 to-slate-800'
      : 'from-blue-500 via-slate-600 to-blue-700';
  }
  
  if (condition === 'Thunderstorm') {
    return isNight
      ? 'from-slate-900 via-purple-950 to-gray-900'
      : 'from-purple-800 via-indigo-900 to-slate-900';
  }
  
  if (condition === 'Snow') {
    return isNight
      ? 'from-slate-600 via-blue-300 to-slate-500'
      : 'from-blue-200 via-cyan-300 to-blue-300';
  }
  
  if (condition === 'Mist' || condition === 'Fog') {
    return isNight
      ? 'from-slate-700 via-gray-700 to-slate-600'
      : 'from-gray-300 via-slate-400 to-gray-500';
  }
  
  if (condition === 'Haze') {
    return isNight
      ? 'from-amber-900 via-orange-900 to-amber-800'
      : 'from-amber-400 via-orange-500 to-amber-600';
  }
  
  return 'from-blue-500 via-purple-500 to-pink-500';
};

export const getConditionFa = (condition: string): string => {
  const map: Record<string, string> = {
    Clear: 'آفتابی',
    Clouds: 'ابری',
    Rain: 'بارانی',
    Drizzle: 'نم‌نم باران',
    Thunderstorm: 'رعد و برق',
    Snow: 'برفی',
    Mist: 'مه آلود',
    Fog: 'مه غلیظ',
    Haze: 'گرد و غبار'
  };
  return map[condition] || condition;
};

export const getDayFa = (date: Date): string => {
  const days = ['یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه', 'شنبه'];
  return days[new Date(date).getDay()];
};

export const getCurrentTime = (): string => {
  const now = new Date();
  return now.toLocaleTimeString('fa-IR', { 
    hour: '2-digit', 
    minute: '2-digit',
    second: '2-digit'
  });
};
