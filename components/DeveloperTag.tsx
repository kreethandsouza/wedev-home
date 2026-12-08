import { User } from 'lucide-react'
import { getDeveloper } from '@/data/developers'

// "Developer · handle" chip shown on every project, tool and post.
export default function DeveloperTag({ id }: { id: string }) {
  const dev = getDeveloper(id)
  const name = dev?.name ?? id
  const cls =
    'inline-flex items-center gap-1.5 rounded-full border border-line px-2 py-0.5 font-mono text-[11px] text-sub'
  const inner = (
    <>
      <User className="h-3 w-3" />
      <span className="text-mute">Developer</span>
      <span className="text-fg">{name}</span>
    </>
  )
  return dev?.github ? (
    <a
      href={dev.github}
      target="_blank"
      rel="noreferrer"
      className={`${cls} relative z-10 transition-colors hover:border-mute hover:bg-hover`}
    >
      {inner}
    </a>
  ) : (
    <span className={cls}>{inner}</span>
  )
}
