// To publish a post, add an object to `posts`. Newest first is not required —
// they are sorted by `date` automatically. Reading time is computed.

export type BlogCategory =
  | 'Software Engineering'
  | 'Artificial Intelligence'
  | 'Agentic AI'
  | 'Programming'
  | 'Learning & Experiments'

export type Block =
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'quote'; text: string }
  | { type: 'code'; lang: string; code: string; filename?: string }

export type Post = {
  slug: string
  /** id of an entry in developers.ts */
  developer: string
  title: string
  excerpt: string
  /** ISO date, YYYY-MM-DD */
  date: string
  category: BlogCategory
  content: Block[]
}

export const blogCategories: BlogCategory[] = [
  'Software Engineering',
  'Artificial Intelligence',
  'Agentic AI',
  'Programming',
  'Learning & Experiments',
]

const rawPosts: Post[] = [
  {
    slug: 'building-swarr',
    developer: 'kreethandsouza',
    title: 'Building Swarr: a music player with no backend',
    excerpt:
      'How a static web app streams thousands of songs from Google Drive, keeps playlists per user, and runs from a phone.',
    date: '2026-12-08',
    category: 'Software Engineering',
    content: [
      {
        type: 'p',
        text: 'Swarr plays a shared song catalog from Google Drive. There is no server in the middle: the browser talks to Google directly, and the whole app is a folder of static files.',
      },
      { type: 'h2', text: 'The catalog lives in a spreadsheet' },
      {
        type: 'p',
        text: 'Drive has no concept of a song number or a composer. Instead of scanning folders and parsing tags, the app reads a Google Sheet (shared as view-only) as CSV and pulls the Drive file id out of each row’s link.',
      },
      {
        type: 'code',
        lang: 'js',
        filename: 'sheetLibrary.js',
        code: "const DRIVE_LINK_RE = /\\/file\\/d\\/([a-zA-Z0-9_-]+)/\n\nfunction extractFileId(link) {\n  const match = DRIVE_LINK_RE.exec(link || '')\n  return match ? match[1] : null\n}",
      },
      { type: 'h2', text: 'Playlists without a database' },
      {
        type: 'p',
        text: 'Each signed-in user gets one small JSON file in their own Drive. The app finds it by a custom file property, edits it in memory, and writes it back after a short debounce, so playlists follow the account across devices.',
      },
      { type: 'h2', text: 'Narrow permissions' },
      {
        type: 'ul',
        items: [
          'drive.readonly to stream files that were shared with the user',
          'drive.file so the app can only write the one file it created',
        ],
      },
      {
        type: 'quote',
        text: 'The best backend is the one you never have to deploy.',
      },
    ],
  },
  {
    slug: 'welcome-to-wedev',
    developer: 'kreethandsouza',
    title: 'Welcome to wedev',
    excerpt: 'What this community is, how it is hosted, and how to add your own project or post.',
    date: '2026-12-09',
    category: 'Learning & Experiments',
    content: [
      {
        type: 'p',
        text: 'wedev is a small community of developers who share what they build. Everything you see here is served from a phone sitting at home, through a Cloudflare tunnel, as plain static files.',
      },
      { type: 'h2', text: 'Why phones?' },
      {
        type: 'p',
        text: 'A spare Android phone is a surprisingly capable server, costs nothing to run, and can be clustered with other phones as the community grows. It is also a good reminder that you do not need much infrastructure to put something real on the internet.',
      },
      { type: 'h2', text: 'Adding something new' },
      {
        type: 'p',
        text: 'Every project lives in its own folder next to this page. To contribute, add yourself as a developer, then add an entry for your project, tool or post and open a pull request.',
      },
      {
        type: 'code',
        lang: 'ts',
        filename: 'data/projects.ts',
        code: "{\n  slug: 'my-next-thing',\n  developer: 'your-handle',\n  name: 'My Next Thing',\n  description: 'What it does, in a sentence.',\n  category: 'Experiments',\n  status: 'In Progress',\n  tech: ['TypeScript'],\n  url: '/my-next-thing/',\n}",
      },
    ],
  },
]

export const posts: Post[] = [...rawPosts].sort((a, b) => b.date.localeCompare(a.date))

function blockText(b: Block): string {
  if (b.type === 'ul') return b.items.join(' ')
  if (b.type === 'code') return ''
  return b.text
}

export function readingTime(post: Post): number {
  const words = post.content.map(blockText).join(' ').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.round(words / 200))
}

export function formatDate(iso: string): string {
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function getPost(slug: string) {
  const i = posts.findIndex((p) => p.slug === slug)
  if (i === -1) return null
  // Sorted newest-first, so "next" (newer) is the previous index.
  return { post: posts[i], newer: posts[i - 1] ?? null, older: posts[i + 1] ?? null }
}
