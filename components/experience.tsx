'use client'

import { motion } from 'motion/react'
import { ArrowUpRight, Briefcase, CalendarCheck } from 'lucide-react'
import { EASE_OUT } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { experience } from '@/lib/content'

const companyMarks = ['G', 'ACT', 'M', 'D']

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className="bg-canvas">
      <div className="shell py-16 md:py-20">
        <SectionHeading
          id="experience-heading"
          align="center"
          icon={<Briefcase />}
          title="Work Experience"
          subtitle="Four roles, one focus — hiring the right people, the right way."
        />

        <div className="mt-9 grid gap-6 md:grid-cols-2">
          {experience.map((role, index) => (
            <motion.article
              key={role.company}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.05 * (index % 2) }}
              className="ref-card flex h-full flex-col p-6 transition-colors duration-300 hover:border-sun/40 md:p-7"
            >
              <div className="flex flex-col items-center text-center">
                <div className="grid size-[68px] place-items-center rounded-full border-[3px] border-sun bg-[#141414] text-[15px] font-extrabold tracking-tight text-white shadow-[0_0_0_6px_rgba(254,215,0,0.08)]">
                  {companyMarks[index]}
                </div>
                <h3 className="mt-4 text-[19px] font-bold leading-snug text-white md:text-[20px]">
                  {role.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] font-semibold text-sun">{role.company}</p>
                <p className="mt-1.5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[12.5px] text-fog">
                  <CalendarCheck className="size-4 text-sun" aria-hidden="true" />
                  {role.period} · {role.location}
                  {role.current ? (
                    <span className="inline-flex items-center rounded-full bg-sun/10 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-[0.08em] text-sun">
                      Current
                    </span>
                  ) : null}
                </p>
              </div>

              <ul className="mt-5 flex flex-1 flex-col gap-2.5 border-t border-edge pt-5 text-left text-[13.8px] leading-[1.65] text-mist">
                {role.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="relative pl-4 before:absolute before:left-0 before:top-[0.58em] before:size-1.5 before:rounded-full before:bg-sun"
                  >
                    {bullet}
                  </li>
                ))}
              </ul>

              {role.highlights?.length ? (
                <ul aria-label="Selected outcomes" className="mt-4 flex flex-wrap justify-center gap-2">
                  {role.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="inline-flex items-center gap-1.5 rounded-full border border-sun/25 bg-sun/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] text-sun"
                    >
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              ) : null}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
