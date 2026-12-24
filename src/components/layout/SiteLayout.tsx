import type { ReactNode } from 'react'

import { SiteRail } from '@/components/layout/SiteRail'

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_78%_18%,rgba(255,43,214,0.16),transparent_36%),radial-gradient(circle_at_18%_82%,rgba(0,240,255,0.1),transparent_40%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] opacity-60 mix-blend-overlay [background:repeating-linear-gradient(0deg,rgba(255,255,255,0.025)_0_1px,transparent_1px_4px)]"
      />

      <div className="relative z-10 lg:grid lg:min-h-screen lg:grid-cols-[280px_1fr]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteRail />
        <main
          id="main-content"
          className="w-full max-w-[1240px] px-5 pb-20 sm:px-8 lg:px-[50px] lg:pb-24"
        >
          {children}
        </main>
      </div>
    </div>
  )
}
