import {
  BarChart3,
  Briefcase,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  Database,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Layers,
  MessagesSquare,
  Monitor,
  Network,
  ScanSearch,
  Search,
  Settings2,
  Table2,
  UserPlus,
  UserRound,
  Users,
  UsersRound,
} from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'
import { coreSkills, expertise, softwareTools } from '@/lib/content'

const coreIcons = [
  Users,
  UserPlus,
  ScanSearch,
  Search,
  UserRound,
  Layers,
  CalendarCheck,
  MessagesSquare,
  Handshake,
  HeartHandshake,
  UsersRound,
  GraduationCap,
  BarChart3,
  ClipboardCheck,
]

const toolIcons = [
  Search,
  Globe,
  Users,
  UserPlus,
  Briefcase,
  Building2,
  Layers,
  Database,
  Network,
  ScanSearch,
  FileSpreadsheet,
  Table2,
  Monitor,
  Globe,
  MessagesSquare,
]

function AreaCard({ category, delay }: { category: (typeof expertise)[number]; delay: number }) {
  return (
    <Reveal delay={delay}>
      <article className="ref-card h-full p-5 md:p-6">
        <h4 className="text-[15.5px] font-bold leading-snug text-sun">{category.title}</h4>
        <ul className="mt-2.5 flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[13.5px] leading-[1.7] text-mist">
          {category.skills.map((skill, index) => (
            <li key={skill} className="inline-flex items-baseline gap-2 whitespace-nowrap">
              {skill}
              {index < category.skills.length - 1 ? (
                <span aria-hidden="true" className="text-sun/60">
                  ·
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </article>
    </Reveal>
  )
}

export function Expertise() {
  const leftAreas = expertise.slice(0, 4)
  const rightAreas = expertise.slice(4)

  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="bg-canvas">
      <div className="shell py-16 md:py-20">
        <SectionHeading
          id="expertise-heading"
          icon={<Settings2 />}
          title="Skills / Recruitment Toolkit"
          subtitle="The skills, tools, and structured sourcing approach behind every successful hire."
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="ref-panel h-full p-6 md:p-8">
              <h3 className="text-[18px] font-bold text-sun">Core Skills</h3>
              <ul className="mt-5 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
                {coreSkills.map((skill, index) => {
                  const Icon = coreIcons[index] ?? Users
                  return (
                    <li
                      key={skill}
                      className="flex items-center gap-2.5 text-[14.5px] font-medium leading-snug text-snow/95"
                    >
                      <Icon className="size-4 shrink-0 text-sun" aria-hidden="true" />
                      {skill}
                    </li>
                  )
                })}
              </ul>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <article className="ref-panel h-full p-6 md:p-8">
              <h3 className="text-[18px] font-bold text-sun">Tools &amp; Platforms</h3>
              <ul className="mt-5 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
                {softwareTools.map((tool, index) => {
                  const Icon = toolIcons[index] ?? Globe
                  return (
                    <li
                      key={tool}
                      className="flex items-center gap-2.5 text-[14.5px] font-medium leading-snug text-snow/95"
                    >
                      <Icon className="size-4 shrink-0 text-sun" aria-hidden="true" />
                      {tool}
                    </li>
                  )
                })}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal>
          <h3 className="mt-10 flex items-center gap-2.5 text-[18px] font-bold text-sun">
            <Layers className="size-5" aria-hidden="true" />
            Areas of Expertise
          </h3>
        </Reveal>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-4">
            {leftAreas.map((category, index) => (
              <AreaCard key={category.title} category={category} delay={0.04 * index} />
            ))}
          </div>
          <div className="flex flex-col gap-4">
            {rightAreas.map((category, index) => (
              <AreaCard key={category.title} category={category} delay={0.04 * index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
