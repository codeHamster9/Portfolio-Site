import { caseStudies } from '@/features/home/data/profile'
import { cn } from '@/lib/utils'

export function CaseStudyList() {
  return (
    <section id="work" className="border-b border-line">
      <div className="py-14 md:py-16">
        <div className="mb-4 flex items-center gap-4 font-mono text-[11px] tracking-[0.14em] text-neon-magenta uppercase">
          <span>case_files // 05 entries</span>
          <span className="h-px flex-1 bg-gradient-to-r from-neon-magenta/45 to-transparent" />
        </div>

        <div>
          {caseStudies.map((item) => (
            <article
              key={item.id}
              className="grid gap-3 border-b border-line py-6 transition-colors hover:bg-neon-cyan/[0.035] md:grid-cols-[48px_1fr_250px] md:gap-5 md:px-2"
            >
              <div className="pt-1 font-mono text-xs text-neon-lime">{item.id}</div>

              <div>
                <div className="mb-2 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h2 className="font-sans text-[27px] leading-none font-semibold tracking-[-0.03em] text-foreground">
                    {item.company}
                  </h2>
                  <span className="font-mono text-[11px] whitespace-nowrap text-muted-ink">
                    {item.period} · {item.role}
                  </span>
                </div>
                <p className="max-w-[650px] font-mono text-[14.5px] leading-[1.8] text-muted-ink">
                  {item.summary}
                </p>
              </div>

              <div className="flex flex-wrap content-start gap-1.5 md:flex-col md:items-end">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className={cn(
                      'border px-2 py-1 font-mono text-[10.5px] whitespace-nowrap',
                      item.accent === 'acid' &&
                        'border-neon-lime/40 bg-neon-lime/[0.05] text-neon-lime',
                      item.accent === 'cyan' &&
                        'border-neon-cyan/35 bg-neon-cyan/[0.05] text-neon-cyan',
                      item.accent === 'magenta' &&
                        'border-neon-magenta/45 bg-neon-magenta/[0.06] text-neon-magenta',
                      !item.accent && 'border-line bg-transparent text-muted-ink',
                    )}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
