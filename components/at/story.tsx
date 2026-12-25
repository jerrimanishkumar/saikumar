'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { ArrowDown } from 'lucide-react'

type Step = {
  word: string
  label: string
  caption: string
}

const steps: Step[] = [
  {
    word: 'Source',
    label: '01 / Find the right people',
    caption:
      'LinkedIn Recruiter, Naukri, Apna, Fountain, referrals, Boolean and X-Ray search — shaped into a steady pipeline before the role opens.',
  },
  {
    word: 'Screen',
    label: '02 / Look beyond the resume',
    caption:
      'Resume screening, HR interviews and honest conversations that keep the shortlist qualified and the process honest.',
  },
  {
    word: 'Offer',
    label: '03 / Keep candidates close',
    caption:
      'Proactive engagement and clean offer rollouts — 25% fewer dropouts, with 95% SLA adherence across delivery.',
  },
  {
    word: 'Onboard',
    label: '04 / Make the first day count',
    caption:
      'Documentation, joining formalities and induction programs — 200+ new hires supported through onboarding.',
  },
]

function StoryStep({
  step,
  index,
  total,
  progress,
}: {
  step: Step
  index: number
  total: number
  progress: MotionValue<number>
}) {
  const start = index / total
  const end = (index + 1) / total
  const opacity = useTransform(progress, [start, start + 0.04, end - 0.06, end], [0, 1, 1, 0])
  const y = useTransform(progress, [start, end], [26, -26])
  const scale = useTransform(progress, [start, start + 0.06, end - 0.06, end], [0.94, 1, 1, 0.97])
  const metaOpacity = useTransform(progress, [start + 0.015, start + 0.06, end - 0.06, end - 0.02], [0, 1, 1, 0])

  return (
    <motion.div
      style={{ opacity }}
      className="pointer-events-none absolute inset-x-0 flex flex-col items-center px-5 text-center"
    >
      <motion.p
        style={{ opacity: metaOpacity }}
        className="font-mono text-[10px] font-semibold uppercase tracking-[0.26em] text-lime md:text-[11px]"
      >
        {step.label}
      </motion.p>
      <motion.h3
        style={{ y, scale }}
        className="mt-5 pb-1 font-at text-[clamp(3.7rem,13.5vw,12rem)] font-black uppercase leading-[0.84] tracking-[-0.05em]"
      >
        <span className="bg-gradient-to-b from-white via-white to-[#8b8b8b] bg-clip-text text-transparent">
          {step.word}
        </span>
        <span className="text-lime">.</span>
      </motion.h3>
      <motion.p
        style={{ opacity: metaOpacity }}
        className="mt-5 max-w-[46ch] text-[13.5px] leading-relaxed text-ash md:text-[15px]"
      >
        {step.caption}
      </motion.p>
    </motion.div>
  )
}

function MiniCard({
  label,
  value,
  caption,
  children,
}: {
  label: string
  value: React.ReactNode
  caption: string
  children?: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#101010]/90 p-4 shadow-[0_34px_70px_-30px_rgba(0,0,0,0.95)] backdrop-blur-sm">
      <div className="flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.18em] text-ash">
        <span className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />
          {label}
        </span>
        <span className="text-white/30">live</span>
      </div>
      <p className="mt-3 font-at text-[2rem] font-extrabold leading-none tracking-[-0.03em] text-white">
        {value}
      </p>
      <p className="mt-1.5 text-[10.5px] leading-snug text-ash">{caption}</p>
      {children}
    </div>
  )
}

const bars = [36, 58, 44, 72, 60, 88, 66]

