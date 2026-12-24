'use client'

import { Menu, X } from 'lucide-react'

import { cn } from '@/lib/utils'
import { useUiStore } from '@/store/uiStore'

const links = [
  { href: '/#work', label: 'case files' },
  { href: '/#stack', label: 'stack' },
  { href: '/#about', label: 'experience log' },
  { href: '/#contact', label: 'contact' },
]

const systemRows = [
  ['UPTIME', '15+ YRS'],
  ['STACK', 'REACT / TS / NODE'],
  ['STATUS', 'OPEN TO ROLES'],
  ['SIGNAL', 'STRONG'],
] as const

export function SiteRail() {
  const mobileMenuOpen = useUiStore((state) => state.mobileMenuOpen)
  const toggleMobileMenu = useUiStore((state) => state.toggleMobileMenu)
  const closeMobileMenu = useUiStore((state) => state.closeMobileMenu)

  return (
    <aside className="relative border-b border-line bg-ink/85 backdrop-blur-md lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-r lg:border-b-0 lg:px-6 lg:py-8">
      <div className="flex items-center justify-between gap-4 px-5 py-4 lg:block lg:p-0">
        <div>
          <a
            href="/#top"
            onClick={closeMobileMenu}
            className="flex items-center gap-2.5 font-sans text-xl font-bold tracking-[-0.03em] text-neon-cyan [text-shadow:0_0_16px_rgba(0,240,255,0.55)]"
          >
            <span className="mb-0.5 inline-block size-2 animate-pulse bg-neon-lime shadow-[0_0_12px_#f7ff58]" />
            <span>
              idan
              <span className="text-neon-magenta [text-shadow:0_0_16px_rgba(255,43,214,0.55)]">
                //
              </span>
              sagi
            </span>
          </a>
          <p className="mt-2 font-mono text-[11.5px] leading-[1.7] text-muted-ink">
            SENIOR FULLSTACK / FRONTEND ENGINEER
            <br />
            TEL AVIV · HYBRID / REMOTE
          </p>
        </div>

        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          className="grid size-10 shrink-0 place-items-center rounded-md border border-line text-foreground md:hidden"
          onClick={toggleMobileMenu}
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <div className="mb-7 hidden border border-neon-cyan/25 bg-neon-cyan/[0.035] p-3 font-mono text-[10.5px] leading-[1.8] text-muted-ink lg:block">
        {systemRows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-3">
            <span>{label}</span>
            <span className="text-neon-lime">{value}</span>
          </div>
        ))}
      </div>

      <nav
        aria-label="Primary"
        className={cn(
          'border-t border-line px-5 py-3 md:flex md:flex-col md:border-t-0 md:px-0 md:py-0',
          mobileMenuOpen ? 'flex flex-col' : 'hidden',
        )}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={closeMobileMenu}
            className="flex items-center gap-1.5 border-b border-neon-cyan/10 py-2.5 font-mono text-xs text-muted-ink transition-colors hover:pl-1 hover:text-neon-cyan"
          >
            <span aria-hidden="true" className="text-neon-magenta">
              &gt;
            </span>
            {link.label}
          </a>
        ))}
      </nav>

      <div className="mt-auto hidden space-y-1 pt-8 font-mono text-[10.5px] leading-[1.8] text-muted-ink lg:block">
        <div>
          <span className="text-neon-lime">●</span> idansagi@gmail.com
        </div>
        <div>linkedin.com/in/idansagi</div>
        <div className="pt-2 text-muted-ink/60">// build 2026.12 · cyber deck</div>
      </div>
    </aside>
  )
}
