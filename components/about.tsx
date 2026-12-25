import { BarChart3, Briefcase, Ear, Filter, GraduationCap, MessagesSquare, Target, UserRound } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { aboutLeft, aboutRight } from '@/lib/content'

const leftIcons = [UserRound, Briefcase, GraduationCap, Target]
const rightIcons = [Ear, Filter, MessagesSquare, BarChart3]

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-night">
      <div className="shell py-16 md:py-20">
        <SectionHeading
          id="about-heading"
          icon={<UserRound />}
          title="About Me"
          subtitle="People-first hiring, built on listening and structure."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Reveal>
            <article className="ref-card h-full p-6 md:p-7">
              <ul className="flex flex-col gap-4">
                {aboutLeft.map((text, index) => {
                  const Icon = leftIcons[index] ?? UserRound
                  return (
                    <li key={text} className="flex items-start gap-3.5 text-[15px] leading-[1.65] text-snow/90">
                      <Icon className="mt-0.5 size-[18px] shrink-0 text-sun" aria-hidden="true" />
                      <span>{text}</span>
                    </li>
                  )
                })}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="ref-card h-full p-6 md:p-7">
              <ul className="flex flex-col gap-4">
                {aboutRight.map((text, index) => {
                  const Icon = rightIcons[index] ?? Filter
                  return (
                    <li key={text} className="flex items-start gap-3.5 text-[15px] leading-[1.65] text-snow/90">
                      <Icon className="mt-0.5 size-[18px] shrink-0 text-sun" aria-hidden="true" />
                      <span>{text}</span>
                    </li>
                  )
                })}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
