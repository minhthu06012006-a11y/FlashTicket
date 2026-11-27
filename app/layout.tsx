import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'FlashTicket — Vé sự kiện Việt Nam',
  description: 'Khám phá concert, liveshow, lễ hội âm nhạc, sự kiện gaming và trải nghiệm văn hóa trên khắp Việt Nam cùng FlashTicket.',
  openGraph: {
    title: 'FlashTicket — Vé sự kiện Việt Nam',
    description: 'Tìm sự kiện yêu thích, xem thông tin poster và khám phá lịch diễn trên khắp Việt Nam cùng FlashTicket.',
    type: 'website',
    locale: 'vi_VN',
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#050a1b',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
