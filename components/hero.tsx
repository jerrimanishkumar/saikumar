import Image from 'next/image'
import { BadgeCheck, BarChart3, Download, Mail } from 'lucide-react'
import { currentRole, heroBadges, site } from '@/lib/content'
import { LinkedInIcon } from '@/components/linkedin-icon'

const badgeIcons = [BadgeCheck, BarChart3]

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative overflow-hidden bg-canvas">
      <div className="shell grid items-center gap-10 pb-16 pt-28 md:pt-32 lg:min-h-[100svh] lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-24">
        <div className="flex justify-center lg:col-span-5">
          <div className="rise relative size-[250px] sm:size-[300px] xl:size-[330px]">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-full border-[7px] border-sun shadow-[0_0_0_10px_rgba(254,215,0,0.07),0_30px_60px_-25px_rgba(0,0,0,0.9)] sm:border-[8px]"
            />
            <div className="absolute inset-[7px] overflow-hidden rounded-full bg-[#1c1c1c] sm:inset-[8px]">
              <Image
                src="/images/sai-kumar-portrait-suit.webp"
                alt="M. Sai Kumar — Talent Acquisition Specialist"
                fill
                priority
                sizes="(min-width: 640px) 300px, 250px"
                className="object-cover object-[50%_22%]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(90%_90%_at_50%_40%,transparent_62%,rgba(0,0,0,0.35)_100%)]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="rise text-[16px] font-bold text-snow">Hi I&apos;m</p>

          <h1
            id="hero-heading"
            className="rise rise-d1 mt-1 text-[clamp(2.9rem,5.2vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.025em] text-sun"
          >
            M. Sai Kumar
          </h1>

          <p className="rise rise-d2 mt-2 max-w-[34ch] text-[17px] font-semibold leading-snug text-snow md:text-[20px]">
            Building stronger teams through thoughtful talent acquisition.
          </p>

          <ul className="rise rise-d3 mt-4 flex flex-wrap gap-2.5">
            {heroBadges.map((badge, index) => {
              const Icon = badgeIcons[index] ?? BadgeCheck
              return (
                <li
                  key={badge}
                  className="inline-flex items-center gap-2 rounded-full bg-sky px-4 py-2 text-[12.5px] font-semibold leading-none text-white shadow-[0_8px_20px_-8px_rgba(31,159,240,0.9)] md:text-[13.5px]"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {badge}
                </li>
              )
            })}
          </ul>

          <p className="rise rise-d4 mt-4 max-w-[62ch] text-[15px] leading-[1.75] text-mist md:text-[15.5px]">
            Talent Acquisition professional with 3+ years of experience in full-cycle recruitment,
            strategic sourcing, stakeholder management, recruitment operations, and employee onboarding.
            Connecting the right talent with the right opportunities.
          </p>

          <p className="rise rise-d4 mt-3 flex items-start gap-2.5 text-[13.5px] leading-relaxed text-fog">
            <span className="relative mt-[7px] flex size-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-sun/60 motion-safe:animate-ping" />
              <span className="relative inline-flex size-2 rounded-full bg-sun" />
            </span>
            <span>
              Currently: <span className="font-semibold text-snow">{currentRole.title}</span> at{' '}
              {currentRole.company}, {currentRole.location}
            </span>
          </p>

          <div className="rise rise-d5 mt-6 flex flex-wrap items-center gap-3">
            <a
              href={site.resumeHref}
              download={site.resumeFileName}
              className="group inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3.5 text-[15px] font-bold text-black shadow-[0_14px_30px_-14px_rgba(254,215,0,0.7)] transition-colors duration-200 hover:bg-[#ffe23b]"
            >
              <Download
                className="size-[18px] transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              Download CV
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label={`Email ${site.email}`}
              className="grid size-11 place-items-center rounded-full bg-[#2f2f2f] text-white transition-colors duration-200 hover:bg-[#3c3c3c] hover:text-sun"
            >
              <Mail className="size-[18px]" aria-hidden="true" />
            </a>
            <a
              href={site.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="grid size-11 place-items-center rounded-full bg-[#2f2f2f] text-white transition-colors duration-200 hover:bg-[#3c3c3c] hover:text-sun"
            >
              <LinkedInIcon className="size-[17px]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
