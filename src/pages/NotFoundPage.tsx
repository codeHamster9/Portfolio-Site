import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'

export function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1240px] flex-col items-start justify-center px-5 py-20 sm:px-8">
      <p className="mb-4 font-mono text-xs tracking-[0.14em] text-acid uppercase">// 404</p>
      <h1 className="mb-6 font-sans text-5xl font-bold tracking-[-0.05em] uppercase sm:text-7xl">
        Page not found.
      </h1>
      <p className="mb-8 max-w-md text-[15px] leading-relaxed text-muted-ink">
        This route does not exist. Head back to the workbench.
      </p>
      <Button asChild>
        <Link to="/">Return home</Link>
      </Button>
    </section>
  )
}
