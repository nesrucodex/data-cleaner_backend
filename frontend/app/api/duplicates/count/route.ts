import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_BASE_URL?.replace('/api/v1', '') || 'http://localhost:3005';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || '2';

    const url = `${BACKEND_URL}/api/v1/cleanup/entities/similar/by-name/${encodeURIComponent(type)}?page=1&limit=1`;
    const resp = await fetch(url, { headers: { 'Content-Type': 'application/json' } });

    if (!resp.ok) {
      throw new Error(`Backend responded with ${resp.status}`);
    }

    const data = await resp.json();
    const total = data?.data?.pagination?.total ?? 0;

    return NextResponse.json({ success: true, data: { count: total } });
  } catch (error) {
    console.error('Error fetching duplicate count:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch duplicate count', data: { count: 0 } },
      { status: 500 }
    );
  }
}