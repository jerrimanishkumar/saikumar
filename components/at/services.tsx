'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDownRight } from 'lucide-react'
import { EASE_OUT } from '@/components/reveal'
import { LineReveal } from '@/components/at/reveal'
import { expertise } from '@/lib/content'
import { cn } from '@/lib/utils'

const services = [
  {
    index: '01',
    title: 'Full-Cycle Recruitment',
    desc: 'End-to-end hiring from intake to joining — shaping the role, sourcing, screening, interviews, offers and onboarding, across IT and Non-IT functions.',
    skills: [...expertise[0].skills, ...expertise[4].skills.slice(0, 6)],
  },
  {
    index: '02',
    title: 'Strategic Sourcing',
    desc: 'Multi-channel sourcing built around the role: active and passive candidates, referrals, Boolean and X-Ray search, and talent market mapping.',
    skills: expertise[1].skills,
  },
  {
    index: '03',
    title: 'Recruitment Operations',
    desc: 'Requisitions, job postings, screening and interview coordination — a process that keeps moving and stays clean for everyone involved.',
    skills: expertise[2].skills,
  },
  {
    index: '04',
    title: 'Stakeholder Management',
    desc: 'Close partnership with hiring managers and a candidate experience that holds up from the first call through offer and joining.',
    skills: expertise[3].skills,
  },
  {
    index: '05',
    title: 'Onboarding & HR Operations',
    desc: 'Induction, documentation and joining formalities that make the first week feel considered — plus HR administration that keeps records right.',
    skills: expertise[5].skills,
  },
  {
    index: '06',
    title: 'Analytics & Reporting',
    desc: 'MIS reports, recruitment dashboards and hiring-funnel analysis that turn hiring activity into decisions leaders can act on.',
    skills: expertise[6].skills,
  },
]

export function AtServices() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section id="expertise" aria-labelledby="at-services-heading" className="relative overflow-hidden bg-void">
      <div className="at-shell pb-20 pt-24 md:pb-28 md:pt-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="order-2 font-mono text-[10px] uppercase tracking-[0.24em] text-ash md:order-1 md:pb-2">
            The toolkit / what I bring
          </p>
          <h2
            id="at-services-heading"
            className="order-1 font-at text-[clamp(2.9rem,7.4vw,7rem)] font-black uppercase leading-[0.86] tracking-[-0.045em] text-white md:order-2 md:text-right"
          >
            <LineReveal className="block">What I</LineReveal>
            <LineReveal delay={0.08} className="block">
              <span className="bg-gradient-to-b from-white via-[#dcdcdc] to-[#6d6d6d] bg-clip-text text-transparent">
                Can Do
              </span>
            </LineReveal>
          </h2>
        </div>

        <ul className="mt-12 border-t border-white/10">
          {services.map((service, index) => {
            const open = openIndex === index
            return (
              <li key={service.index} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : index)}
                  aria-expanded={open}
                  aria-controls={`at-service-panel-${index}`}
                  className="group flex w-full items-center gap-5 py-6 text-left md:gap-10 md:py-7"
                >
                  <span className="w-7 shrink-0 font-mono text-[11px] tracking-[0.12em] text-ash transition-colors group-hover:text-lime">
                    {service.index}
                  </span>
                  <span
                    className={cn(
                      'flex-1 font-at text-[clamp(1.25rem,2.6vw,2.35rem)] font-bold uppercase leading-none tracking-[-0.015em] transition-colors duration-200',
                      open ? 'text-lime' : 'text-white group-hover:text-lime',
                    )}
                  >
                    {service.title}
                  </span>
                  <ArrowDownRight
                    className={cn(
                      'size-5 shrink-0 text-lime transition-transform duration-300 md:size-6',
                      open ? 'rotate-180' : 'group-hover:translate-x-1 group-hover:translate-y-1',
                    )}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`at-service-panel-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 md:grid-cols-12 md:pl-[4.25rem]">
                        <p className="text-[15px] leading-[1.7] text-white/65 md:col-span-5">{service.desc}</p>
                        <ul className="flex flex-wrap gap-2 md:col-span-7">
                          {service.skills.map((skill) => (
                            <li
                              key={skill}
                              className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 text-[11.5px] leading-none text-white/70"
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
