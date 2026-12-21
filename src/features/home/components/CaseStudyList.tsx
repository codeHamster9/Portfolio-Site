import { caseStudies } from '@/features/home/data/profile'
import { cn } from '@/lib/utils'

export function CaseStudyList() {
  return (
    <section id="work" className="border-b border-line">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 md:py-20">
        <div className="mb-4 flex items-center gap-4 font-mono text-xs tracking-[0.14em] text-cyan-300 uppercase">
          <span>case_files // 05 entries</span>
          <span className="h-px flex-1 bg-line" />
        </div>

        <div className="border-t border-line">
          {caseStudies.map((item) => (
            <article
              key={item.id}
              className="grid gap-4 border-b border-line py-6 transition-colors hover:bg-cyan-300/[0.025] md:grid-cols-[48px_1fr_auto] md:gap-6 md:px-2"
            >
              <div className="pt-1 font-mono text-xs text-acid">{item.id}</div>

              <div>
                <div className="mb-2 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 className="font-sans text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
                    {item.company}
                  </h2>
                  <span className="font-mono text-[11px] text-muted-ink">
                    {item.period} · {item.role}
                  </span>
                </div>
                <p className="max-w-2xl text-[14.5px] leading-[1.8] text-muted-ink">
                  {item.summary}
                </p>
              </div>

              <div className="flex flex-wrap content-start gap-1.5 md:w-52 md:flex-col md:items-end">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className={cn(
                      'border px-2 py-1 font-mono text-[10.5px] whitespace-nowrap',
                      item.accent === 'acid' && 'border-acid/35 bg-acid/[0.04] text-acid',
                      item.accent === 'cyan' &&
                        'border-cyan-300/35 bg-cyan-300/[0.04] text-cyan-300',
                      !item.accent && 'border-line text-muted-ink',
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
