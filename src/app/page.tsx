import { ArrowUpRight } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { CaseStudyList } from '@/features/home/components/CaseStudyList'
import { Hero } from '@/features/home/components/Hero'
import { StackSection } from '@/features/home/components/StackSection'
import { profile } from '@/features/home/data/profile'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CaseStudyList />
      <StackSection />

      <section id="contact" className="border-b border-line">
        <div className="py-14 md:py-16">
          <div className="flex flex-col justify-between gap-8 border border-neon-magenta/45 bg-gradient-to-r from-neon-magenta/[0.09] to-neon-cyan/[0.06] p-8 shadow-[inset_0_0_40px_rgba(255,43,214,0.05)] md:flex-row md:items-center">
            <div>
              <p className="mb-2 font-mono text-xs tracking-[0.14em] text-neon-cyan uppercase">
                // open channel
              </p>
              <h2 className="font-sans text-3xl font-semibold tracking-[-0.04em] text-foreground md:text-[43px]">
                READY TO <span className="text-neon-magenta">EXECUTE?</span>
              </h2>
            </div>
            <Button
              asChild
              size="lg"
              className="font-mono text-xs shadow-[0_0_22px_rgba(0,240,255,0.4)]"
            >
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
