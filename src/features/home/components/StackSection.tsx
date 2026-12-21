import { roles, stackGroups } from '@/features/home/data/profile'

export function StackSection() {
  return (
    <section id="stack" className="border-b border-line">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex items-center gap-4 font-mono text-xs tracking-[0.14em] text-cyan-300 uppercase">
            <span>stack --list</span>
            <span className="h-px flex-1 bg-line" />
          </div>

          <dl>
            {stackGroups.map((group) => (
              <div
                key={group.label}
                className="grid gap-2 border-b border-line py-3 font-mono text-[13px] sm:grid-cols-[118px_1fr] sm:gap-4"
              >
                <dt className="text-[11px] tracking-wide text-acid uppercase">{group.label}</dt>
                <dd className="leading-[1.7] text-muted-ink">{group.items}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div id="about">
          <div className="mb-4 flex items-center gap-4 font-mono text-xs tracking-[0.14em] text-cyan-300 uppercase">
            <span>execution_log</span>
            <span className="h-px flex-1 bg-line" />
          </div>

          <div>
            {roles.map((entry) => (
              <div
                key={`${entry.company}-${entry.period}`}
                className="grid gap-1 border-b border-line py-3 font-mono text-[13px] sm:grid-cols-[95px_1fr] sm:gap-4"
              >
                <time className="text-[11px] text-muted-ink">{entry.period}</time>
                <div>
                  <strong className="block font-sans text-[15px] font-medium text-foreground">
                    {entry.company} / {entry.role}
                  </strong>
                  <small className="text-xs text-muted-ink">{entry.detail}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
