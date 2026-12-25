import type { ReactNode } from 'react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  id?: string
  icon?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  id,
  icon,
  title,
  subtitle,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <Reveal className={cn(centered && 'flex flex-col items-center text-center', className)}>
      <h2
        id={id}
        className="flex items-center gap-2.5 text-[clamp(1.5rem,2.5vw,2rem)] font-bold leading-tight tracking-[-0.01em] text-sun"
      >
        {icon ? (
          <span aria-hidden="true" className="shrink-0 text-sun [&>svg]:size-6 md:[&>svg]:size-7">
            {icon}
          </span>
        ) : null}
        <span>{title}</span>
      </h2>
      {subtitle ? (
        <p
          className={cn(
            'mt-2 text-[14px] leading-relaxed text-fog md:text-[15px]',
            centered && 'max-w-[58ch]',
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  )
}
