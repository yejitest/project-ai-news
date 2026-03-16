import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MOCK_ARTICLES } from '@/lib/mockData'
import SourceBadge from '@/components/news/SourceBadge'
import { NEWS_SOURCES } from '@/lib/constants'

interface ArticlePageProps {
  params: Promise<{ id: string }>
}

const CATEGORY_LABELS: Record<string, string> = {
  'ai-update': 'AI 업데이트',
  'design-ai': '디자인 & AI',
  'tools-product': '도구 & 프로덕트',
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { id } = await params
  const article = MOCK_ARTICLES.find((a) => a.id === id)
  if (!article) return { title: 'AI Trend NEWS' }
  return {
    title: `${article.titleKo ?? article.title} — AI Trend NEWS`,
    description: article.summaryKo ?? article.summary,
  }
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params
  const article = MOCK_ARTICLES.find((a) => a.id === id)
  if (!article) notFound()

  const source = NEWS_SOURCES.find((s) => s.id === article.source)
  const publishedDate = new Date(article.publishedAt).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  const related = MOCK_ARTICLES.filter(
    (a) => a.id !== article.id && a.category === article.category
  ).slice(0, 3)

  return (
    <main className="animate-fade-in">

      {/* Breadcrumb bar */}
      <div className="border-b border-white/[0.07] px-12 py-4 lg:px-10 md:px-6">
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-400 transition-colors duration-normal hover:text-ink-200"
        >
          ← 뉴스 목록으로
        </Link>
      </div>

      <div className="mx-auto max-w-[1280px]">
        <div className="px-12 py-16 lg:px-10 md:px-6 md:py-10">
          <div className="mx-auto max-w-[720px]">

            {/* Article header */}
            <header className="mb-12 border-b border-white/[0.07] pb-12">
              {/* Meta */}
              <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2">
                <SourceBadge sourceId={article.source} isNew={article.isNew} />
                {article.category !== 'all' && (
                  <span className="font-mono text-label-sm uppercase tracking-[0.15em] text-ink-400">
                    {CATEGORY_LABELS[article.category]}
                  </span>
                )}
                <span className="h-3 w-px bg-white/[0.10]" />
                <time className="font-mono text-[11px] text-ink-400">{publishedDate}</time>
              </div>

              {/* Title */}
              <h1 className="mb-6 text-display-lg font-bold leading-[1.08] tracking-[-0.02em] text-ink-50 md:text-display-md">
                {article.titleKo ?? article.title}
              </h1>

              {/* Lead */}
              <p className="text-body-lg leading-[1.75] text-ink-400">
                {article.summaryKo ?? article.summary}
              </p>
            </header>

            {/* Body */}
            <div className="mb-16 space-y-5 text-body-lg leading-[1.75] text-ink-300">
              <p>
                이 기사는 외부 소스에서 수집된 콘텐츠입니다. 전체 원문은 원문 출처 링크에서 확인하실 수 있습니다.
              </p>
              <p className="text-ink-400">
                번역 및 요약 기능은 추후 DeepL API 또는 Google Translate API 연동을 통해 자동 제공될 예정입니다.
              </p>
            </div>

            {/* Original source */}
            <div className="mb-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.07] pt-8 sm:flex-row sm:items-center">
              <div>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.20em] text-ink-400">
                  원문 출처
                </p>
                <p className="text-body-sm text-ink-400">{source?.name ?? article.source}</p>
              </div>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-green transition-colors duration-normal hover:text-brand-green-dim"
              >
                원문 보기 →
              </a>
            </div>

            {/* Related articles */}
            {related.length > 0 && (
              <div className="border-t border-white/[0.07] pt-10">
                <p className="mb-8 font-mono text-[10px] uppercase tracking-[0.25em] text-ink-400">
                  ##### 관련 기사
                </p>
                <div>
                  {related.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/article/${rel.id}`}
                      className="group flex items-start justify-between gap-6 border-b border-white/[0.07] py-5 transition-colors duration-normal hover:border-white/[0.14]"
                    >
                      <div className="min-w-0">
                        <div className="mb-1.5 flex items-center gap-2.5">
                          <SourceBadge sourceId={rel.source} />
                        </div>
                        <h4 className="text-heading-sm font-bold text-ink-300 transition-colors duration-normal group-hover:text-brand-green">
                          {rel.titleKo ?? rel.title}
                        </h4>
                      </div>
                      <span className="mt-1 shrink-0 font-mono text-label-sm text-brand-green opacity-0 transition-all duration-normal group-hover:translate-x-1 group-hover:opacity-100">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
