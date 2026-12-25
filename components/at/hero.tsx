'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { EASE_OUT } from '@/components/reveal'

function HeroEmblem() {
  return (
    <div className="relative size-[210px] overflow-hidden rounded-full border-[3px] border-white/15 bg-[#141414] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.95),0_0_0_1px_rgba(200,255,46,0.25),0_0_90px_-28px_rgba(200,255,46,0.45)] sm:size-[250px] lg:size-[clamp(14.5rem,25vw,23rem)]">
      <Image
        src="/images/sai-kumar-portrait-suit.webp"
        alt="M. Sai Kumar — Talent Acquisition Specialist"
        fill
        priority
        sizes="(min-width: 1024px) 368px, (min-width: 640px) 250px, 210px"
        className="object-cover object-[50%_22%]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(88%_88%_at_50%_42%,transparent_58%,rgba(0,0,0,0.38)_100%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-full border border-white/15"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black/50 px-3 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.2em] text-white/85 backdrop-blur-sm sm:bottom-7 sm:text-[9px]"
      >
        M. Sai Kumar
      </span>
      <span
        aria-hidden="true"
        className="absolute right-6 top-6 size-2.5 rounded-full border border-void/40 bg-lime shadow-[0_0_16px_rgba(200,255,46,0.95)] sm:right-8 sm:top-8"
      />
    </div>
  )
}

export function AtHero() {
  const reduceMotion = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 18 })
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 18 })
  const emblemX = useTransform(smoothX, [-1, 1], [-14, 14])
  const emblemY = useTransform(smoothY, [-1, 1], [-10, 10])
  const ringsX = useTransform(smoothX, [-1, 1], [8, -8])
  const ringsY = useTransform(smoothY, [-1, 1], [6, -6])

  const onPointerMove = (event: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2)
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2)
  }

  return (
    <section
      id="home"
      ref={heroRef}
      onMouseMove={onPointerMove}
      aria-labelledby="at-hero-heading"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-void pt-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(46%_46%_at_50%_52%,rgba(200,255,46,0.09),transparent_70%)]"
      />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.svg
          style={{ x: ringsX, y: ringsY }}
          viewBox="0 0 1200 1200"
          className="h-[150vmin] w-[150vmin] max-w-none"
          aria-hidden="true"
          focusable="false"
        >
          {[190, 280, 370, 460, 550].map((radius) => (
            <circle key={radius} cx="600" cy="600" r={radius} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
          ))}
          <circle cx="600" cy="600" r="460" fill="none" stroke="rgba(200,255,46,0.12)" strokeWidth="1" />
          <g className="at-spin-slow">
            <circle
              cx="600"
              cy="600"
              r="280"
              fill="none"
              stroke="rgba(200,255,46,0.45)"
              strokeWidth="1.2"
              strokeDasharray="2 12"
              strokeLinecap="round"
            />
            <circle cx="600" cy="320" r="4" fill="#c8ff2e" />
          </g>
        </motion.svg>
      </div>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[16%] top-[24%] hidden size-2.5 rounded-full bg-lime shadow-[0_0_18px_rgba(200,255,46,0.9)] md:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[30%] right-[14%] hidden size-1.5 rounded-full bg-lime shadow-[0_0_12px_rgba(200,255,46,0.9)] md:block"
      />

      <div className="at-shell relative flex flex-1 flex-col justify-center pb-4 pt-6">
        <div className="relative flex flex-col items-center justify-center lg:block">
          <motion.div
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.2 }}
            className="mb-8 lg:hidden"
          >
            <HeroEmblem />
          </motion.div>

          <div className="w-full overflow-hidden pb-1">
            <motion.div
              initial={{ y: '108%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.05 }}
              className="w-full text-center"
            >
              <h1
                id="at-hero-heading"
                className="select-none whitespace-nowrap font-at text-[clamp(3.3rem,15.2vw,14.5rem)] font-black uppercase leading-[0.84] tracking-[-0.055em]"
              >
                <span className="sr-only">M. Sai Kumar — Talent Acquisition Specialist. </span>
                <span
                  aria-hidden="true"
                  className="bg-gradient-to-b from-[#f5f5f5] via-[#e3e3e3] to-[#575757] bg-clip-text text-transparent"
                >
                  Portfolio
                </span>
              </h1>
            </motion.div>
          </div>

          <div className="pointer-events-none absolute inset-0 z-10 hidden items-center justify-center lg:flex">
            <motion.div
              style={{ x: emblemX, y: emblemY }}
              initial={{ opacity: 0, scale: 0.86 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: EASE_OUT, delay: 0.28 }}
            >
              <HeroEmblem />
            </motion.div>
          </div>
        </div>

        <div className="relative mt-8 flex flex-col gap-7 pb-2 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.62 }}
          >
            <p className="font-at text-[clamp(1.5rem,2.6vw,2.1rem)] font-semibold leading-tight text-white">
              Talent Acquisition <span className="font-at-serif font-normal italic text-white/75">Specialist</span>
            </p>
            <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.24em] text-ash">
              &amp; Full-cycle recruiter · Recruitment operations
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.72 }}
            className="flex items-center gap-3"
          >
            <a
              href="#about"
              aria-label="Scroll to the About section"
              className="grid size-11 place-items-center rounded-full border border-white/15 text-white transition-colors duration-200 hover:border-lime hover:text-lime"
            >
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 font-at text-[13px] font-semibold text-white transition-colors duration-200 hover:border-lime hover:text-lime"
            >
              Contact
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="at-shell relative flex items-center justify-between gap-4 pb-16 pt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-ash sm:pb-6 sm:pt-8"
      >
        <span>
          <span className="sm:hidden">M. Sai Kumar / Talent Acquisition</span>
          <span className="hidden sm:inline">M. Sai Kumar / Talent Acquisition Specialist</span>
        </span>
        <span className="hidden pr-36 text-white/35 lg:inline">Portfolio — 2026</span>
      </motion.div>
    </section>
  )
}
