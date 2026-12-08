import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { GithubIcon } from './icons'
import Thumb from './Thumb'
import DeveloperTag from './DeveloperTag'
import type { Project, ProjectStatus } from '@/data/projects'

const statusStyle: Record<ProjectStatus, string> = {
  Completed: 'border-fg/30 text-fg',
  'In Progress': 'border-line text-sub',
  Experiment: 'border-dashed border-mute text-mute',
}

export default function ProjectCard({ project: p }: { project: Project }) {
  const external = p.url?.startsWith('http')
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:border-mute hover:bg-hover hover:shadow-[0_20px_40px_-20px_rgba(255,255,255,0.08)]">
      <Thumb name={p.name} image={p.image} />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] uppercase tracking-wider text-mute">{p.category}</span>
          <span className={`rounded-full border px-2 py-0.5 text-[11px] ${statusStyle[p.status]}`}>
            {p.status}
          </span>
        </div>

        <h3 className="flex items-center gap-1.5 text-lg font-semibold text-fg">
          {p.url ? (
            <a
              href={p.url}
              {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="after:absolute after:inset-0"
            >
              {p.name}
            </a>
          ) : (
            p.name
          )}
          {p.url && (
            <ArrowUpRight className="h-4 w-4 text-mute transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
          )}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-sub">{p.description}</p>

        <div className="mt-4">
          <DeveloperTag id={p.developer} />
        </div>

        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies">
          {p.tech.map((t) => (
            <li key={t} className="rounded-md border border-line px-2 py-0.5 font-mono text-[11px] text-sub">
              {t}
            </li>
          ))}
        </ul>

        {(p.github || p.url) && (
          <div className="relative z-10 mt-5 flex items-center gap-4 border-t border-line pt-4 text-sm">
            {p.github && (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sub transition-colors hover:text-fg"
              >
                <GithubIcon className="h-4 w-4" /> Code
              </a>
            )}
            {p.url && (
              <a
                href={p.url}
                {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="inline-flex items-center gap-1.5 text-sub transition-colors hover:text-fg"
              >
                <ExternalLink className="h-4 w-4" /> Live demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
