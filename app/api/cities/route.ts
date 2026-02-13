/**
 * Cities API Route
 * 
 * GET /api/cities?sessionId=xxx
 * Returns list of all cities in the database for this session
 */

import { NextResponse } from 'next/server';
import { getAllCities } from '@/lib/weather-open-meteo';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId') || 'default';
    
    const cities = await getAllCities(sessionId);

    return NextResponse.json({
      success: true,
      data: cities,
    });
  } catch (error) {
    console.error('Cities API error:', error);

    return NextResponse.json(
      { error: 'Failed to fetch cities' },
      { status: 500 }
    );
  }
}
