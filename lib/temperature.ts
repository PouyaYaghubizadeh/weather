/**
 * Temperature conversion utilities
 */

export type TempUnit = 'C' | 'F';

export const convertTemp = (temp: number, unit: TempUnit): number => {
  return unit === 'F' ? (temp * 9/5) + 32 : temp;
};

export const formatTemp = (temp: number, unit: TempUnit): string => {
  return `${Math.round(convertTemp(temp, unit))}°${unit}`;
};
