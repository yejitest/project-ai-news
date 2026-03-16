export interface NewsArticle {
  id: string
  title: string
  titleKo?: string
  summary: string
  summaryKo?: string
  source: NewsSourceId
  url: string
  publishedAt: string
  category: NewsCategory
  imageUrl?: string
  isNew?: boolean
  isFeatured?: boolean
}

export type NewsSourceId =
  | 'the-verge'
  | 'design-compass'
  | 'wired'
  | 'ux-collective'
  | 'ars-technica'
  | 'nng'
  | 'google-news'
  | 'tldr-design'

export type NewsCategory =
  | 'all'
  | 'ai-update'
  | 'design-ai'
  | 'tools-product'

export interface NewsSource {
  id: NewsSourceId
  name: string
  url: string
  badgeColor: string
  rssUrl?: string
}

export interface FilterTab {
  value: NewsCategory
  label: string
}
