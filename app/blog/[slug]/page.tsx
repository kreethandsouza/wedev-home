import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import PostBody from '@/components/PostBody'
import DeveloperTag from '@/components/DeveloperTag'
import ReadingProgress from '@/components/ReadingProgress'
import { formatDate, getPost, posts, readingTime } from '@/data/blog'

export const dynamicParams = false

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const found = getPost(slug)
  if (!found) return {}
  return {
    title: found.post.title,
    description: found.post.excerpt,
    openGraph: { title: found.post.title, description: found.post.excerpt, type: 'article' },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const found = getPost(slug)
  if (!found) notFound()
  const { post, newer, older } = found

  return (
    <>
      <ReadingProgress />
      <Navbar onHome={false} />
      <main className="container-page max-w-3xl pb-24 pt-32">
        <Link
          href="/#blog"
          className="mb-10 inline-flex items-center gap-2 text-sm text-sub transition-colors hover:text-fg"
        >
          <ArrowLeft className="h-4 w-4" /> All posts
        </Link>

        <article>
          <header className="mb-10 border-b border-line pb-10">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-mute">{post.category}</p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">{post.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-sub">{post.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-mute">
              <DeveloperTag id={post.developer} />
              <span aria-hidden="true">·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> {readingTime(post)} min read
              </span>
            </div>
          </header>
          <PostBody blocks={post.content} />
        </article>

        <nav aria-label="More posts" className="mt-16 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
          {older ? (
            <Link
              href={`/blog/${older.slug}/`}
              className="group rounded-xl border border-line p-5 transition-colors hover:border-mute hover:bg-hover"
            >
              <span className="mb-2 flex items-center gap-1.5 text-xs text-mute">
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" /> Previous
              </span>
              <span className="font-medium text-fg">{older.title}</span>
            </Link>
          ) : (
            <span />
          )}
          {newer && (
            <Link
              href={`/blog/${newer.slug}/`}
              className="group rounded-xl border border-line p-5 text-right transition-colors hover:border-mute hover:bg-hover sm:col-start-2"
            >
              <span className="mb-2 flex items-center justify-end gap-1.5 text-xs text-mute">
                Next <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
              <span className="font-medium text-fg">{newer.title}</span>
            </Link>
          )}
        </nav>
      </main>
      <Footer onHome={false} />
    </>
  )
}
