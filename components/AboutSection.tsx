import { GitPullRequest, Rocket, UserPlus, FolderPlus } from 'lucide-react'
import { GithubIcon } from './icons'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { developers } from '@/data/developers'
import { projects } from '@/data/projects'
import { posts } from '@/data/blog'
import { tools } from '@/data/tools'

const steps = [
  { icon: UserPlus, title: 'Add yourself', text: 'Create a profile in data/developers.ts with your handle and skills.' },
  { icon: FolderPlus, title: 'Add your work', text: 'Add a project, tool or post entry and your static build folder.' },
  { icon: GitPullRequest, title: 'Open a pull request', text: 'We review it together, so nothing breaks what others have built.' },
  { icon: Rocket, title: 'We deploy it', text: 'Merged work goes live at its own address on wedev.' },
]

export default function AboutSection() {
  const countFor = (id: string) =>
    projects.filter((p) => p.developer === id).length +
    tools.filter((t) => t.developer === id).length +
    posts.filter((p) => p.developer === id).length

  return (
    <section id="about" className="border-t border-line py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="04 — About"
          title="About wedev"
          text="A community of developers who build in the open and host it themselves."
        />

        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="space-y-5 text-base leading-relaxed text-sub lg:col-span-2">
            <p>
              wedev is a shared home for projects, tools and notes. Every developer keeps ownership of what
              they build; the community provides the place to publish it.
            </p>
            <p>
              It all runs on Android phones with Homedroid, through a Cloudflare tunnel. Phones can be
              clustered, so every developer who joins with a spare device makes the platform stronger.
            </p>
            <p>
              Everyone is welcome: beginners shipping a first tool, or experienced engineers testing an
              idea. Static projects first; more as we grow.
            </p>
          </Reveal>

          <div className="lg:col-span-3">
            <Reveal delay={0.05}>
              <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-mute">Developers</h3>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {developers.map((d, i) => (
                <Reveal key={d.id} delay={0.05 * i}>
                  <div className="h-full rounded-xl border border-line bg-card p-5">
                    <div className="mb-1 flex items-center justify-between gap-3">
                      <h4 className="text-sm font-medium text-fg">{d.name}</h4>
                      {d.github && (
                        <a
                          href={d.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${d.name} on GitHub`}
                          className="text-sub transition-colors hover:text-fg"
                        >
                          <GithubIcon className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                    <p className="mb-3 text-xs text-mute">{countFor(d.id)} contributions</p>
                    {d.bio && <p className="mb-4 text-sm leading-relaxed text-sub">{d.bio}</p>}
                    <ul className="flex flex-wrap gap-1.5">
                      {d.skills.map((s) => (
                        <li
                          key={s}
                          className="rounded-md border border-line px-2 py-1 font-mono text-[11px] text-sub transition-colors hover:border-mute hover:text-fg"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.1}>
                <a
                  href="#contribute"
                  className="flex h-full min-h-32 items-center justify-center rounded-xl border border-dashed border-line p-5 text-sm text-mute transition-colors hover:border-mute hover:text-fg"
                >
                  Your profile could be here →
                </a>
              </Reveal>
            </div>
          </div>
        </div>

        <div id="contribute" className="mt-20">
          <Reveal>
            <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-mute">How to contribute</h3>
          </Reveal>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={0.05 * i}>
                <li className="h-full rounded-xl border border-line bg-card p-5">
                  <span className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-fg">
                    <s.icon className="h-4 w-4" />
                  </span>
                  <h4 className="text-sm font-medium text-fg">
                    <span className="mr-2 font-mono text-mute">{i + 1}.</span>
                    {s.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-sub">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
