import CodeBlock from './CodeBlock'
import type { Block } from '@/data/blog'

export default function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="text-[17px] leading-8 text-sub">
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'h2':
            return (
              <h2 key={i} className="mb-4 mt-12 text-2xl font-semibold tracking-tight text-fg">
                {b.text}
              </h2>
            )
          case 'h3':
            return (
              <h3 key={i} className="mb-3 mt-8 text-xl font-semibold text-fg">
                {b.text}
              </h3>
            )
          case 'p':
            return (
              <p key={i} className="my-5">
                {b.text}
              </p>
            )
          case 'ul':
            return (
              <ul key={i} className="my-5 list-disc space-y-2 pl-6 marker:text-mute">
                {b.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            )
          case 'quote':
            return (
              <blockquote key={i} className="my-8 border-l-2 border-fg pl-5 text-xl italic text-fg">
                {b.text}
              </blockquote>
            )
          case 'code':
            return <CodeBlock key={i} code={b.code} lang={b.lang} filename={b.filename} />
        }
      })}
    </div>
  )
}
