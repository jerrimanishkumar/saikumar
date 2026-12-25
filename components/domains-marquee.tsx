import { marqueeDomains } from '@/lib/content'

function MarqueeGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      className={`marquee-group flex shrink-0 items-center ${duplicate ? 'marquee-dup' : ''}`}
      aria-hidden={duplicate ? 'true' : undefined}
    >
      {marqueeDomains.map((domain) => (
        <li key={domain} className="flex shrink-0 items-center">
          <span className="whitespace-nowrap px-5 text-[13.5px] font-semibold leading-none text-snow/80 md:text-[14px]">
            {domain}
          </span>
          <span aria-hidden="true" className="size-1.5 rotate-45 bg-sun" />
        </li>
      ))}
    </ul>
  )
}

export function DomainsMarquee() {
  return (
    <section aria-label="Hiring domains" className="border-y border-edge/70 bg-[#1a1a1a]">
      <div className="shell flex flex-col items-center gap-3 py-4 md:flex-row md:gap-7 md:py-5">
        <p className="shrink-0 text-[12px] font-bold uppercase tracking-[0.18em] text-sun">Hiring across</p>
        <div className="marquee w-full md:flex-1">
          <div className="marquee-track">
            <MarqueeGroup />
            <MarqueeGroup duplicate />
          </div>
        </div>
      </div>
    </section>
  )
}
