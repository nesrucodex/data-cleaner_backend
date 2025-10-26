import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_BASE_URL?.replace('/api/v1', '') || 'http://localhost:3005';

export async function GET(request: NextRequest) {
  try {
    const resp = await fetch(`${BACKEND_URL}/api/v1/fkre/vector-health`);
    const data = await resp.json();
    return NextResponse.json(data, { status: resp.status });
  } catch (error) {
    console.error('Error checking vector service health:', error);
    return NextResponse.json(
      { status: 'unhealthy', vector_service: 'disconnected', error: 'Failed to check vector service health' },
      { status: 500 }
    );
  }
}
