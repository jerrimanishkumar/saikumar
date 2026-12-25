import { FadeIn, LineReveal } from '@/components/at/reveal'
import { certifications, education, experience } from '@/lib/content'

export function AtJourney() {
  return (
    <section
      id="journey"
      aria-labelledby="at-journey-heading"
      className="relative overflow-hidden border-t border-white/10 bg-void"
    >
      <div className="at-shell py-24 md:py-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2
            id="at-journey-heading"
            className="font-at text-[clamp(3rem,8.8vw,8.4rem)] font-black uppercase leading-[0.84] tracking-[-0.05em] text-white"
          >
            <LineReveal className="block">The</LineReveal>
            <LineReveal delay={0.08} className="block">
              <span className="bg-gradient-to-b from-white via-[#dcdcdc] to-[#6d6d6d] bg-clip-text text-transparent">
                Journey
              </span>
              <span className="text-lime">.</span>
            </LineReveal>
          </h2>
          <p className="max-w-[34ch] text-[15px] leading-relaxed text-ash md:pb-2">
            Four roles across manufacturing, IT services and property management — each adding a layer to how
            I hire.
          </p>
        </div>

        <ol className="mt-12 border-t border-white/10 md:mt-16">
          {experience.map((role) => (
            <li key={role.company} className="border-b border-white/10">
              <FadeIn className="grid gap-5 py-9 md:grid-cols-12 md:gap-8 md:py-11">
                <div className="md:col-span-3">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-lime">
                    {role.period}
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ash">
                    {role.location}
                  </p>
                  {role.current ? (
                    <span className="mt-3 inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-lime">
                      <span aria-hidden="true" className="size-1.5 animate-pulse rounded-full bg-lime" />
                      Current
                    </span>
                  ) : null}
                </div>
                <div className="md:col-span-9">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5">
                    <h3 className="font-at text-[clamp(1.65rem,3vw,2.6rem)] font-extrabold uppercase leading-[1.0] tracking-[-0.025em] text-white">
                      {role.title}
                    </h3>
                    <p className="text-[14px] font-medium text-white/55">{role.company}</p>
                  </div>
                  <ul className="mt-5 grid gap-x-8 gap-y-2.5 text-[14px] leading-[1.7] text-ash md:grid-cols-2">
                    {role.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="relative pl-4 before:absolute before:left-0 before:top-[0.62em] before:size-1 before:rounded-full before:bg-lime"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  {role.highlights?.length ? (
                    <ul aria-label="Selected outcomes" className="mt-5 flex flex-wrap gap-2">
                      {role.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="rounded-full border border-lime/30 bg-lime/10 px-3 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-lime"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-14">
          <FadeIn>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-lime">
              Education
            </h3>
            <ul className="mt-5 border-t border-white/10">
              {education.map((item) => (
                <li key={item.qualification} className="border-b border-white/10 py-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <h4 className="font-at text-[clamp(1.25rem,2vw,1.6rem)] font-bold uppercase leading-tight tracking-[-0.01em] text-white">
                      {item.qualification}
                    </h4>
                    <span className="shrink-0 font-mono text-[11px] text-lime">{item.year}</span>
                  </div>
                  <p className="mt-1.5 text-[13.5px] text-ash">
                    {item.institution} · {item.score}
                  </p>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.08}>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-lime">
              Certifications &amp; Languages
            </h3>
            <ul className="mt-5 border-t border-white/10">
              {certifications.map((certification) => (
                <li
                  key={certification}
                  className="flex items-center justify-between gap-4 border-b border-white/10 py-4 text-[15px] text-white/80"
                >
                  <span>{certification}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash">Certified</span>
                </li>
              ))}
              <li className="flex items-center justify-between gap-4 border-b border-white/10 py-4 text-[15px] text-white/80">
                <span>English · Telugu</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ash">Languages</span>
              </li>
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
