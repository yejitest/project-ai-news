import type { NewsArticle } from '@/lib/types'
import NewsCard from './NewsCard'
import SkeletonCard from './SkeletonCard'

interface NewsFeedProps {
  articles: NewsArticle[]
  isLoading?: boolean
}

export default function NewsFeed({ articles, isLoading = false }: NewsFeedProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 divide-x divide-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    )
  }

  if (articles.length === 0) {
    return (
      <div className="border-t border-white/[0.07] py-20 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.20em] text-ink-600">
          해당 카테고리의 뉴스가 없습니다
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 divide-x divide-white/[0.07] border-t border-white/[0.07] sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article, i) => (
        <div
          key={article.id}
          className="animate-slide-up"
          style={{ animationDelay: `${i * 25}ms` }}
        >
          <NewsCard article={article} />
        </div>
      ))}
    </div>
  )
}
