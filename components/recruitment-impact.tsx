import { Target } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { impactHighlights } from '@/lib/content'

export function RecruitmentImpact() {
  return (
    <section id="impact" aria-labelledby="impact-heading" className="bg-night">
      <div className="shell py-16 md:py-20">
        <SectionHeading
          id="impact-heading"
          align="center"
          icon={<Target />}
          title="Recruitment Impact"
          subtitle="Three hiring challenges, and how they were answered — using only what is on my résumé."
        />

        <div className="mt-9 grid gap-6 md:grid-cols-3">
          {impactHighlights.map((item, index) => (
            <Reveal key={item.number} delay={0.05 * index} className="h-full">
              <article className="ref-card flex h-full flex-col p-6 transition-colors duration-300 hover:border-sun/40 md:p-7">
                <div className="flex items-center gap-3">
                  <span className="text-[13px] font-bold text-sun/80">{item.number}</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-edge" />
                </div>
                <h3 className="mt-3 text-[19px] font-bold leading-snug text-white">{item.title}</h3>
                <p className="mt-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-fog">
                  {item.context}
                </p>

                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-sun">Result</p>
                <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-3">
                  {item.metrics.map((metric) => (
                    <li key={metric.label}>
                      <p className="text-[2.4rem] font-extrabold leading-none tracking-[-0.03em] text-sun">
                        {metric.value}
                      </p>
                      <p className="mt-1.5 max-w-[24ch] text-[12.5px] leading-relaxed text-fog">
                        {metric.label}
                      </p>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-1 flex-col gap-4 border-t border-edge pt-5">
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-sun">The focus</h4>
                    <p className="mt-1.5 text-[13.5px] leading-[1.65] text-mist">{item.focus}</p>
                  </div>
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.16em] text-sun">
                      The contribution
                    </h4>
                    <p className="mt-1.5 text-[13.5px] leading-[1.65] text-mist">{item.contribution}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-7 max-w-[82ch] text-center text-[13px] italic leading-relaxed text-fog">
          Figures are drawn directly from my résumé. Client names, budgets, and project-level specifics are
          intentionally left out — a fuller walkthrough of any case is available on request.
        </p>
      </div>
    </section>
  )
}