export function AtStory() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const cardY1 = useTransform(scrollYProgress, [0, 1], [46, -70])
  const cardY2 = useTransform(scrollYProgress, [0, 1], [-14, 56])
  const cardRot1 = useTransform(scrollYProgress, [0, 1], [-7, -2])
  const cardRot2 = useTransform(scrollYProgress, [0, 1], [6, 2])
  const glowScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1.08, 0.95])

  return (
    <section ref={ref} aria-label="How I hire — scroll story" className="relative h-[360vh] bg-void md:h-[400vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        <motion.div
          style={{ scale: glowScale }}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_50%_at_50%_52%,rgba(200,255,46,0.12),transparent_70%)]"
        />
        <div aria-hidden="true" className="at-grid-fade pointer-events-none absolute inset-0 opacity-40" />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <svg viewBox="0 0 1000 1000" className="h-[128vmin] w-[128vmin] max-w-none" focusable="false">
            <circle cx="500" cy="500" r="240" fill="none" stroke="rgba(255,255,255,0.07)" />
            <circle
              cx="500"
              cy="500"
              r="360"
              fill="none"
              stroke="rgba(200,255,46,0.2)"
              strokeDasharray="3 14"
              strokeLinecap="round"
            />
            <circle cx="500" cy="500" r="470" fill="none" stroke="rgba(255,255,255,0.05)" />
            <circle cx="500" cy="140" r="5" fill="#c8ff2e" />
          </svg>
        </div>

        <div className="at-shell relative flex items-center justify-between gap-4 pt-24 font-mono text-[10px] uppercase tracking-[0.22em]">
          <span className="text-lime">People first into hires</span>
          <span className="hidden text-ash sm:inline">Sourced · Screened · Offered · Onboarded</span>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
          <motion.div
            style={{ y: cardY1, rotate: cardRot1 }}
            className="absolute left-[4%] top-[24%] w-[212px] xl:left-[8%] xl:w-[238px]"
          >
            <MiniCard label="Sourcing engine" value={<>500<span className="text-lime">+</span></>} caption="profiles sourced & screened monthly">
              <div className="mt-3.5 flex h-10 items-end gap-1.5">
                {bars.map((height, index) => (
                  <span
                    key={index}
                    style={{ height: `${height}%` }}
                    className={index === 5 ? 'w-full rounded-[2px] bg-lime' : 'w-full rounded-[2px] bg-white/12'}
                  />
                ))}
              </div>
            </MiniCard>
          </motion.div>

          <motion.div
            style={{ y: cardY2, rotate: cardRot2 }}
            className="absolute right-[5%] top-[23%] w-[204px] xl:right-[9%] xl:w-[228px]"
          >
            <MiniCard label="Offer dropouts" value={<>−25<span className="text-lime">%</span></>} caption="through proactive candidate engagement">
              <div className="mt-3.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full w-[75%] rounded-full bg-lime" />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">
                <span>Before</span>
                <span className="text-lime">After</span>
              </div>
            </MiniCard>
          </motion.div>

          <motion.div
            style={{ y: cardY2, rotate: cardRot1 }}
            className="absolute bottom-[15%] left-[8%] w-[208px] xl:left-[12%]"
          >
            <MiniCard label="SLA adherence" value={<>95<span className="text-lime">%</span></>} caption="recruitment delivery & interview coordination">
              <div className="mt-3.5 flex gap-1">
                {Array.from({ length: 20 }).map((_, index) => (
                  <span
                    key={index}
                    className={index < 19 ? 'h-4 flex-1 rounded-[1px] bg-lime' : 'h-4 flex-1 rounded-[1px] bg-white/12'}
                  />
                ))}
              </div>
            </MiniCard>
          </motion.div>

          <motion.div
            style={{ y: cardY1, rotate: cardRot2 }}
            className="absolute bottom-[13%] right-[6%] w-[212px] xl:right-[10%]"
          >
            <MiniCard label="Roles closed" value={<>150<span className="text-lime">+</span></>} caption="positions closed within one year">
              <div className="mt-3.5 grid grid-cols-8 gap-1.5">
                {Array.from({ length: 16 }).map((_, index) => (
                  <span
                    key={index}
                    className={index % 3 === 0 ? 'h-2 rounded-[1px] bg-lime' : 'h-2 rounded-[1px] bg-white/12'}
                  />
                ))}
              </div>
            </MiniCard>
          </motion.div>

          <div className="at-sphere at-float absolute right-[25%] top-[22%] size-10" />
          <div className="at-sphere at-float-slow absolute bottom-[23%] left-[26%] size-7" />
          <span className="absolute left-[29%] top-[64%] size-2 rounded-full bg-lime shadow-[0_0_14px_rgba(200,255,46,0.9)]" />
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          {steps.map((step, index) => (
            <StoryStep
              key={step.word}
              step={step}
              index={index}
              total={steps.length}
              progress={scrollYProgress}
            />
          ))}
        </div>

        <div className="at-shell relative flex items-center justify-between gap-4 pb-6 font-mono text-[10px] uppercase tracking-[0.22em] text-ash">
          <span className="inline-flex items-center gap-2">
            <ArrowDown className="size-3.5 text-lime" aria-hidden="true" />
            Scroll to see it unfold
          </span>
          <span className="hidden sm:inline">01 — 04</span>
        </div>

        <motion.div
          style={{ scaleX: scrollYProgress }}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-lime"
        />
      </div>
    </section>
  )
}
