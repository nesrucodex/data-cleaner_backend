import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_BASE_URL?.replace('/api/v1', '') || 'http://localhost:3005';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { entities } = body;

    if (!entities || !Array.isArray(entities)) {
      return NextResponse.json({ error: 'Entities array is required' }, { status: 400 });
    }

    // Forward only the array payload expected by Data Cleaner backend
    const resp = await fetch(`${BACKEND_URL}/api/v1/cleanup/entities/duplicates/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entities),
    });

    if (!resp.ok) {
      throw new Error(`Backend responded with ${resp.status}`);
    }

    const data = await resp.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Error analyzing duplicates via backend:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to analyze duplicates - backend unavailable' },
      { status: 500 }
    );
  }
}
