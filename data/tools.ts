// To add a tool, add an object here. `icon` is any name from ./toolIcons.
// Leave `url` empty to show a disabled "Coming soon" button.

export type ToolCategory = 'Text' | 'Developer' | 'Media' | 'Productivity'

export type Tool = {
  slug: string
  /** id of an entry in developers.ts */
  developer: string
  name: string
  description: string
  category: ToolCategory
  icon: 'braces' | 'regex' | 'image' | 'timer' | 'file' | 'terminal'
  tech: string[]
  url?: string
  github?: string
}

export const toolCategories: ToolCategory[] = ['Developer', 'Text', 'Media', 'Productivity']

// ↓ Placeholders — replace with real tools.
export const tools: Tool[] = [
  {
    slug: 'json-formatter',
    developer: 'kreethandsouza',
    name: 'JSON Formatter',
    description: 'Placeholder: paste messy JSON, get it validated and prettified.',
    category: 'Developer',
    icon: 'braces',
    tech: ['TypeScript'],
  },
  {
    slug: 'regex-lab',
    developer: 'kreethandsouza',
    name: 'Regex Lab',
    description: 'Placeholder: test patterns against sample text with live match highlighting.',
    category: 'Developer',
    icon: 'regex',
    tech: ['TypeScript'],
  },
  {
    slug: 'image-squeezer',
    developer: 'kreethandsouza',
    name: 'Image Squeezer',
    description: 'Placeholder: shrink images in the browser without uploading them anywhere.',
    category: 'Media',
    icon: 'image',
    tech: ['Canvas API'],
  },
  {
    slug: 'focus-timer',
    developer: 'kreethandsouza',
    name: 'Focus Timer',
    description: 'Placeholder: a minimal pomodoro timer that lives in a browser tab.',
    category: 'Productivity',
    icon: 'timer',
    tech: ['React'],
  },
]
