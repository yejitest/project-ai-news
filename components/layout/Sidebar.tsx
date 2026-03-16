'use client'

import { NEWS_SOURCES, FILTER_TABS } from '@/lib/constants'
import type { NewsCategory } from '@/lib/types'

interface SidebarProps {
  activeCategory?: NewsCategory
  onCategoryChange?: (cat: NewsCategory) => void
}

export default function Sidebar({ activeCategory = 'all', onCategoryChange }: SidebarProps) {
  return (
    <aside className="hidden w-[240px] shrink-0 border-r border-white/[0.07] lg:block">
      <div className="sticky top-[60px] h-[calc(100vh-60px)] overflow-y-auto px-8 py-10">

        {/* Categories */}
        <section className="mb-10">
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.20em] text-ink-600">
            카테고리
          </p>
          <ul className="space-y-1">
            {FILTER_TABS.map((tab) => {
              const isActive = activeCategory === tab.value
              return (
                <li key={tab.value}>
                  <button
                    onClick={() => onCategoryChange?.(tab.value)}
                    className={[
                      'w-full py-1.5 text-left font-mono text-[12px] uppercase tracking-[0.08em] transition-colors duration-normal',
                      isActive ? 'text-brand-green' : 'text-ink-500 hover:text-ink-100',
                    ].join(' ')}
                  >
                    {tab.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        {/* Divider */}
        <div className="mb-10 h-px bg-white/[0.06]" />

        {/* Sources */}
        <section>
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.20em] text-ink-600">
            소스
          </p>
          <ul className="space-y-1">
            {NEWS_SOURCES.map((source) => (
              <li key={source.id}>
                <button className="group flex w-full items-center gap-2.5 py-1.5 text-left transition-colors duration-normal">
                  <span
                    className="h-[5px] w-[5px] shrink-0 rounded-full opacity-50 transition-opacity group-hover:opacity-100"
                    style={{ backgroundColor: source.badgeColor }}
                  />
                  <span className="font-mono text-[12px] text-ink-500 transition-colors duration-normal group-hover:text-ink-100">
                    {source.name}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </aside>
  )
}
