export default function SkeletonCard() {
  return (
    <div className="relative overflow-hidden border-b border-white/[0.07] py-6">
      {/* shimmer */}
      <div className="absolute inset-0 -translate-x-full animate-scan-line bg-gradient-to-r from-transparent via-white/[0.03] to-transparent" />

      {/* Source + date */}
      <div className="mb-3 flex items-center gap-2.5">
        <div className="h-3.5 w-16 rounded-sm bg-ink-800" />
        <div className="h-3.5 w-10 rounded-sm bg-ink-800" />
      </div>

      {/* Title */}
      <div className="mb-3 space-y-2">
        <div className="h-4 w-full rounded bg-ink-800" />
        <div className="h-4 w-4/5 rounded bg-ink-800" />
      </div>

      {/* Summary */}
      <div className="space-y-1.5">
        <div className="h-3 w-full rounded bg-ink-800" />
        <div className="h-3 w-3/4 rounded bg-ink-800" />
      </div>
    </div>
  )
}
