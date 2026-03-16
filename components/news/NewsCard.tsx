import Link from 'next/link'
import type { NewsArticle } from '@/lib/types'

interface NewsCardProps {
  article: NewsArticle
}

function formatDate(iso: string): string {
  const d = new Date(iso)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  const yyyy = d.getFullYear()
  return `${mm}/${dd}/${yyyy}`
}

const SOURCE_NAMES: Record<string, string> = {
  'the-verge': 'The Verge',
  'design-compass': 'Design Compass',
  'wired': 'Wired',
  'ux-collective': 'UX Collective',
  'ars-technica': 'Ars Technica',
  'nng': 'NNG',
  'google-news': 'Google News',
  'tldr-design': 'TLDR Design',
}

export default function NewsCard({ article }: NewsCardProps) {
  const displayTitle = article.titleKo ?? article.title
  const sourceName = SOURCE_NAMES[article.source] ?? article.source

  return (
    <Link
      href={`/article/${article.id}`}
      className="group flex h-full flex-col border-b border-white/[0.07] px-6 py-6 transition-colors duration-200 hover:bg-white/[0.02]"
    >
      {/* Date _ Source */}
      <span className="mb-3 font-mono text-[10px] uppercase tracking-[0.15em] text-[#888888]">
        {formatDate(article.publishedAt)} _ {sourceName}
      </span>

      {/* Title */}
      <h3 className="mb-5 flex-1 font-bold leading-snug text-[#F0F0F0]" style={{ fontSize: '15px' }}>
        {displayTitle}
      </h3>

      {/* READ MORE */}
      <div className="flex items-center gap-1.5">
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.15em] text-[#F0F0F0] transition-colors duration-200 group-hover:text-[#00FF88]">
          READ MORE
        </span>
        <span className="font-mono text-[10px] text-[#F0F0F0] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#00FF88]">
          →
        </span>
      </div>
    </Link>
  )
}
