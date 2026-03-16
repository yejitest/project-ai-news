'use client'

import Link from 'next/link'

const CENTER_LINKS = [
  { href: '/', label: '뉴스' },
  { href: '/', label: '소스' },
  { href: '/', label: 'AI 인사이트' },
]

export default function Navbar() {
  return (
    <header
      className="sticky top-0 z-[100] border-b border-white/[0.08] backdrop-blur-xl"
      style={{ backgroundColor: 'rgba(10,10,10,0.95)' }}
    >
      <div className="mx-auto flex h-[60px] max-w-[1280px] items-center px-10 md:h-[56px] md:px-6">

        {/* Logo — left */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <span className="relative flex h-[7px] w-[7px]">
            <span
              className="absolute inline-flex h-full w-full animate-[pulse_2s_ease-in-out_infinite] rounded-full opacity-60"
              style={{ backgroundColor: '#00FF88' }}
            />
            <span
              className="relative inline-flex h-full w-full rounded-full"
              style={{ backgroundColor: '#00FF88' }}
            />
          </span>
          <span className="font-mono text-[13px] font-bold uppercase tracking-[0.12em] text-[#F0F0F0] transition-colors duration-200 hover:text-[#00FF88]">
            AI TREND NEWS
          </span>
        </Link>

        {/* Center links */}
        <nav className="hidden flex-1 items-center justify-center gap-10 sm:flex">
          {CENTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#888888] transition-colors duration-200 hover:text-[#F0F0F0]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right CTA */}
        <Link
          href="/"
          className="ml-auto shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F0F0F0] transition-colors duration-200 hover:text-[#00FF88] sm:ml-0"
        >
          소개하기
        </Link>
      </div>
    </header>
  )
}
