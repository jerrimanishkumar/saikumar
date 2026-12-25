'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE_OUT } from '@/components/reveal'
import { LineReveal } from '@/components/at/reveal'
import { cn } from '@/lib/utils'

const pillars = [
  {
    id: '01',
    tab: 'Source',
    kicker: '01 / Pipeline first',
    title: 'Pipeline first.',
    desc: 'Structured sourcing across LinkedIn Recruiter, Naukri, Apna, Fountain, referrals, Boolean and X-Ray search — with pipelines built ahead of the role.',
    rows: [
      ['LinkedIn Recruiter', 'Primary channel'],
      ['Boolean & X-Ray search', 'Precision sourcing'],
      ['Talent pipelines', 'Built ahead of the role'],
      ['Talent market mapping', 'Niche & critical roles'],
    ],
    consoleLabel: 'SAI / SOURCING CORE',
    metric: '500+',
    metricLabel: 'profiles sourced & screened / month',
    lines: [
      '> open pipeline: Sales · Support · Field Ops',
      '  channels: LinkedIn · Naukri · Apna · Fountain',
      '  boolean + x-ray: active',
      '[TALENT POOL]  ready for niche & volume hiring',
    ],
  },
  {
    id: '02',
    tab: 'Screen',
    kicker: '02 / Quality at the top',
    title: 'Quality at the top.',
    desc: "Resume screening, HR screening interviews and structured shortlisting that respect hiring managers' time — and the candidate's.",
    rows: [
      ['Resume screening', 'Requirement aligned'],
      ['HR screening interviews', 'Fit & motivation'],
      ['Candidate shortlisting', 'Structured criteria'],
      ['Interview coordination', '95% SLA'],
    ],
    consoleLabel: 'SAI / SCREENING CORE',
    metric: '95%',
    metricLabel: 'SLA adherence in recruitment delivery',
    lines: [
      '> review: resume → HR screen → shortlist',
      '  coordination: hiring managers synced',
      '  schedule: interview coordination',
      '[SHORTLIST]  quality over volume',
    ],
  },
  {
    id: '03',
    tab: 'Offer',
    kicker: '03 / Keep them close',
    title: 'Keep them close.',
    desc: 'Proactive candidate engagement, clear communication and offer rollouts that turn a yes into a joining date.',
    rows: [
      ['Candidate engagement', 'Proactive & honest'],
      ['Offer negotiation', 'Aligned expectations'],
      ['Offer rollouts', 'Clear & timely'],
      ['Offer acceptance rate', 'Tracked & improved'],
    ],
    consoleLabel: 'SAI / OFFER CORE',
    metric: '25%',
    metricLabel: 'fewer offer dropouts',
    lines: [
      '> engage: call → offer → joining',
      '  expectation: transparent & consistent',
      '  dropouts: ▼ 25%',
      '[OFFER]  accepted & joining',
    ],
  },
  {
    id: '04',
    tab: 'Onboard',
    kicker: '04 / From yes to day one',
    title: 'From yes to day one.',
    desc: 'Documentation, joining formalities and induction programs — a considered start that helps people settle in faster.',
    rows: [
      ['Documentation', 'Verified & complete'],
      ['Induction programs', 'Structured & warm'],
      ['Joining formalities', 'Day-one ready'],
      ['HR administration', 'Records & trackers'],
    ],
    consoleLabel: 'SAI / ONBOARDING CORE',
    metric: '200+',
    metricLabel: 'new hires supported through onboarding',
    lines: [
      '> onboarding: documentation → induction',
      '  orientation: team & role clarity',
      '  records: verified & maintained',
      '[JOINED]  welcome aboard',
    ],
  },
]

