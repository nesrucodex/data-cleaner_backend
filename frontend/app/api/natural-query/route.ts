import { NextRequest, NextResponse } from 'next/server';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_BASE_URL?.replace('/api/v1', '') || 'http://localhost:3005';
const AI_SERVICE_MODE = (process.env.NEXT_PUBLIC_AI_SERVICE_MODE || 'new').toLowerCase(); // 'new' | 'old'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { question, limit } = body || {};

    if (!question || typeof question !== 'string') {
      return NextResponse.json({ success: false, error: "'question' is required" }, { status: 400 });
    }

    const targetPath = AI_SERVICE_MODE === 'old' ? '/api/v1/natural-query' : '/api/v1/fkre/sql';
    const resp = await fetch(`${BACKEND_URL}${targetPath}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // FKRE /sql ignores limit (no execution); legacy endpoint may accept it
      body: JSON.stringify({ question, ...(AI_SERVICE_MODE === 'old' && limit ? { limit } : {}) }),
    });

    // Always pass through backend response (even 400) so UI can show markdown or details
    const data = await resp.json();
    return NextResponse.json(data, { status: resp.status });
  } catch (error) {
    console.error('Error processing natural query:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to process natural query', message: 'Failed to get AI response' },
      { status: 500 }
    );
  }
}
