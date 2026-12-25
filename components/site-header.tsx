'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems, site } from '@/lib/content'
import { cn } from '@/lib/utils'
import { EASE_OUT } from '@/components/reveal'
import { LinkedInIcon } from '@/components/linkedin-icon'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    let frame = 0

    const updateActive = () => {
      frame = 0
      const marker = window.scrollY + window.innerHeight * 0.35
      const current = navItems.find((item) => {
        const section = document.getElementById(item.id)
        if (!section) return false
        const top = section.getBoundingClientRect().top + window.scrollY
        return marker >= top && marker < top + section.offsetHeight
      })
      setActive(current?.id ?? '')
    }

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActive)
    }

    updateActive()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusFrame = requestAnimationFrame(() => {
      const firstLink = menuRef.current?.querySelector<HTMLElement>('a[href]')
      firstLink?.focus()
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
      cancelAnimationFrame(focusFrame)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const closeMenu = () => setOpen(false)

  return (
    <>
      <header
        ref={headerRef}
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300',
          open
            ? 'border-edge bg-canvas'
            : scrolled
              ? 'border-edge bg-canvas/95 shadow-[0_12px_30px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md'
              : 'border-edge/60 bg-canvas/90 backdrop-blur-sm',
        )}
      >
        <div className="shell flex h-[72px] items-center justify-between gap-4 md:h-[80px]">
          <a
            href="#home"
            onClick={closeMenu}
            className="group inline-flex shrink-0 items-center gap-2.5"
            aria-label="M. Sai Kumar — home"
          >
            <span className="font-script text-[2rem] leading-[1.2] text-white transition-colors duration-200 group-hover:text-sun md:text-[2.2rem]">
              M. Sai Kumar
            </span>
            <span className="grid h-[22px] min-w-[30px] place-items-center rounded-[4px] bg-sun px-1 text-[11px] font-extrabold leading-none tracking-tight text-black">
              MS
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-4 lg:flex xl:gap-7">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                aria-current={active === item.id ? 'location' : undefined}
                className={cn(
                  'whitespace-nowrap text-[13px] font-semibold transition-colors duration-200 xl:text-[15px]',
                  active === item.id ? 'text-sun' : 'text-white/90 hover:text-sun',
                )}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              onClick={closeMenu}
              className="hidden shrink-0 items-center whitespace-nowrap rounded-full bg-sun px-5 py-2.5 text-[14.5px] font-bold text-black transition-colors duration-200 hover:bg-[#ffe23b] sm:inline-flex"
            >
              Contact Me
            </a>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-10 place-items-center rounded-lg border border-edge text-white transition-colors duration-200 hover:border-sun hover:text-sun lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-canvas lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="shell flex min-h-full flex-col justify-between gap-10 pb-10 pt-24">
              <nav aria-label="Mobile">
                <ul className="flex flex-col border-t border-edge">
                  {navItems.map((item, index) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.035 * index, ease: EASE_OUT }}
                      className="border-b border-edge"
                    >
                      <a
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={active === item.id ? 'location' : undefined}
                        className={cn(
                          'group flex items-center justify-between gap-4 py-3.5 text-[1.5rem] font-bold leading-none transition-colors duration-200',
                          active === item.id ? 'text-sun' : 'text-white',
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight
                          className="size-5 text-sun transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="flex flex-col gap-5">
                <a
                  href="#contact"
                  onClick={closeMenu}
                  className="inline-flex items-center justify-center rounded-full bg-sun px-6 py-4 text-[15px] font-bold text-black"
                >
                  Contact Me
                </a>
                <div className="flex items-center justify-center gap-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="grid size-11 place-items-center rounded-full bg-panel text-white transition-colors hover:text-sun"
                    aria-label={`Email ${site.email}`}
                  >
                    <span className="sr-only">Email</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5" aria-hidden="true">
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-10 6L2 7" />
                    </svg>
                  </a>
                  <a
                    href={site.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid size-11 place-items-center rounded-full bg-panel text-white transition-colors hover:text-sun"
                    aria-label="LinkedIn (opens in a new tab)"
                  >
                    <LinkedInIcon className="size-[18px]" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
