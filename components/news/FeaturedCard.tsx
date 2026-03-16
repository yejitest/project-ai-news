import Image from 'next/image'
import Link from 'next/link'
import type { NewsArticle } from '@/lib/types'
import { SOURCE_BADGE_COLORS } from '@/lib/constants'

interface FeaturedCardProps {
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

export default function FeaturedCard({ article }: FeaturedCardProps) {
  const displayTitle = article.titleKo ?? article.title
  const accentColor = SOURCE_BADGE_COLORS[article.source] ?? '#444444'
  const sourceName = SOURCE_NAMES[article.source] ?? article.source

  return (
    <Link
      href={`/article/${article.id}`}
      className="group grid gap-10 border-b border-white/[0.08] py-10 transition-colors duration-200 hover:border-white/[0.16] md:grid-cols-1 md:gap-6 md:py-8"
      style={{ gridTemplateColumns: '360px 1fr' }}
    >
      {/* Left — image or colour block */}
      <div
        className="relative h-[240px] w-full overflow-hidden md:h-[200px]"
        style={{ backgroundColor: `${accentColor}18` }}
      >
        {article.imageUrl ? (
          <Image
            src={article.imageUrl}
            alt={displayTitle}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 360px"
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{ background: `linear-gradient(135deg, ${accentColor}28 0%, transparent 60%)` }}
          />
        )}
        {/* Bottom gradient for badge legibility */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 55%)' }} />
        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: accentColor }} />
          <span
            className="font-mono text-[10px] uppercase tracking-[0.20em]"
            style={{ color: accentColor }}
          >
            {sourceName}
          </span>
        </div>
      </div>

      {/* Right — content */}
      <div className="flex flex-col justify-between py-1">
        {/* Meta */}
        <div className="mb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#888888]">
            {formatDate(article.publishedAt)} _ {sourceName}
          </span>
        </div>

        {/* Title */}
        <h2
          className="mb-6 flex-1 font-bold leading-snug text-[#F0F0F0]"
          style={{ fontSize: '22px' }}
        >
          {displayTitle}
        </h2>

        {/* READ MORE */}
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-[#F0F0F0] transition-colors duration-200 group-hover:text-[#00FF88]">
            READ MORE
          </span>
          <span className="font-mono text-[11px] text-[#F0F0F0] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#00FF88]">
            →
          </span>
        </div>
      </div>
    </Link>
  )
}
