import Link from 'next/link'

// The WD monogram, unmodified (white on transparent). Always links home.
export default function Logo({ className = 'h-7' }: { className?: string }) {
  return (
    <Link href="/" aria-label="WD — home" className="inline-flex items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="WD" className={`${className} w-auto`} />
    </Link>
  )
}
