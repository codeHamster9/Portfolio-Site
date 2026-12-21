import { ArrowDownRight, Mail } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { profile } from '@/features/home/data/profile'

export function Hero() {
  return (
    <section id="top" className="border-b border-line">
      <div className="mx-auto flex min-h-11 max-w-[1240px] items-center justify-between gap-6 border-b border-line px-5 font-mono text-[11px] tracking-[0.12em] text-muted-ink uppercase sm:px-8">
        <span className="text-acid">■ Live // Operator online</span>
        <span className="hidden md:inline">Tel-Aviv 32.0853°N 34.7818°E</span>
        <span className="text-acid">Systems nominal // 2026</span>
      </div>

      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-24">
        <div className="grid items-end gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="mb-6 font-mono text-xs tracking-[0.14em] text-acid uppercase">
              &gt; init / identity
            </p>
            <h1
              aria-label="Ship hard systems."
              className="font-sans text-[clamp(3.25rem,8vw,7.5rem)] leading-[0.86] font-bold tracking-[-0.055em] text-foreground uppercase"
            >
              Ship
              <br />
              <span className="text-acid">hard</span>
              <br />
              <span className="text-cyan-300">systems.</span>
            </h1>
          </div>

          <div className="max-w-md">
            <p className="mb-6 text-[15px] leading-[1.85] text-muted-ink">{profile.bio}</p>

            <div className="border border-cyan-300/25 bg-ink/70 p-4 font-mono text-xs leading-[1.9] text-muted-ink shadow-[0_0_28px_rgba(0,240,255,0.06)]">
              <div className="mb-2 text-[10px] tracking-[0.1em] text-cyan-300">
                // CURRENT PROCESS
              </div>
              <div>
                $ focus <span className="text-cyan-300">--mode</span>{' '}
                <span className="text-acid">production</span>
              </div>
              <div>$ stack add react typescript node aws</div>
              <div>
                $ run ai-pair <span className="text-acid">claude-code n8n ollama</span>
              </div>
              <div>$ status OPEN_TO_ROLES</div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <a href="#work">
                  View case files
                  <ArrowDownRight />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href={`mailto:${profile.email}`}>
                  <Mail />
                  Get in touch
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
