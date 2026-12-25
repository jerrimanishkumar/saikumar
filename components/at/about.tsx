import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { FadeIn, LineReveal } from '@/components/at/reveal'

const facts = ['3+ years', 'MBA · HRM', 'English · Telugu']

export function AtAbout() {
  return (
    <section id="about" aria-labelledby="at-about-heading" className="relative overflow-hidden bg-void">
      <div className="at-shell pb-20 pt-24 md:pb-28 md:pt-32">
        <div className="flex items-end justify-between gap-6">
          <h2
            id="at-about-heading"
            className="font-at text-[clamp(3.8rem,11vw,10rem)] font-black uppercase leading-[0.82] tracking-[-0.05em] text-white"
          >
            <LineReveal>
              Intro<span className="text-lime">.</span>
            </LineReveal>
          </h2>
          <div className="hidden pb-3 text-right font-mono text-[10px] uppercase leading-relaxed tracking-[0.22em] text-ash md:block">
            <p>People-first hiring</p>
            <p className="text-white/40">Nellore · India</p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.24em] sm:flex-row sm:items-center sm:justify-between">
          <p className="text-lime">People first, hires second</p>
          <p className="text-ash">M. Sai Kumar — Talent Acquisition Specialist</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <FadeIn className="lg:col-span-5">
            <div className="mx-auto max-w-[430px]">
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(closest-side,rgba(200,255,46,0.16),transparent)]"
                />
                <figure className="relative aspect-[4/5] overflow-hidden rounded-[28px] border border-white/10 bg-[#111] shadow-[0_40px_90px_-45px_rgba(0,0,0,0.95)]">
                  <Image
                    src="/images/sai-kumar-portrait-suit.webp"
                    alt="M. Sai Kumar, Talent Acquisition Specialist"
                    fill
                    sizes="(min-width: 1024px) 430px, 90vw"
                    className="object-cover object-[50%_20%]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-black/60"
                  />
                  <div aria-hidden="true" className="at-grid-fade absolute inset-0 opacity-20" />
                  <span
                    aria-hidden="true"
                    className="at-float absolute right-7 top-7 size-2.5 rounded-full bg-lime shadow-[0_0_16px_rgba(200,255,46,0.9)]"
                  />

                  <figcaption className="relative z-10 flex h-full flex-col justify-between p-6 md:p-7">
                    <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.24em] text-white/90">
                      <span>Profile / 2026</span>
                      <span className="text-white/75">Currently hiring</span>
                    </div>

                    <div>
                      <p className="font-at text-[clamp(2rem,4vw,2.5rem)] font-extrabold uppercase leading-none tracking-[-0.035em] text-white">
                        M. Sai Kumar<span className="text-lime">.</span>
                      </p>
                      <p className="mt-2.5 font-at-serif text-[1.2rem] italic leading-none text-white/80">
                        Talent Acquisition Specialist
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {facts.map((fact) => (
                          <li
                            key={fact}
                            className="rounded-full border border-white/15 bg-black/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/80 backdrop-blur-sm"
                          >
                            {fact}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </figcaption>
                </figure>
              </div>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.24em] text-ash">
                M. Sai Kumar / Talent Acquisition Specialist
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-7">
            <div className="relative flex h-full flex-col rounded-[26px] border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm md:p-10">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-lime/70 via-white/10 to-transparent"
              />

              <div className="flex flex-col gap-5 text-[16px] leading-[1.75] text-white/65 md:text-[17px]">
                <p>
                  <strong className="font-semibold text-white">Hey, I&apos;m Sai Kumar.</strong> A Talent
                  Acquisition professional with 3+ years of experience who enjoys turning a hiring brief into a
                  strong, settled team.
                </p>
                <p>
                  I work across the full hiring cycle — from{' '}
                  <strong className="font-semibold text-white">sourcing and screening</strong> to{' '}
                  <strong className="font-semibold text-white">offers and onboarding</strong> — for IT and
                  Non-IT roles across manufacturing, property management, sales, customer support, technical
                  support, field operations and corporate functions.
                </p>
                <p>
                  <strong className="font-semibold text-white">Education:</strong> MBA in Human Resource
                  Management at Rao&apos;s Institutions of Management Studies.{' '}
                  <strong className="font-semibold text-white">Certifications:</strong> LinkedIn Recruiting, HR
                  Analytics and Advanced Excel for HR Professionals.{' '}
                  <strong className="font-semibold text-white">Languages:</strong> English and Telugu.
                </p>
                <p>
                  Curious about the results? Explore the impact below — or reach out for a fuller walkthrough
                  of any case.
                </p>
              </div>

              <a
                href="#impact"
                className="mt-8 inline-flex items-center gap-2 self-start font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-lime transition-colors duration-200 hover:text-white"
              >
                See the impact
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
