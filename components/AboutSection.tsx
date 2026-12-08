import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { currentlyExploring, skillGroups } from '@/data/skills'

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-line py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="04 — About"
          title="A Little About Me"
          text="A developer who likes to understand how things work, then build something with it."
        />

        <div className="grid gap-12 lg:grid-cols-5">
          <Reveal className="space-y-5 text-base leading-relaxed text-sub lg:col-span-2">
            <p>
              I&apos;m a software developer focused on intelligent applications — from backend services to
              agentic systems that can plan, call tools and get real work done.
            </p>
            <p>
              I learn by building. Most of what I know came from shipping small, imperfect things, then
              making them better. I like tools that are simple, fast and honest about what they do.
            </p>
            <p>
              This site runs on a phone at home. It is a good reminder that you don&apos;t need much
              infrastructure to put something real on the internet.
            </p>
          </Reveal>

          <div className="lg:col-span-3">
            <Reveal delay={0.05}>
              <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-mute">Skills</h3>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {skillGroups.map((g, i) => (
                <Reveal key={g.title} delay={0.05 * i}>
                  <div className="h-full rounded-xl border border-line bg-card p-5">
                    <h4 className="mb-3 text-sm font-medium text-fg">{g.title}</h4>
                    <ul className="flex flex-wrap gap-1.5">
                      {g.items.map((s) => (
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
            </div>

            <Reveal delay={0.1}>
              <div className="mt-4 rounded-xl border border-dashed border-line p-5">
                <h4 className="mb-3 flex items-center gap-2 text-sm font-medium text-fg">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fg" />
                  Currently Exploring
                </h4>
                <ul className="flex flex-wrap gap-2">
                  {currentlyExploring.map((s) => (
                    <li key={s} className="rounded-full bg-surface px-3 py-1 text-xs text-sub">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
