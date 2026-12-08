// Card preview: the project's image on a dark grid, or a monogram pattern
// when no image is provided yet.
export default function Thumb({ name, image }: { name: string; image?: string }) {
  return (
    <div className="relative flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-line bg-surface">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.05) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: 'radial-gradient(ellipse at center, #000 40%, transparent 85%)',
        }}
      />
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={image}
          alt=""
          loading="lazy"
          className="relative h-3/5 w-auto opacity-90 grayscale transition duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
        />
      ) : (
        <span className="relative font-mono text-5xl font-semibold tracking-tight text-line transition-colors duration-500 group-hover:text-mute">
          {name
            .split(/\s+/)
            .map((w) => w[0])
            .join('')
            .slice(0, 3)
            .toUpperCase()}
        </span>
      )}
    </div>
  )
}
