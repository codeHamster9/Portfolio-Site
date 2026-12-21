import { ArrowUpRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { CaseStudyList } from '@/features/home/components/CaseStudyList'
import { Hero } from '@/features/home/components/Hero'
import { StackSection } from '@/features/home/components/StackSection'
import { profile } from '@/features/home/data/profile'

export function HomePage() {
  return (
    <>
      <Hero />
      <CaseStudyList />
      <StackSection />

      <section id="contact" className="border-b border-line">
        <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-20">
          <div className="flex flex-col justify-between gap-8 border border-acid/40 bg-gradient-to-r from-acid/[0.08] to-cyan-300/[0.04] p-8 md:flex-row md:items-center">
            <div>
              <p className="mb-2 font-mono text-xs tracking-[0.14em] text-cyan-300 uppercase">
                // open channel
              </p>
              <h2 className="font-sans text-3xl font-semibold tracking-[-0.04em] md:text-5xl">
                Have a hard web problem?
              </h2>
            </div>
            <Button asChild size="lg">
              <a href={`mailto:${profile.email}`}>
                {profile.email}
                <ArrowUpRight />
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
