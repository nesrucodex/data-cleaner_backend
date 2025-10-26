import { NextRequest, NextResponse } from 'next/server'

// Minimal pre-analysis stub to unblock the Natural Query UI.
// The real SQL generation and DB routing happens in the FKRE backend via /api/natural-query.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const question = (body?.question || '').toString().trim()
    if (!question) {
      return NextResponse.json({ success: false, error: "'question' is required" }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      // Keep shape minimal; UI only uses plan optionally
      plan: null,
    })
  } catch (error: any) {
    return NextResponse.json({ success: false, error: 'Failed to analyze query' }, { status: 500 })
  }
}
