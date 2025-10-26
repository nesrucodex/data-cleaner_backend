import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_BASE_URL?.replace('/api/v1', '') || 'http://localhost:3005';

// Maps Data Cleaner backend response to frontend expected shape
function mapBackendToFrontend(data: any, page: number, pageSize: number) {
  const duplicateGroups = data?.data?.duplicateGroups || [];
  const total = data?.data?.pagination?.total || 0;

  // Frontend expects an array of duplicate "entities"; we map group names to a minimal structure
  const duplicates = duplicateGroups.map((g: any) => ({
    id: g.name,
    name: g.name,
    duplicateCount: g.duplicateCount || 0,
    entityType: 2,
    phoneNumbers: [],
    emailAddresses: [],
    entities: []
  }));

  return {
    success: true,
    data: {
      duplicates,
      pagination: {
        totalGroups: total,
        page,
        pageSize,
        hasMore: page * pageSize < total,
      },
      metadata: null,
    },
  };
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || '2';
    const page = parseInt(searchParams.get('page') || '1', 10);
    const pageSize = parseInt(searchParams.get('pageSize') || '25', 10);

    const url = `${BACKEND_URL}/api/v1/cleanup/entities/similar/by-name/${encodeURIComponent(type)}?page=${page}&limit=${pageSize}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Backend responded with ${response.status}`);
    }

    const backendData = await response.json();
    const mapped = mapBackendToFrontend(backendData, page, pageSize);
    return NextResponse.json(mapped);
  } catch (error) {
    console.error('Error fetching duplicates:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch duplicates',
        data: { duplicates: [], pagination: null, metadata: null },
      },
      { status: 500 }
    );
  }
}