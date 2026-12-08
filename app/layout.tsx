import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { MotionConfig } from 'framer-motion'
import { site } from '@/data/site'
import './globals.css'

const sans = Geist({ subsets: ['latin'], variable: '--font-geist-sans', display: 'swap' })
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: { default: `${site.name} — Developer`, template: `%s — ${site.name}` },
  description: site.description,
  openGraph: {
    title: `${site.name} — Developer`,
    description: site.description,
    url: site.domain,
    siteName: site.name,
    images: ['/og-logo.png'],
    type: 'website',
  },
  twitter: { card: 'summary', title: `${site.name} — Developer`, description: site.description },
}

export const viewport: Viewport = { themeColor: '#080808', colorScheme: 'dark' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>
        {/* "user" = honour the OS reduced-motion setting everywhere. */}
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  )
}
