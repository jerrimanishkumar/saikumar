import { Award, BadgeCheck, Building2, GraduationCap, Languages } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { certifications, education } from '@/lib/content'

export function Education() {
  return (
    <section id="education" aria-labelledby="education-heading" className="bg-night">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-8">
          <div>
            <SectionHeading
              id="education-heading"
              icon={<GraduationCap />}
              title="Education"
              subtitle="A management foundation built for people-first work."
            />
            <Reveal className="mt-7">
              <div className="ref-card p-4">
                <ul className="flex flex-col gap-4">
                  {education.map((item) => (
                    <li key={item.qualification} className="ref-inner p-5">
                      <p className="text-[13px] font-bold text-sun">
                        {item.year} · {item.score}
                      </p>
                      <h3 className="mt-2 flex items-start gap-2 text-[16.5px] font-bold leading-snug text-white md:text-[17.5px]">
                        <GraduationCap className="mt-0.5 size-[18px] shrink-0 text-sun" aria-hidden="true" />
                        {item.qualification}
                      </h3>
                      <p className="mt-1.5 flex items-center gap-2 text-[13.5px] text-fog">
                        <Building2 className="size-4 shrink-0" aria-hidden="true" />
                        {item.institution}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div>
            <SectionHeading
              icon={<Award />}
              title="Certifications & Languages"
              subtitle="Credentials that keep the practice current."
            />
            <Reveal delay={0.08} className="mt-7">
              <div className="ref-card p-4">
                <ul className="flex flex-col gap-4">
                  {certifications.map((certification) => (
                    <li key={certification} className="ref-inner flex items-start gap-3 p-5">
                      <BadgeCheck className="mt-0.5 size-[18px] shrink-0 text-sun" aria-hidden="true" />
                      <div>
                        <h3 className="text-[16px] font-bold leading-snug text-white">{certification}</h3>
                        <p className="mt-1 text-[13px] text-fog">Certification</p>
                      </div>
                    </li>
                  ))}
                  <li className="ref-inner flex items-start gap-3 p-5">
                    <Languages className="mt-0.5 size-[18px] shrink-0 text-sun" aria-hidden="true" />
                    <div>
                      <h3 className="text-[16px] font-bold leading-snug text-white">Languages</h3>
                      <p className="mt-1 text-[13.5px] text-fog">English · Telugu</p>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
