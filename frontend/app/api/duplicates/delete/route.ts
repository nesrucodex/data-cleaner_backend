import { NextRequest, NextResponse } from 'next/server';
import axiosClient from '@/lib/axiosClient';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { entityIds, entityType } = body;

    if (!entityIds || !entityType) {
      return NextResponse.json(
        { error: 'Missing required parameters' },
        { status: 400 }
      );
    }

    // Forward request to backend
    const response = await axiosClient.post('/duplicates/delete', {
      entityIds: entityIds,
      entityType: entityType
    });

    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error('Error deleting entities:', error);
    return NextResponse.json(
      { error: 'Failed to delete entities' },
      { status: 500 }
    );
  }
}