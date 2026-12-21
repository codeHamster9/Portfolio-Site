import { ArrowDownRight, Mail } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { profile } from '@/features/home/data/profile'

export function Hero() {
  return (
    <section id="top" className="border-b border-line">
      <div className="flex min-h-[52px] items-center justify-between gap-6 border-b border-neon-magenta/25 font-mono text-[11px] tracking-[0.12em] text-muted-ink uppercase">
        <span className="text-neon-cyan">■ Live // Operator online</span>
        <span className="hidden md:inline">Tel-Aviv 32.0853°N 34.7818°E</span>
        <span className="text-neon-magenta">Systems nominal // 2026</span>
      </div>

      <div className="py-16 md:py-20">
        <div className="grid items-end gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-12">
          <div>
            <p className="mb-5 font-mono text-xs tracking-[0.14em] text-neon-magenta uppercase">
              &gt; INIT / IDENTITY
            </p>
            <h1
              aria-label="Ship hard systems."
              className="font-sans text-[clamp(3.3rem,7.2vw,6.75rem)] leading-[0.88] font-bold tracking-[-0.055em] text-foreground uppercase"
            >
              Ship
              <br />
              <span className="inline-block text-neon-cyan [text-shadow:4px_4px_0_rgba(255,43,214,0.65),0_0_34px_rgba(0,240,255,0.3)]">
                hard
              </span>
              <br />
              <span className="text-transparent [-webkit-text-stroke:1.5px_#ff2bd6] [text-shadow:0_0_26px_rgba(255,43,214,0.3)]">
                systems.
              </span>
            </h1>
          </div>

          <div className="max-w-[360px]">
            <p className="mb-5 font-mono text-[14.5px] leading-[1.9] text-muted-ink">
              {profile.bio}
            </p>

            <div className="border border-neon-cyan/30 bg-ink/70 p-4 font-mono text-[12px] leading-[1.9] text-muted-ink shadow-[0_0_28px_rgba(0,240,255,0.08)]">
              <div className="mb-1.5 text-[11px] tracking-[0.1em] text-neon-magenta">
                // CURRENT PROCESS
              </div>
              <div>
                $ focus <span className="text-neon-cyan">--mode</span>{' '}
                <span className="text-neon-lime">production</span>
              </div>
              <div>$ stack add react typescript node aws</div>
              <div>
                $ run ai-pair <span className="text-neon-lime">claude-code n8n ollama</span>
              </div>
              <div>
                $ status <span className="text-neon-cyan">OPEN_TO_ROLES</span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="font-mono text-xs">
                <a href="#work">
                  View case files
                  <ArrowDownRight />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-neon-cyan/35 font-mono text-xs text-foreground hover:bg-neon-cyan/10 hover:text-neon-cyan"
              >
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
