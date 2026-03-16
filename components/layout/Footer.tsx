import Link from 'next/link'

const RIGHT_LINKS = [
  { label: '채용', href: '/' },
  { label: '뉴스', href: '/' },
  { label: '소개', href: '/' },
  { label: '소개하기', href: '/' },
]

const LEFT_LINKS = [
  { label: 'X (Twitter)', href: '/' },
  { label: 'LinkedIn', href: '/' },
  { label: 'Instagram', href: '/' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer
      className="border-t border-white/[0.07]"
      style={{ backgroundColor: '#0A0A0A' }}
    >
      <div className="mx-auto max-w-[1280px] px-10 py-14 md:px-6">

        {/* Top row */}
        <div className="mb-12 flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <span className="h-[6px] w-[6px] rounded-full" style={{ backgroundColor: '#00FF88' }} />
            <span
              className="font-mono text-[13px] font-bold uppercase tracking-[0.12em]"
              style={{ color: '#F0F0F0' }}
            >
              AI TREND NEWS
            </span>
          </div>

          {/* Right link grid */}
          <div className="grid grid-cols-2 gap-x-12 gap-y-3 sm:flex sm:gap-10">
            {RIGHT_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 hover:text-white"
                style={{ color: '#444444' }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col items-start justify-between gap-6 border-t border-white/[0.07] pt-8 sm:flex-row sm:items-end">
          {/* Left social */}
          <div className="flex flex-wrap gap-6">
            {LEFT_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-mono text-[10px] uppercase tracking-[0.12em] transition-colors duration-200 hover:text-white"
                style={{ color: '#666666' }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right meta */}
          <div className="flex flex-col items-start gap-1 sm:items-end">
            <span
              className="font-mono text-[10px] uppercase tracking-[0.12em]"
              style={{ color: '#666666' }}
            >
              디자이너를 위한 AI 큐레이션
            </span>
            <span
              className="font-mono text-[10px] uppercase tracking-[0.12em]"
              style={{ color: '#666666' }}
            >
              © {year} AI TREND NEWS · v1.0.0
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
