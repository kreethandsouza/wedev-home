'use client'

import { ArrowUp } from 'lucide-react'
import Logo from './Logo'
import { GithubIcon, LinkedinIcon } from './icons'
import { navLinks, site } from '@/data/site'

export default function Footer({ onHome = true }: { onHome?: boolean }) {
  const href = (h: string) => (onHome ? h : `/${h}`)
  return (
    <footer className="border-t border-line bg-bg">
      <div className="container-page py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs">
            <Logo className="h-8" />
            <p className="mt-4 text-sm leading-relaxed text-sub">{site.tagline}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-3 gap-x-10 gap-y-3 text-sm">
            {navLinks.map((l) => (
              <a key={l.id} href={href(l.href)} className="text-sub transition-colors hover:text-fg">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4 text-sub">
            <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-fg">
              <GithubIcon className="h-5 w-5" />
            </a>
            {site.linkedin && (
              <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-fg">
                <LinkedinIcon className="h-5 w-5" />
              </a>
            )}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line transition-colors hover:border-mute hover:bg-hover hover:text-fg"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-mute sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Built by its developers.</p>
          <p>Designed &amp; Built with curiosity.</p>
        </div>
      </div>
    </footer>
  )
}
