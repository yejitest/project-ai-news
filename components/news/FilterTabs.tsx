'use client'

import { FILTER_TABS } from '@/lib/constants'
import type { NewsCategory } from '@/lib/types'

interface FilterTabsProps {
  activeTab: NewsCategory
  onTabChange: (tab: NewsCategory) => void
}

export default function FilterTabs({ activeTab, onTabChange }: FilterTabsProps) {
  return (
    <div className="flex items-center gap-8 border-b border-white/[0.07] sm:gap-10">
      {FILTER_TABS.map((tab) => {
        const isActive = activeTab === tab.value
        return (
          <button
            key={tab.value}
            onClick={() => onTabChange(tab.value)}
            className={[
              'relative pb-4 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-200',
              isActive
                ? 'text-[#F0F0F0]'
                : 'text-[#666666] hover:text-[#F0F0F0]',
            ].join(' ')}
          >
            {tab.label}
            {isActive && (
              <span
                className="absolute bottom-0 left-0 h-[1px] w-full"
                style={{ backgroundColor: '#00FF88' }}
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
