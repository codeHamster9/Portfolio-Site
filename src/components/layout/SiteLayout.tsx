import { Outlet } from 'react-router-dom'

import { SiteHeader } from '@/components/layout/SiteHeader'

export function SiteLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content">
        <Outlet />
      </main>
      <footer className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 py-8 font-mono text-[11px] text-muted-ink sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span>© 2026 Idan Sagi · built with React + Vite + Tailwind</span>
        <span className="text-muted-ink/70">// end of file</span>
      </footer>
    </div>
  )
}
