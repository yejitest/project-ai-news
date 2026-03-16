import type { NewsArticle, NewsCategory } from '../types'
import { parseRSSFeed } from './rssParser'
import { fetchGoogleNews } from './googleNews'

export async function fetchAllNews(): Promise<NewsArticle[]> {
  const results = await Promise.allSettled([
    parseRSSFeed('the-verge'),
    parseRSSFeed('design-compass'),
    parseRSSFeed('wired'),
    parseRSSFeed('ux-collective'),
    parseRSSFeed('ars-technica'),
    parseRSSFeed('nng'),
    fetchGoogleNews(),
  ])

  const articles: NewsArticle[] = results
    .filter((r): r is PromiseFulfilledResult<NewsArticle[]> => r.status === 'fulfilled')
    .flatMap((r) => r.value)

  return articles.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
}

export async function fetchNewsByCategory(category: NewsCategory): Promise<NewsArticle[]> {
  const all = await fetchAllNews()
  if (category === 'all') return all
  return all.filter((a) => a.category === category)
}

export async function fetchFeaturedNews(): Promise<NewsArticle | null> {
  const articles = await fetchAllNews()
  return articles.find((a) => a.isFeatured) ?? articles[0] ?? null
}
