'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo'
import { GithubIcon, LinkedinIcon } from './icons'
import { navLinks, site } from '@/data/site'

// `onHome` = the page has the section anchors on it. On other pages (blog
// articles) links point back to "/#section" instead.
export default function Navbar({ onHome = true }: { onHome?: boolean }) {
  const [active, setActive] = useState<string>('home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight whichever section crosses the middle of the viewport.
  useEffect(() => {
    if (!onHome) return
    const els = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [onHome])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const href = (h: string) => (onHome ? h : `/${h}`)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'border-b border-line bg-bg/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Primary">
        <Logo />

        <div className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => {
              const on = onHome && active === l.id
              return (
                <li key={l.id}>
                  <a
                    href={href(l.href)}
                    aria-current={on ? 'true' : undefined}
                    className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
                      on ? 'text-fg' : 'text-sub hover:text-fg'
                    }`}
                  >
                    {l.label}
                    {on && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute inset-x-3 -bottom-0.5 h-px bg-fg"
                      />
                    )}
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="ml-3 hidden items-center gap-1 border-l border-line pl-4 lg:flex">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-md p-2 text-sub transition-colors hover:text-fg"
            >
              <GithubIcon className="h-[18px] w-[18px]" />
            </a>
            {site.linkedin && (
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-md p-2 text-sub transition-colors hover:text-fg"
            >
              <LinkedinIcon className="h-[18px] w-[18px]" />
            </a>
          )}
          </div>

          <span className="ml-3 hidden items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-sub xl:inline-flex">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fg opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-fg" />
            </span>
            {site.availability}
          </span>

          <button
            type="button"
            className="relative ml-2 h-10 w-10 rounded-md lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span
              className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-fg transition-transform duration-300 ${
                open ? 'rotate-45' : '-translate-y-1.5'
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-fg transition-opacity duration-200 ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-px w-5 -translate-x-1/2 bg-fg transition-transform duration-300 ${
                open ? '-rotate-45' : 'translate-y-1.5'
              }`}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 4rem)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-bg lg:hidden"
          >
            <ul className="container-page flex flex-col py-6">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <a
                    href={href(l.href)}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 text-2xl font-medium text-fg"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <li className="mt-8 flex items-center gap-4 text-sub">
                <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <GithubIcon className="h-6 w-6" />
                </a>
                {site.linkedin && (
                  <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <LinkedinIcon className="h-6 w-6" />
                  </a>
                )}
              </li>
              <li className="mt-6 text-xs text-mute">{site.availability}</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
