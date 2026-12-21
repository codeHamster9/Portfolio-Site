import type { Metadata, Viewport } from 'next'
import { DM_Mono, Space_Grotesk } from 'next/font/google'
import type { ReactNode } from 'react'

import { SiteLayout } from '@/components/layout/SiteLayout'
import { AppProviders } from '@/providers/AppProviders'

import './globals.css'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const dmMono = DM_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-dm-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Idan Sagi — Portfolio',
    template: '%s — Idan Sagi',
  },
  description:
    'Idan Sagi — Senior Fullstack & Frontend Engineer. Product-minded web systems in React, TypeScript and Node.js.',
  applicationName: 'Idan Sagi — Portfolio',
  authors: [{ name: 'Idan Sagi' }],
  keywords: [
    'Idan Sagi',
    'Senior Fullstack Engineer',
    'Senior Frontend Engineer',
    'React',
    'TypeScript',
    'Node.js',
    'Tel Aviv',
  ],
  openGraph: {
    title: 'Idan Sagi — Portfolio',
    description:
      'Senior Fullstack & Frontend Engineer building fast, reliable web systems with React, TypeScript and Node.js.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Idan Sagi — Portfolio',
    description:
      'Senior Fullstack & Frontend Engineer building fast, reliable web systems with React, TypeScript and Node.js.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: '#07060f',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`dark ${spaceGrotesk.variable} ${dmMono.variable}`}>
      <body>
        <AppProviders>
          <SiteLayout>{children}</SiteLayout>
        </AppProviders>
      </body>
    </html>
  )
}
