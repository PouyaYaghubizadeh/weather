/**
 * Weather Forecast API Route
 * GET /api/weather/forecast?city=CityName&sessionId=xxx
 */

import { NextRequest, NextResponse } from 'next/server';
import { get7DayForecast } from '@/lib/weather-open-meteo';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const city = searchParams.get('city');
    const sessionId = searchParams.get('sessionId') || 'default';

    if (!city) {
      return NextResponse.json(
        { success: false, error: 'نام شهر الزامی است' },
        { status: 400 }
      );
    }

    const forecastData = await get7DayForecast(city, sessionId);

    return NextResponse.json({
      success: true,
      data: forecastData,
    });
  } catch (error) {
    console.error('Forecast API error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'خطا در دریافت پیش‌بینی هوا';

    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