export function AtEngine() {
  const [activeIndex, setActiveIndex] = useState(0)
  const pillar = pillars[activeIndex]

  return (
    <section
      id="engine"
      aria-labelledby="at-engine-heading"
      className="relative overflow-hidden border-t border-white/10 bg-void"
    >
      <div className="at-shell py-24 md:py-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2
            id="at-engine-heading"
            className="font-at text-[clamp(2.8rem,7vw,6.6rem)] font-black uppercase leading-[0.86] tracking-[-0.045em] text-white"
          >
            <LineReveal className="block">
              <span className="bg-gradient-to-b from-white via-[#dcdcdc] to-[#6d6d6d] bg-clip-text text-transparent">
                The hiring
              </span>
            </LineReveal>
            <LineReveal delay={0.08} className="block">
              Engine<span className="text-lime">.</span>
            </LineReveal>
          </h2>
          <p className="max-w-[38ch] text-[15px] leading-relaxed text-ash md:pb-2">
            Four stages that power every search — from the first sourcing query to the first day on the job.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Hiring stages"
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-b border-white/10 md:grid-cols-4"
        >
          {pillars.map((item, index) => {
            const active = index === activeIndex
            return (
              <button
                key={item.id}
                id={`at-engine-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls="at-engine-panel"
                onClick={() => setActiveIndex(index)}
                className="group relative pb-4 text-left"
              >
                <span
                  className={cn(
                    'block font-mono text-[10px] tracking-[0.18em] transition-colors',
                    active ? 'text-lime' : 'text-white/35',
                  )}
                >
                  {item.id}.
                </span>
                <span
                  className={cn(
                    'mt-2 block font-at text-[15px] font-bold uppercase tracking-[0.02em] transition-colors duration-200',
                    active ? 'text-white' : 'text-white/55 group-hover:text-white',
                  )}
                >
                  {item.tab}
                </span>
                {active ? (
                  <motion.span
                    layoutId="at-engine-underline"
                    className="absolute inset-x-0 -bottom-px block h-[2px] bg-lime"
                  />
                ) : null}
              </button>
            )
          })}
        </div>

        <div id="at-engine-panel" role="tabpanel" aria-labelledby={`at-engine-tab-${activeIndex}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14"
            >
              <div className="lg:col-span-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-lime">{pillar.kicker}</p>
                <h3 className="mt-4 font-at text-[clamp(2rem,4vw,3.6rem)] font-black uppercase leading-[0.9] tracking-[-0.035em] text-white">
                  {pillar.title}
                </h3>
                <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.75] text-white/65">{pillar.desc}</p>
                <ul className="mt-8 border-t border-white/10">
                  {pillar.rows.map(([name, meta]) => (
                    <li key={name} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-4">
                      <span className="text-[14.5px] font-medium text-white/90">{name}</span>
                      <span className="text-right text-[12.5px] text-ash">{meta}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7">
                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(180deg,#101010_0%,#0b0b0b_100%)] shadow-[0_40px_90px_-50px_rgba(0,0,0,0.9)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-lime/10 blur-3xl"
                  />
                  <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.2em] text-ash">
                    <span className="flex items-center gap-2">
                      <span className="text-lime" aria-hidden="true">
                        &gt;_
                      </span>
                      {pillar.consoleLabel}
                    </span>
                    <span className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="size-1.5 rounded-full bg-white/20" />
                      <span className="size-1.5 rounded-full bg-white/20" />
                      <span className="size-1.5 rounded-full bg-lime" />
                    </span>
                  </div>

                  <div className="relative px-5 py-6 md:px-7 md:py-8">
                    <div className="flex flex-wrap items-end justify-between gap-4">
                      <div>
                        <p className="font-at text-[clamp(3rem,5.5vw,4.6rem)] font-black leading-none tracking-[-0.04em] text-white">
                          {pillar.metric}
                        </p>
                        <p className="mt-2 text-[12.5px] text-ash">{pillar.metricLabel}</p>
                      </div>
                      <span className="rounded-full border border-lime/30 bg-lime/10 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-lime">
                        Live pipeline
                      </span>
                    </div>

                    <div className="mt-7 h-px bg-white/10" />

                    <div className="mt-6 flex flex-col gap-2.5 font-mono text-[11.5px] leading-relaxed text-white/60 md:text-[12.5px]">
                      {pillar.lines.map((line, index) => (
                        <p key={line} className={index === pillar.lines.length - 1 ? 'text-lime' : undefined}>
                          {line}
                        </p>
                      ))}
                      <p className="flex items-center gap-2 text-white/35">
                        &gt;
                        <span aria-hidden="true" className="at-blink inline-block h-3.5 w-1.5 bg-lime" />
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
