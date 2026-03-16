'use client'

import { useState, useMemo, useEffect } from 'react'
import type { NewsCategory } from '@/lib/types'
import { MOCK_ARTICLES, MOCK_FEATURED_ARTICLES } from '@/lib/mockData'
import FeaturedCard from '@/components/news/FeaturedCard'
import FilterTabs from '@/components/news/FilterTabs'
import NewsFeed from '@/components/news/NewsFeed'

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const TITLE = 'AI TREND NEWS'
const TOTAL_FRAMES = 30
const FRAME_INTERVAL = 40

function randomChar() {
  return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)]
}

type TitleChar = { char: string; resolved: boolean }

function makeScrambled(): TitleChar[] {
  return TITLE.split('').map(c => ({
    char: c === ' ' ? ' ' : randomChar(),
    resolved: c === ' ',
  }))
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<NewsCategory>('all')
  const [titleKey, setTitleKey] = useState(0)
  const [titleChars, setTitleChars] = useState<TitleChar[]>(
    TITLE.split('').map(c => ({ char: c, resolved: true }))
  )

  useEffect(() => {
    setTitleKey(k => k + 1)
  }, [])

  useEffect(() => {
    if (titleKey === 0) return

    setTitleChars(makeScrambled())

    let frame = 0
    const interval = setInterval(() => {
      frame++
      setTitleChars(
        TITLE.split('').map((original, i) => {
          if (original === ' ') return { char: ' ', resolved: true }
          const resolveAt = Math.ceil((i + 1) * TOTAL_FRAMES / TITLE.length)
          if (frame >= resolveAt) return { char: original, resolved: true }
          return { char: randomChar(), resolved: false }
        })
      )
      if (frame >= TOTAL_FRAMES) clearInterval(interval)
    }, FRAME_INTERVAL)

    return () => clearInterval(interval)
  }, [titleKey])

  const filteredArticles = useMemo(() => {
    const feed = MOCK_ARTICLES.filter((a) => !a.isFeatured)
    if (activeTab === 'all') return feed
    return feed.filter((a) => a.category === activeTab)
  }, [activeTab])

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#0A0A0A' }}>

      {/* ─── Hero ─── */}
      <section className="mx-auto max-w-[1280px] px-10 pb-16 md:px-6 md:py-12 tracking-[0px]" style={{ paddingTop: '160px' }}>
        <h1
          className="font-sans font-bold leading-[1.05] tracking-[-0.03em] md:text-[44px] sm:text-[36px]"
          style={{ fontSize: '150px', letterSpacing: '-6px', fontFamily: 'SFMono-Regular, Consolas, "Liberation Mono", monospace' }}
        >
          {titleChars.map(({ char, resolved }, i) => (
            <span
              key={i}
              style={{
                display: 'inline-block',
                color: resolved ? '#F0F0F0' : '#00FF88',
                transition: resolved ? 'color 0.08s ease-out' : 'none',
              }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>
      </section>

      {/* ─── Featured Articles ─── */}
      <section className="mx-auto max-w-[1280px] px-10 md:px-6">
        {MOCK_FEATURED_ARTICLES.map((article) => (
          <FeaturedCard key={article.id} article={article} />
        ))}
      </section>

      {/* ─── News Feed ─── */}
      <section className="mx-auto max-w-[1280px] px-10 py-12 md:px-6 md:py-8">
        {/* Section header */}
        <div className="mb-8 flex items-end justify-between" style={{ fontSize: '16px', letterSpacing: '0px' }}>
          <p className="font-mono text-[10px] uppercase tracking-[0px]" style={{ color: '#666666' }}>
            # 최신 뉴스
          </p>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em]" style={{ color: '#666666' }}>
            {filteredArticles.length}건
          </span>
        </div>

        {/* Filter tabs */}
        <div className="mb-8">
          <FilterTabs activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Feed */}
        <NewsFeed articles={filteredArticles} isLoading={false} />
      </section>
    </main>
  )
}
