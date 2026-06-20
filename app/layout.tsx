import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
})

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '700', '800'],
  style: ['normal', 'italic'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Prof. M. V. Pylee Auditorium · SMS CUSAT Renovation Campaign',
  description:
    'Join the alumni-led campaign to renovate the SMS CUSAT auditorium as the Prof. M. V. Pylee Auditorium — a future-ready space for learning, leadership, and pride.',
  keywords:
    'SMS CUSAT, auditorium renovation, Prof M V Pylee, alumni campaign, School of Management Studies, CUSAT, fundraising',
  authors: [{ name: 'SMS Alumni Association, CUSAT' }],
  openGraph: {
    type: 'website',
    siteName: 'SMS CUSAT Auditorium Campaign',
    url: 'https://akshy3.github.io/sms-auditorium/',
    title: 'Prof. M. V. Pylee Auditorium Renovation Campaign',
    description:
      'Together, let us rebuild what built us. A collective alumni-led effort to transform the SMS auditorium into a future-ready space for learning, leadership, and pride.',
    images: [
      {
        url: 'https://akshy3.github.io/sms-auditorium/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Proposed interior of the Prof. M. V. Pylee Auditorium at SMS CUSAT',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Prof. M. V. Pylee Auditorium · SMS CUSAT',
    description:
      'Together, let us rebuild what built us. Join the SMS CUSAT alumni campaign to renovate the Prof. M. V. Pylee Auditorium.',
    images: [
      {
        url: 'https://akshy3.github.io/sms-auditorium/og-image.jpg',
        alt: 'Proposed interior of the Prof. M. V. Pylee Auditorium at SMS CUSAT',
      },
    ],
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
  manifest: '/site.webmanifest',
}

export const viewport: Viewport = {
  themeColor: '#1a2245',
  colorScheme: 'light',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  )
}
