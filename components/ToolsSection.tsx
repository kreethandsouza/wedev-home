'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Braces, FileText, Image as ImageIcon, Regex, Terminal, Timer, ArrowUpRight } from 'lucide-react'
import type { ComponentType } from 'react'
import SectionHeading from './SectionHeading'
import FilterBar from './FilterBar'
import { GithubIcon } from './icons'
import DeveloperTag from './DeveloperTag'
import { toolCategories, tools, type Tool, type ToolCategory } from '@/data/tools'

const icons: Record<Tool['icon'], ComponentType<{ className?: string }>> = {
  braces: Braces,
  regex: Regex,
  image: ImageIcon,
  timer: Timer,
  file: FileText,
  terminal: Terminal,
}

function ToolCard({ tool: t }: { tool: Tool }) {
  const Icon = icons[t.icon]
  const external = t.url?.startsWith('http')
  return (
    <article className="group flex h-full flex-col rounded-xl border border-line bg-bg p-5 transition duration-300 hover:-translate-y-1 hover:border-mute">
      <div className="mb-4 flex items-start justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-surface text-fg transition-colors group-hover:bg-fg group-hover:text-bg">
          <Icon className="h-5 w-5" />
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wider text-mute">{t.category}</span>
      </div>
      <h3 className="text-base font-semibold text-fg">{t.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-sub">{t.description}</p>
      <div className="mt-4">
        <DeveloperTag id={t.developer} />
      </div>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {t.tech.map((s) => (
          <li key={s} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-sub">
            {s}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex items-center justify-between gap-3">
        {t.url ? (
          <a
            href={t.url}
            {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            className="group/btn inline-flex items-center gap-1.5 rounded-lg bg-fg px-3.5 py-2 text-xs font-medium text-bg transition-transform hover:-translate-y-0.5"
          >
            Open Tool
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>
        ) : (
          <span className="rounded-lg border border-dashed border-line px-3.5 py-2 text-xs text-mute">
            Coming soon
          </span>
        )}
        {t.github && (
          <a
            href={t.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`${t.name} on GitHub`}
            className="text-sub transition-colors hover:text-fg"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
        )}
      </div>
    </article>
  )
}

export default function ToolsSection() {
  const [category, setCategory] = useState<ToolCategory | 'All'>('All')
  const [developer, setDeveloper] = useState('All')
  const shown = tools.filter(
    (t) => (category === 'All' || t.category === category) && (developer === 'All' || t.developer === developer),
  )

  return (
    <section id="tools" className="relative border-y border-line bg-surface py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,.07) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
          maskImage: 'linear-gradient(to bottom, transparent, #000 20%, #000 80%, transparent)',
        }}
      />
      <div className="container-page relative">
        <SectionHeading
          eyebrow="02 — Tools"
          title="Tools & Utilities"
          text="Small tools, experiments, and utilities I've built to make everyday tasks easier."
        />
        <FilterBar
          options={toolCategories}
          active={category}
          onChange={setCategory}
          developer={developer}
          onDeveloper={setDeveloper}
        />
        <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((t) => (
              <motion.li
                key={t.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
              >
                <ToolCard tool={t} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
