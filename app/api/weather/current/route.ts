/**
 * Enhanced Weather API Route
 * GET /api/weather/current?city=CityName&sessionId=xxx
 * GET /api/weather/current?lat=X&lon=Y&sessionId=xxx
 */

import { NextRequest, NextResponse } from 'next/server';
import { getEnhancedWeatherData, getWeatherByCoordinates } from '@/lib/weather-open-meteo';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const city = searchParams.get('city');
    const lat = searchParams.get('lat');
    const lon = searchParams.get('lon');
    const sessionId = searchParams.get('sessionId') || 'default';

    // Get weather by coordinates (geolocation)
    if (lat && lon) {
      const latitude = parseFloat(lat);
      const longitude = parseFloat(lon);

      if (isNaN(latitude) || isNaN(longitude)) {
        return NextResponse.json(
          { success: false, error: 'مختصات نامعتبر است' },
          { status: 400 }
        );
      }

      const weatherData = await getWeatherByCoordinates(latitude, longitude, sessionId);
      return NextResponse.json({
        success: true,
        data: weatherData,
      });
    }

    // Get weather by city name
    if (!city) {
      return NextResponse.json(
        { success: false, error: 'نام شهر یا مختصات الزامی است' },
        { status: 400 }
      );
    }

    const weatherData = await getEnhancedWeatherData(city, sessionId);

    return NextResponse.json({
      success: true,
      data: weatherData,
    });
  } catch (error) {
    console.error('Weather API error:', error);

    const errorMessage = error instanceof Error ? error.message : 'خطای ناشناخته';

    if (errorMessage.includes('یافت نشد')) {
      return NextResponse.json(
        { success: false, error: errorMessage },
        { status: 404 }
      );
    }

    if (errorMessage.includes('API')) {
      return NextResponse.json(
        { success: false, error: 'خطا در تنظیمات سرویس هواشناسی' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: false, error: 'خطا در دریافت اطلاعات هواشناسی' },
      { status: 500 }
    );
  }
}
