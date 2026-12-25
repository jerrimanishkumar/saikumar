const items = [
  'LinkedIn Recruiter',
  'Naukri',
  'Workday',
  'Greenhouse',
  'Lever',
  'iCIMS',
  'Apna',
  'Fountain',
  'Beamery',
  'HireEZ',
  'Boolean Search',
  'X-Ray Search',
  'Advanced Excel',
  'Microsoft Teams',
]

export function AtMarquee() {
  return (
    <div
      aria-label="Recruitment tools and platforms"
      className="at-marquee border-y border-white/10 bg-void py-5 md:py-6"
    >
      <div className="at-marquee-track">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1 ? 'true' : undefined}
          >
            {items.map((item) => (
              <li key={item} className="flex shrink-0 items-center">
                <span className="whitespace-nowrap px-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/55 md:px-10 md:text-[12px]">
                  {item}
                </span>
                <span aria-hidden="true" className="size-1.5 rounded-full bg-lime/80" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
