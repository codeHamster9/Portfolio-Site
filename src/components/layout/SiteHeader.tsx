import { Menu, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { useUiStore } from '@/store/uiStore'

const links = [
  { href: '/#work', label: 'case files' },
  { href: '/#stack', label: 'stack' },
  { href: '/#about', label: 'experience log' },
  { href: '/#contact', label: 'contact' },
]

export function SiteHeader() {
  const mobileMenuOpen = useUiStore((state) => state.mobileMenuOpen)
  const toggleMobileMenu = useUiStore((state) => state.toggleMobileMenu)
  const closeMobileMenu = useUiStore((state) => state.closeMobileMenu)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8">
        <a href="/#top" className="flex items-center gap-3" onClick={closeMobileMenu}>
          <span className="grid size-8 place-items-center rounded-md bg-acid font-mono text-sm font-medium text-ink">
            IS
          </span>
          <span className="font-sans text-lg font-semibold tracking-[-0.03em]">idan.sagi</span>
        </a>

        <nav className="hidden items-center gap-7 font-mono text-xs text-muted-ink md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-acid">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button asChild size="sm" variant="outline">
            <a href="mailto:idansagi@gmail.com">available for work ↗</a>
          </Button>
        </div>

        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          className="grid size-10 place-items-center rounded-md border border-line text-foreground md:hidden"
          onClick={toggleMobileMenu}
        >
          {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav className="border-t border-line bg-panel px-5 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="rounded-md px-2 py-3 font-mono text-sm text-muted-ink transition-colors hover:bg-accent hover:text-acid"
              >
                {link.label}
              </a>
            ))}
            <a
              href="mailto:idansagi@gmail.com"
              onClick={closeMobileMenu}
              className="mt-2 rounded-md px-2 py-3 font-mono text-sm text-acid"
            >
              available for work ↗
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
