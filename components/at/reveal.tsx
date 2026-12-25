'use client'

import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { EASE_OUT } from '@/components/reveal'
import { cn } from '@/lib/utils'

export function LineReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  return (
    <motion.span
      className={cn('inline-block overflow-hidden pb-[0.06em] align-bottom', className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.span
        className="inline-block will-change-transform"
        variants={{ hidden: { y: '108%' }, visible: { y: '0%' } }}
        transition={{ duration: 0.85, ease: EASE_OUT, delay }}
      >
        {children}
      </motion.span>
    </motion.span>
  )
}

export function FadeIn({
  children,
  delay = 0,
  y = 26,
  className,
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  )
}
