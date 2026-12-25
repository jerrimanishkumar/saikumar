import { Award, Briefcase, Clock, GraduationCap, Target, UserPlus, Users } from 'lucide-react'
import { CountUp } from '@/components/count-up'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { stats } from '@/lib/content'

const statIcons = [Clock, Briefcase, Users, UserPlus, Target, GraduationCap]

export function Achievements() {
  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="bg-abyss">
      <div className="shell py-16 md:py-20">
        <SectionHeading
          id="achievements-heading"
          align="center"
          icon={<Award />}
          title="Achievements"
          subtitle="Milestones of growth and results from three years of full-cycle hiring."
        />

        <ul className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat, index) => {
            const Icon = statIcons[index] ?? Award
            return (
              <li key={stat.label} className="h-full">
                <Reveal delay={(index % 6) * 0.05} className="h-full">
                  <article className="ref-card flex h-full flex-col p-5 transition-colors duration-300 hover:border-sun/40">
                    <Icon className="size-5 text-sun" aria-hidden="true" />
                    <p className="mt-4 text-[2rem] font-extrabold leading-none tracking-[-0.03em] text-sun">
                      <span aria-hidden="true" className="inline-flex items-baseline">
                        <CountUp value={stat.value} />
                        <span className="text-[0.68em]">{stat.suffix}</span>
                      </span>
                    </p>
                    <h3 className="mt-3 text-[13px] font-bold leading-snug text-white">
                      <span className="sr-only">
                        {stat.value}
                        {stat.suffix}{' '}
                      </span>
                      {stat.label}
                    </h3>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-fog">{stat.context}</p>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
