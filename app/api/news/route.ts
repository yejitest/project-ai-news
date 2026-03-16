import { NextRequest, NextResponse } from 'next/server'
import { fetchAllNews, fetchNewsByCategory } from '@/lib/news/fetchNews'
import type { NewsCategory } from '@/lib/types'

export const revalidate = 3600

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl
  const category = (searchParams.get('category') ?? 'all') as NewsCategory

  try {
    const articles = await fetchNewsByCategory(category)
    return NextResponse.json({ articles, total: articles.length })
  } catch (error) {
    console.error('[GET /api/news]', error)
    return NextResponse.json({ error: 'Failed to fetch news' }, { status: 500 })
  }
}
