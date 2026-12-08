import Reveal from './Reveal'

export default function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string
  title: string
  text: string
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-mute">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-relaxed text-sub">{text}</p>
    </Reveal>
  )
}
