import type { NewsSource, FilterTab } from './types'

export const NEWS_SOURCES: NewsSource[] = [
  {
    id: 'the-verge',
    name: 'The Verge',
    url: 'https://www.theverge.com',
    badgeColor: '#0088FF',
    rssUrl: 'https://www.theverge.com/rss/index.xml',
  },
  {
    id: 'design-compass',
    name: 'Design Compass',
    url: 'https://designcompass.org',
    badgeColor: '#FF6B35',
    rssUrl: 'https://designcompass.org/feed',
  },
  {
    id: 'wired',
    name: 'Wired',
    url: 'https://www.wired.com',
    badgeColor: '#888888',
    rssUrl: 'https://www.wired.com/feed/rss',
  },
  {
    id: 'ux-collective',
    name: 'UX Collective',
    url: 'https://uxdesign.cc',
    badgeColor: '#00FF88',
    rssUrl: 'https://uxdesign.cc/feed',
  },
  {
    id: 'ars-technica',
    name: 'Ars Technica',
    url: 'https://arstechnica.com',
    badgeColor: '#FFAA00',
    rssUrl: 'https://feeds.arstechnica.com/arstechnica/index',
  },
  {
    id: 'nng',
    name: 'Nielsen Norman Group',
    url: 'https://www.nngroup.com',
    badgeColor: '#888888',
    rssUrl: 'https://www.nngroup.com/feed/rss/',
  },
  {
    id: 'google-news',
    name: 'Google News',
    url: 'https://news.google.com',
    badgeColor: '#0088FF',
  },
  {
    id: 'tldr-design',
    name: 'TLDR Design',
    url: 'https://tldr.tech/design',
    badgeColor: '#888888',
  },
]

export const SOURCE_BADGE_COLORS: Record<string, string> = {
  'the-verge': '#0088FF',
  'design-compass': '#FF6B35',
  'wired': '#888888',
  'ux-collective': '#00FF88',
  'ars-technica': '#FFAA00',
  'nng': '#888888',
  'google-news': '#0088FF',
  'tldr-design': '#888888',
}

export const FILTER_TABS: FilterTab[] = [
  { value: 'all', label: '전체' },
  { value: 'ai-update', label: 'AI 업데이트' },
  { value: 'design-ai', label: '디자인 & AI' },
  { value: 'tools-product', label: '도구 & 프로덕트' },
]
