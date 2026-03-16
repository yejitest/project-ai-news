import { NextRequest, NextResponse } from 'next/server'
import { translateToKorean } from '@/lib/translate/translate'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { text } = body as { text?: string }

    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'text field is required' }, { status: 400 })
    }

    const translated = await translateToKorean(text)
    return NextResponse.json({ translated })
  } catch (error) {
    console.error('[POST /api/translate]', error)
    return NextResponse.json({ error: 'Translation failed' }, { status: 500 })
  }
}
