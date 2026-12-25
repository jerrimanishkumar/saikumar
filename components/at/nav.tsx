'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { EASE_OUT } from '@/components/reveal'
import { site } from '@/lib/content'
import { cn } from '@/lib/utils'

const links = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Expertise', href: '#expertise', id: 'expertise' },
  { label: 'Impact', href: '#impact', id: 'impact' },
  { label: 'Journey', href: '#journey', id: 'journey' },
  { label: 'Contact', href: '#contact', id: 'contact' },
]

export function AtNav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 32, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const marker = window.scrollY + window.innerHeight * 0.35
      const current = links.find((item) => {
        const el = document.getElementById(item.id)
        if (!el) return false
        const top = el.getBoundingClientRect().top + window.scrollY
        return marker >= top && marker < top + el.offsetHeight
      })
      setActive(current?.id ?? '')
    }
    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const raf = requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLElement>('a[href]')?.focus()
    })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
        return
      }
      if (event.key !== 'Tab') return
      const focusable = [
        ...(headerRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []),
        ...(menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []),
      ].filter((el) => el.getClientRects().length > 0)
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-lime"
      />

      <header
        ref={headerRef}
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300',
          open || scrolled ? 'border-white/10 bg-void/85 backdrop-blur-xl' : 'border-transparent bg-transparent',
        )}
      >
        <div className="at-shell flex h-[72px] items-center justify-between gap-4">
          <a href="#home" onClick={() => setOpen(false)} className="group inline-flex items-center gap-2.5" aria-label="M. Sai Kumar — home">
            <span className="relative grid size-9 place-items-center rounded-full border border-white/15 bg-[#141414] font-at text-sm font-extrabold text-white">
              M
              <span aria-hidden="true" className="absolute -bottom-0.5 -right-0.5 size-2 rounded-full border border-void bg-lime" />
            </span>
            <span className="font-at text-[17px] font-extrabold uppercase tracking-[0.06em] text-white">
              Sai<span className="text-lime">.</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-8">
            {links.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={active === item.id ? 'location' : undefined}
                className={cn(
                  'relative py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors duration-200',
                  active === item.id ? 'text-lime' : 'text-white/60 hover:text-white',
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -bottom-1 left-0 h-px bg-lime transition-all duration-300',
                    active === item.id ? 'w-full opacity-100' : 'w-0 opacity-0',
                  )}
                />
              </a>
            ))}
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="at-mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-10 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-lime hover:text-lime lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="at-mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[45] overflow-y-auto bg-void lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_40%_at_50%_0%,rgba(200,255,46,0.12),transparent_70%)]" />
            <div className="at-shell relative flex min-h-full flex-col justify-between gap-10 pb-10 pt-24">
              <nav aria-label="Mobile">
                <ul className="flex flex-col border-t border-white/10">
                  {links.map((item, index) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.32, delay: 0.035 * index, ease: EASE_OUT }}
                      className="border-b border-white/10"
                    >
                      <a
                        href={item.href}
                        onClick={() => setOpen(false)}
                        aria-current={active === item.id ? 'location' : undefined}
                        className={cn(
                          'group flex items-baseline justify-between gap-4 py-4 font-at text-[2rem] font-extrabold uppercase leading-none tracking-[-0.02em] transition-colors',
                          active === item.id ? 'text-lime' : 'text-white',
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-ash">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="flex flex-col gap-4">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-lime px-6 py-4 font-at text-[15px] font-bold text-black"
                >
                  Let&apos;s connect
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
                <a href={`mailto:${site.email}`} className="text-center text-sm text-ash transition-colors hover:text-lime">
                  {site.email}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
