/**
 * City Search API Route
 * GET /api/cities/search?q=query
 */

import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const query = searchParams.get('q');

    if (!query || query.length < 2) {
      return NextResponse.json({
        success: true,
        data: [],
      });
    }

    // Using Open-Meteo geocoding API for city search
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=10&language=en&format=json`;
    
    const response = await fetch(url);

    if (!response.ok) {
      return NextResponse.json({
        success: true,
        data: [],
      });
    }

    const data: any = await response.json();

    if (!data.results || data.results.length === 0) {
      return NextResponse.json({
        success: true,
        data: [],
      });
    }

    const cities = data.results.map((result: any) => ({
      name: result.name,
      country: result.country,
      countryCode: result.country_code,
      lat: result.latitude,
      lon: result.longitude,
      admin1: result.admin1,
    }));

    return NextResponse.json({
      success: true,
      data: cities,
    });
  } catch (error) {
    console.error('City search API error:', error);

    return NextResponse.json(
      { success: false, error: 'خطا در جستجوی شهر' },
      { status: 500 }
    );
  }
}
