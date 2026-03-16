import { NEWS_SOURCES, SOURCE_BADGE_COLORS } from '@/lib/constants'
import type { NewsSourceId } from '@/lib/types'

interface SourceBadgeProps {
  sourceId: NewsSourceId
  isNew?: boolean
}

export default function SourceBadge({ sourceId, isNew }: SourceBadgeProps) {
  const source = NEWS_SOURCES.find((s) => s.id === sourceId)
  const color = SOURCE_BADGE_COLORS[sourceId] ?? '#888888'
  const name = source?.name ?? sourceId

  if (isNew) {
    return (
      <span className="inline-block rounded-sm bg-brand-green px-2 py-[3px] font-mono text-label-sm font-bold uppercase tracking-[0.15em] text-ink-950">
        NEW
      </span>
    )
  }

  return (
    <span
      className="inline-block rounded-sm px-2 py-[3px] font-mono text-label-sm uppercase tracking-[0.15em]"
      style={{ border: `1px solid ${color}`, color }}
    >
      {name}
    </span>
  )
}
