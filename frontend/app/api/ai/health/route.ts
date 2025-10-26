import { NextRequest, NextResponse } from 'next/server'

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_BASE_URL?.replace('/api/v1', '') || 'http://localhost:3005'

export async function GET(_request: NextRequest) {
  try {
    const resp = await fetch(`${BACKEND_URL}/api/v1/health`)
    const data = await resp.json()
    return NextResponse.json(data, { status: resp.status })
  } catch (error: any) {
    return NextResponse.json({ ok: false, error: 'AI backend health failed' }, { status: 503 })
  }
}


