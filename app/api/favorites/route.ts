/**
 * Favorites API Route
 * GET /api/favorites?sessionId=xxx - Get favorite cities
 * POST /api/favorites - Toggle favorite status
 */

import { NextRequest, NextResponse } from 'next/server';
import { getFavoriteCities, toggleFavorite } from '@/lib/weather-open-meteo';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const sessionId = searchParams.get('sessionId') || 'default';
    
    const favorites = await getFavoriteCities(sessionId);

    return NextResponse.json({
      success: true,
      data: favorites,
    });
  } catch (error) {
    console.error('Favorites GET error:', error);

    return NextResponse.json(
      { error: 'خطا در دریافت شهرهای مورد علاقه' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { cityName, sessionId = 'default' } = body;

    console.log('Favorites POST received:', { cityName, sessionId });

    if (!cityName) {
      return NextResponse.json(
        { success: false, error: 'نام شهر الزامی است' },
        { status: 400 }
      );
    }

    const isFavorite = await toggleFavorite(cityName, sessionId);

    console.log('Toggle favorite result:', { cityName, sessionId, isFavorite });

    return NextResponse.json({
      success: true,
      isFavorite,
    });
  } catch (error) {
    console.error('Favorites POST error:', error);
    console.error('Error details:', {
      message: error instanceof Error ? error.message : 'Unknown error',
      stack: error instanceof Error ? error.stack : undefined
    });

    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'خطا در تغییر وضعیت علاقه‌مندی' },
      { status: 500 }
    );
  }
}
