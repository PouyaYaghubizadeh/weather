/**
 * Weather History API Route
 * 
 * GET /api/weather/history?city=CityName&limit=50&sessionId=xxx
 * Returns historical weather data for the specified city
 */

import { NextRequest, NextResponse } from 'next/server';
import { getHistoricalWeatherData } from '@/lib/weather-open-meteo';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const city = searchParams.get('city');
    const limitParam = searchParams.get('limit');
    const sessionId = searchParams.get('sessionId') || 'default';
    const limit = limitParam ? parseInt(limitParam, 10) : 50;

    if (!city) {
      return NextResponse.json(
        { success: false, error: 'City parameter is required' },
        { status: 400 }
      );
    }

    if (isNaN(limit) || limit < 1 || limit > 100) {
      return NextResponse.json(
        { success: false, error: 'Limit must be between 1 and 100' },
        { status: 400 }
      );
    }

    const historicalData = await getHistoricalWeatherData(city, sessionId, limit);

    return NextResponse.json({
      success: true,
      data: historicalData,
      count: historicalData.length,
    });
  } catch (error) {
    console.error('Weather history API error:', error);
    
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch historical weather data';

    return NextResponse.json(
      { success: false, error: errorMessage },
      { status: 500 }
    );
  }
}
