import { CountUp } from '@/components/count-up'
import { FadeIn, LineReveal } from '@/components/at/reveal'
import { impactHighlights, stats } from '@/lib/content'
import { cn } from '@/lib/utils'

const caseTags = [
  ['LinkedIn Recruiter', 'Naukri', 'Apna', 'Fountain', 'Referrals', 'HR screening'],
  ['IT & Non-IT', 'Full-cycle', 'Job descriptions', 'Hiring managers', 'Onboarding'],
  ['Candidate engagement', 'Offer rollouts', 'SLA', 'Interview coordination'],
]

export function AtImpact() {
  return (
    <section
      id="impact"
      aria-labelledby="at-impact-heading"
      className="relative overflow-hidden border-t border-white/10 bg-void"
    >
      <div className="at-shell py-24 md:py-32">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-white/10 pb-16 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat) => (
            <li key={stat.label}>
              <p className="font-at text-[clamp(2.6rem,4.6vw,4.4rem)] font-black leading-none tracking-[-0.04em] text-white">
                <span aria-hidden="true" className="inline-flex items-baseline">
                  <CountUp value={stat.value} />
                  <span className="text-lime">{stat.suffix}</span>
                </span>
              </p>
              <h3 className="mt-3 text-[11px] font-semibold uppercase leading-snug tracking-[0.16em] text-white/80">
                <span className="sr-only">
                  {stat.value}
                  {stat.suffix}{' '}
                </span>
                {stat.label}
              </h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-ash">{stat.context}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2
            id="at-impact-heading"
            className="font-at text-[clamp(3rem,8.6vw,8.2rem)] font-black uppercase leading-[0.84] tracking-[-0.05em] text-white"
          >
            <LineReveal className="block">Selected</LineReveal>
            <LineReveal delay={0.08} className="block">
              <span className="bg-gradient-to-b from-white via-[#dcdcdc] to-[#6d6d6d] bg-clip-text text-transparent">
                Impact
              </span>
              <span className="text-lime">.</span>
            </LineReveal>
          </h2>
          <p className="max-w-[34ch] text-[15px] leading-relaxed text-ash md:pb-2">
            Three hiring challenges from my résumé — the focus, the contribution, and the result.
          </p>
        </div>

        <div className="mt-12 md:mt-16">
          {impactHighlights.map((item, index) => {
            const reverse = index % 2 === 1

            return (
              <article
                key={item.number}
                className="grid items-center gap-8 border-t border-white/10 py-12 md:py-16 lg:grid-cols-12 lg:gap-14"
              >
                <FadeIn className={cn('lg:col-span-6', reverse && 'lg:order-2')}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[26px] border border-white/10 bg-[radial-gradient(60%_60%_at_50%_45%,rgba(200,255,46,0.13),transparent_70%),linear-gradient(160deg,#141414_0%,#090909_100%)] p-7 md:p-9">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 400 300"
                      className="pointer-events-none absolute left-1/2 top-1/2 h-[125%] w-[125%] -translate-x-1/2 -translate-y-1/2"
                      focusable="false"
                    >
                      {[70, 105, 140].map((radius) => (
                        <ellipse
                          key={radius}
                          cx="200"
                          cy="150"
                          rx={radius * 1.25}
                          ry={radius}
                          fill="none"
                          stroke="rgba(255,255,255,0.07)"
                        />
                      ))}
                      <ellipse
                        cx="200"
                        cy="150"
                        rx="150"
                        ry="120"
                        fill="none"
                        stroke="rgba(200,255,46,0.25)"
                        strokeDasharray="2 10"
                        strokeLinecap="round"
                      />
                    </svg>

                    <div className="relative flex h-full flex-col justify-between">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
                        <span>Case {item.number}</span>
                        <span className="flex items-center gap-2 text-lime">
                          <span aria-hidden="true" className="size-1.5 rounded-full bg-lime" />
                          Result
                        </span>
                      </div>

                      <div>
                        <p className="font-at text-[clamp(4.2rem,9vw,8.6rem)] font-black leading-[0.8] tracking-[-0.05em] text-white">
                          {item.metrics[0].value}
                        </p>
                        <p className="mt-4 max-w-[26ch] text-[12.5px] uppercase leading-relaxed tracking-[0.1em] text-white/55">
                          {item.metrics[0].label}
                        </p>
                        {item.metrics[1] ? (
                          <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 font-mono text-[11px] uppercase tracking-[0.08em] text-lime">
                            <span className="font-at text-[1.9rem] font-extrabold leading-none tracking-[-0.03em]">
                              {item.metrics[1].value}
                            </span>
                            {item.metrics[1].label}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <span
                      aria-hidden="true"
                      className="at-float absolute right-10 top-14 size-2 rounded-full bg-lime shadow-[0_0_16px_rgba(200,255,46,0.9)]"
                    />
                  </div>
                </FadeIn>

                <FadeIn delay={0.08} className={cn('lg:col-span-6', reverse && 'lg:order-1')}>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-lime">
                    {item.number}. <span className="text-white/45">Featured impact</span>
                  </p>
                  <h3 className="mt-4 font-at text-[clamp(2rem,4.2vw,4rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.035em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ash">
                    {item.context}
                  </p>
                  <div className="mt-6 flex flex-col gap-4 text-[15px] leading-[1.75] text-white/70">
                    <p>{item.focus}</p>
                    <p className="text-white/50">{item.contribution}</p>
                  </div>
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {caseTags[index].map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-[11.5px] text-white/65"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </FadeIn>
              </article>
            )
          })}
        </div>

        <p className="mt-10 max-w-[84ch] text-[12.5px] italic leading-relaxed text-ash">
          Figures are drawn directly from my résumé. Client names, budgets, and project-level specifics are
          intentionally left out — a fuller walkthrough of any case is available on request.
        </p>
      </div>
    </section>
  )
}
