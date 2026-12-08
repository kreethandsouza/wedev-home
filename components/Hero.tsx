'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './icons'
import { site } from '@/data/site'

const floaters = [
  { text: '{ }', className: 'left-[8%] top-[28%]', delay: '0s' },
  { text: '</>', className: 'right-[10%] top-[24%]', delay: '-2s' },
  { text: 'git commit', className: 'left-[14%] bottom-[24%] hidden md:block', delay: '-4s' },
  { text: '01101', className: 'right-[14%] bottom-[30%] hidden md:block', delay: '-1s' },
  { text: '=> idea()', className: 'right-[30%] top-[16%] hidden lg:block', delay: '-3s' },
]

const lines = ['Building things.', 'Exploring ideas.', 'Turning code into reality.']

export default function Hero() {
  const reduce = useReducedMotion()
  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] as const },
  })

  return (
    <section id="home" className="relative flex min-h-dvh items-center overflow-hidden pt-16">
      <div className="grid-bg absolute inset-0" aria-hidden="true" />
      <div className="noise absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-bg to-transparent"
        aria-hidden="true"
      />

      {floaters.map((f) => (
        <span
          key={f.text}
          aria-hidden="true"
          style={{ animationDelay: f.delay }}
          className={`float absolute select-none rounded-md border border-line bg-surface/60 px-2.5 py-1 font-mono text-[11px] text-mute ${f.className}`}
        >
          {f.text}
        </span>
      ))}

      <div className="container-page relative py-20">
        <motion.p {...item(0)} className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-mute">
          Hello, I&apos;m {site.name.toUpperCase()}
        </motion.p>

        <h1 className="max-w-4xl text-[clamp(2.5rem,7vw,5.5rem)] font-semibold leading-[1.02] tracking-tight">
          {lines.map((l, i) => (
            <motion.span
              key={l}
              {...item(i + 1)}
              className={`block ${i === 2 ? 'text-mute' : 'text-fg'}`}
            >
              {l}
            </motion.span>
          ))}
        </h1>

        <motion.p {...item(4)} className="mt-8 max-w-xl text-base leading-relaxed text-sub sm:text-lg">
          I&apos;m a software developer interested in building intelligent applications, experimenting
          with emerging technologies, and creating tools that solve real-world problems.
        </motion.p>

        <motion.div {...item(5)} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-lg bg-fg px-5 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
          >
            Explore My Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 text-sm font-medium text-fg transition-colors hover:border-mute hover:bg-hover"
          >
            Get In Touch
          </a>
        </motion.div>

        <motion.div {...item(6)} className="mt-10 flex items-center gap-5 text-sm text-sub">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-fg"
          >
            <GithubIcon className="h-4 w-4" /> GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-fg"
          >
            <LinkedinIcon className="h-4 w-4" /> LinkedIn
          </a>
        </motion.div>
      </div>

      <a
        href="#projects"
        aria-label="Scroll to projects"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-mute transition-colors hover:text-fg sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  )
}
