import type { NewsArticle, NewsSourceId } from '../types'
import { NEWS_SOURCES } from '../constants'

// TODO: Install rss-parser — npm install rss-parser
// import Parser from 'rss-parser'

export async function parseRSSFeed(sourceId: NewsSourceId): Promise<NewsArticle[]> {
  const source = NEWS_SOURCES.find((s) => s.id === sourceId)
  if (!source?.rssUrl) return []

  // TODO: Implement RSS parsing
  // const parser = new Parser()
  // const feed = await parser.parseURL(source.rssUrl)
  // return feed.items.map((item) => mapFeedItemToArticle(item, sourceId))

  return []
}
