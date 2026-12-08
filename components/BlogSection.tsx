'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Clock } from 'lucide-react'
import SectionHeading from './SectionHeading'
import FilterBar from './FilterBar'
import Reveal from './Reveal'
import DeveloperTag from './DeveloperTag'
import { blogCategories, formatDate, posts, readingTime, type BlogCategory, type Post } from '@/data/blog'

function BlogCard({ post: p }: { post: Post }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-mute hover:bg-hover">
      <div className="relative flex h-32 items-end overflow-hidden border-b border-line bg-surface p-4">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-70"
          style={{
            backgroundImage:
              'repeating-linear-gradient(135deg, rgba(255,255,255,.05) 0 1px, transparent 1px 14px)',
          }}
        />
        <span className="relative font-mono text-[11px] uppercase tracking-wider text-mute">{p.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center gap-3 text-xs text-mute">
          <time dateTime={p.date}>{formatDate(p.date)}</time>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" /> {readingTime(p)} min read
          </span>
        </div>
        <h3 className="text-lg font-semibold leading-snug text-fg">
          <Link href={`/blog/${p.slug}/`} className="after:absolute after:inset-0">
            {p.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-sub">{p.excerpt}</p>
        <div className="mt-4">
          <DeveloperTag id={p.developer} />
        </div>
        <span className="mt-4 inline-flex items-center gap-1 text-sm text-sub transition-colors group-hover:text-fg">
          Read Article
          <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  )
}

export default function BlogSection() {
  const [category, setCategory] = useState<BlogCategory | 'All'>('All')
  const [developer, setDeveloper] = useState('All')
  const shown = posts.filter(
    (p) => (category === 'All' || p.category === category) && (developer === 'All' || p.developer === developer),
  )

  return (
    <section id="blog" className="py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="03 — Blog"
          title="Thoughts & Notes"
          text="Things I've learned, technical concepts I've explored, and ideas worth sharing."
        />
        <FilterBar
          options={blogCategories}
          active={category}
          onChange={setCategory}
          developer={developer}
          onDeveloper={setDeveloper}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <BlogCard post={p} />
            </Reveal>
          ))}
        </div>
        {shown.length === 0 && (
          <p className="rounded-xl border border-dashed border-line py-16 text-center text-sm text-mute">
            Nothing here yet.
          </p>
        )}
      </div>
    </section>
  )
}
