import Link from 'next/link'

import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-start justify-center py-20">
      <p className="mb-4 font-mono text-xs tracking-[0.14em] text-neon-lime uppercase">// 404</p>
      <h1 className="mb-6 font-sans text-5xl font-bold tracking-[-0.05em] uppercase sm:text-7xl">
        Page not found.
      </h1>
      <p className="mb-8 max-w-md font-mono text-[14.5px] leading-relaxed text-muted-ink">
        This route does not exist. Head back to the workbench.
      </p>
      <Button asChild className="font-mono text-xs">
        <Link href="/">Return home</Link>
      </Button>
    </section>
  )
}
