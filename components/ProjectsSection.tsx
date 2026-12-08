'use client'

import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import FilterBar from './FilterBar'
import ProjectCard from './ProjectCard'
import { projectCategories, projects, type ProjectCategory } from '@/data/projects'

export default function ProjectsSection() {
  const [category, setCategory] = useState<ProjectCategory | 'All'>('All')
  const [query, setQuery] = useState('')
  const [developer, setDeveloper] = useState('All')

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return projects.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (developer === 'All' || p.developer === developer) &&
        (!q || [p.name, p.description, p.category, ...p.tech].some((s) => s.toLowerCase().includes(q))),
    )
  }, [category, developer, query])

  return (
    <section id="projects" className="py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="01 — Projects"
          title="Things I've Built"
          text="A collection of projects, experiments, and things I've been working on."
        />
        <FilterBar
          options={projectCategories}
          active={category}
          onChange={setCategory}
          query={query}
          onQuery={setQuery}
          developer={developer}
          onDeveloper={setDeveloper}
          placeholder="Search projects…"
        />

        <motion.ul layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="relative"
              >
                <ProjectCard project={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {shown.length === 0 && (
          <p className="rounded-xl border border-dashed border-line py-16 text-center text-sm text-mute">
            No projects match that filter.
          </p>
        )}
      </div>
    </section>
  )
}
