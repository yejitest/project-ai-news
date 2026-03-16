import type { NewsArticle } from '../types'

const GOOGLE_NEWS_KEYWORDS = [
  'AI tools',
  'Generative AI',
  'Design AI',
  'AI design',
]

const GOOGLE_NEWS_RSS_BASE =
  'https://news.google.com/rss/search?hl=en-US&gl=US&ceid=US:en&q='

export async function fetchGoogleNews(): Promise<NewsArticle[]> {
  // TODO: Implement Google News RSS aggregation per keyword
  // for (const keyword of GOOGLE_NEWS_KEYWORDS) {
  //   const url = `${GOOGLE_NEWS_RSS_BASE}${encodeURIComponent(keyword)}`
  //   const items = await parseRSSFeed(url)
  //   ...
  // }

  return []
}
