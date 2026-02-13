/**
 * IP-based Location API
 * GET /api/location
 */

import { NextResponse } from 'next/server';
import { headers } from 'next/headers';

export async function GET() {
  try {
    const headersList = await headers();
    const forwarded = headersList.get('x-forwarded-for');
    const ip = forwarded ? forwarded.split(',')[0] : headersList.get('x-real-ip') || '8.8.8.8';

    // For localhost/development, return Tehran as default
    if (ip === '::1' || ip === '127.0.0.1' || ip === 'localhost') {
      return NextResponse.json({
        success: true,
        city: 'Tehran',
        country: 'Iran',
        lat: 35.6892,
        lon: 51.3890,
      });
    }

    // Use ip-api.com with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const response = await fetch(
        `http://ip-api.com/json/${ip}?fields=status,country,city,lat,lon`,
        { signal: controller.signal }
      );
      clearTimeout(timeoutId);
      
      const data = await response.json();

      if (data.status === 'success' && data.city) {
        return NextResponse.json({
          success: true,
          city: data.city,
          country: data.country,
          lat: data.lat,
          lon: data.lon,
        });
      }
    } catch (fetchError) {
      clearTimeout(timeoutId);
      // IP API timeout or error, using fallback
    }

    // Fallback to Tehran
    return NextResponse.json({
      success: true,
      city: 'Tehran',
      country: 'Iran',
      lat: 35.6892,
      lon: 51.3890,
    });
  } catch (error) {
    console.error('Location API error:', error);
    
    // Return default location on error
    return NextResponse.json({
      success: true,
      city: 'Tehran',
      country: 'Iran',
      lat: 35.6892,
      lon: 51.3890,
    });
  }
}
