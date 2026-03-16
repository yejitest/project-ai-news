import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'AI Trend NEWS — 디자이너를 위한 AI 트렌드 큐레이션',
  description:
    '디자이너를 위한 AI 트렌드 큐레이션 뉴스 플랫폼 — 여러 소스의 AI 업데이트 소식을 한국어로 한 곳에서',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <body className="bg-[#0A0A0A] text-[#F0F0F0] font-sans antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
