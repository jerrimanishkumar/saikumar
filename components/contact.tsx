import type { ComponentType } from 'react'
import { Download, Mail, MapPin, Phone } from 'lucide-react'
import { LinkedInIcon } from '@/components/linkedin-icon'
import { Reveal } from '@/components/reveal'
import { site } from '@/lib/content'

const pillClass =
  'inline-flex items-center gap-3 rounded-full bg-[#2b2b2b] px-6 py-3.5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-[#383838] hover:text-sun'

type Detail = {
  label: string
  value: string
  href?: string
  external?: boolean
  icon: ComponentType<{ className?: string }>
}

const details: Detail[] = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: 'Phone', value: site.phoneDisplay, href: site.phoneHref, icon: Phone },
  { label: 'Location', value: site.location, icon: MapPin },
  {
    label: 'LinkedIn',
    value: site.linkedinDisplay,
    href: site.linkedinUrl,
    external: true,
    icon: LinkedInIcon,
  },
]

export function Contact() {
  return (
    <>
      <section id="contact" aria-labelledby="contact-heading" className="bg-canvas">
        <div className="shell py-16 md:py-20">
          <Reveal className="flex flex-col items-center text-center">
            <h2
              id="contact-heading"
              className="text-[clamp(1.7rem,3vw,2.25rem)] font-bold leading-tight text-sun"
            >
              Contact Me
            </h2>
            <p className="mt-1.5 text-[15.5px] font-semibold text-white">Get In Touch</p>
          </Reveal>

          <Reveal delay={0.06} className="mx-auto mt-8 w-full max-w-[860px]">
            <ul className="grid gap-4 sm:grid-cols-2">
              {details.map((item) => {
                const Icon = item.icon
                return (
                  <li
                    key={item.label}
                    className="ref-card flex items-start gap-4 p-5 transition-colors duration-200 hover:border-sun/40 md:p-6"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-11 shrink-0 place-items-center rounded-full border border-sun/30 bg-sun/10 text-sun"
                    >
                      <Icon className="size-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-fog">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          {...(item.external
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className="mt-1.5 block break-words text-[15px] font-semibold leading-snug text-white transition-colors duration-200 hover:text-sun sm:text-base"
                        >
                          {item.value}
                          {item.external ? (
                            <span className="sr-only"> (opens in a new tab)</span>
                          ) : null}
                        </a>
                      ) : (
                        <p className="mt-1.5 text-[15px] font-semibold leading-snug text-white sm:text-base">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="connect-heading" className="bg-abyss">
        <div className="shell py-16 md:py-20">
          <Reveal className="flex flex-col items-center text-center">
            <h2
              id="connect-heading"
              className="text-[clamp(1.6rem,2.8vw,2.1rem)] font-bold leading-tight text-sun"
            >
              Connect With Me
            </h2>
            <p className="mt-2 text-[15px] font-semibold text-white">
              Quick links to reach me or access my CV
            </p>
          </Reveal>

          <Reveal delay={0.06} className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a href={`mailto:${site.email}`} className={pillClass}>
              <Mail className="size-[18px]" aria-hidden="true" />
              Email Me
            </a>
            <a
              href={site.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={pillClass}
            >
              <LinkedInIcon className="size-[17px]" />
              LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={site.phoneHref} className={pillClass}>
              <Phone className="size-[18px]" aria-hidden="true" />
              Call
            </a>
            <a href={site.resumeHref} download={site.resumeFileName} className={pillClass}>
              <Download className="size-[18px]" aria-hidden="true" />
              Download CV
            </a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
