import { ArrowUpRight } from 'lucide-react'
import { FadeIn } from '@/components/at/reveal'
import { site } from '@/lib/content'

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Impact', href: '#impact' },
  { label: 'Journey', href: '#journey' },
]

export function AtContact() {
  const year = new Date().getFullYear()

  const rows = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { label: 'Phone', value: site.phoneDisplay, href: site.phoneHref, mobileValue: true },
    { label: 'LinkedIn', value: site.linkedinDisplay, href: site.linkedinUrl, external: true },
    { label: 'Download CV', value: 'PDF · Résumé', href: site.resumeHref, download: true, mobileValue: true },
  ]

  return (
    <footer id="contact" aria-labelledby="at-contact-heading" className="relative overflow-hidden border-t border-white/10 bg-void">
      <div className="at-shell relative z-10 pt-24 md:pt-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <FadeIn className="lg:col-span-8">
            <p id="at-contact-heading" className="text-[13px] text-ash">
              Connect with me
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 block break-all font-at text-[clamp(1.5rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-white transition-colors duration-200 hover:text-lime"
            >
              {site.email}
            </a>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[13.5px] text-ash">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors duration-200 hover:text-lime">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.08} className="lg:col-span-4 lg:text-right">
            <p className="font-at text-[1.45rem] font-bold leading-tight text-white">
              Let&apos;s build better teams.
            </p>
            <p className="mt-2 text-[13.5px] leading-relaxed text-ash">
              Open to talent acquisition roles and thoughtful hiring conversations.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-at text-[13.5px] font-semibold text-black transition-colors duration-200 hover:bg-lime"
            >
              Get in touch
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </FadeIn>
        </div>

        <FadeIn delay={0.05} className="mt-14">
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {rows.map((row) => (
              <li key={row.label} className="border-b border-white/10">
                <a
                  href={row.href}
                  {...(row.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...(row.download ? { download: site.resumeFileName } : {})}
                  className="group flex items-center justify-between gap-4 py-5"
                >
                  <span className="font-at text-[15px] font-semibold uppercase tracking-[0.04em] text-white/85 transition-colors duration-200 group-hover:text-lime">
                    {row.label}
                  </span>
                  <span className="flex items-center gap-3 text-[12px] text-ash">
                    <span className={row.mobileValue ? 'inline' : 'hidden sm:inline'}>{row.value}</span>
                    {row.external ? <span className="sr-only">(opens in a new tab)</span> : null}
                    <ArrowUpRight
                      className="size-4 transition-colors duration-200 group-hover:text-lime"
                      aria-hidden="true"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>

      <div className="relative mt-16 md:mt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[120%] bg-[radial-gradient(55%_90%_at_50%_100%,rgba(200,255,46,0.5),rgba(200,255,46,0.12)_52%,transparent_78%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-[-12%] -bottom-[30%] h-[56%] rounded-[50%] bg-[radial-gradient(50%_100%_at_50%_100%,rgba(200,255,46,0.95),rgba(140,200,20,0.38)_42%,transparent_72%)]"
        />

        <div className="relative z-10 overflow-hidden">
          <p className="whitespace-nowrap text-center font-at text-[clamp(3.3rem,15.6vw,16rem)] font-black uppercase leading-[0.78] tracking-[-0.055em] text-[#f5f5f5]">
            Sai Kumar
          </p>
        </div>

        <div className="at-shell relative z-10 flex flex-col items-start justify-between gap-3 pb-24 pt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-ash sm:flex-row sm:items-center sm:pb-5">
          <p>© {year} M. Sai Kumar. All rights reserved.</p>
          <p className="md:mr-[150px]">
            Nellore, India ·{' '}
            <a
              href="/classic"
              className="text-white/70 underline-offset-4 transition-colors duration-200 hover:text-lime hover:underline"
            >
              Classic version ↗
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
