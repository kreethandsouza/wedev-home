// One entry per developer in the community. Every project, tool and blog
// post points at a developer by `id`. To join: add yourself here, then add
// your projects/posts in the other data files (see CONTRIBUTING.md).

export type Developer = {
  /** Short, URL-safe handle. Used as the key everywhere else. */
  id: string
  /** Display name shown in the "Developer" tag. A handle is fine. */
  name: string
  github?: string
  bio?: string
  skills: string[]
}

export const developers: Developer[] = [
  {
    id: 'kreethandsouza',
    name: 'kreethandsouza',
    github: 'https://github.com/kreethandsouza',
    bio: 'Backend and agentic AI. Started wedev and runs its first server on a spare phone.',
    skills: ['Python', 'JavaScript', 'SQL', 'FastAPI', 'Google ADK', 'RAG', 'Docker', 'PostgreSQL'],
  },
]

export const getDeveloper = (id: string) => developers.find((d) => d.id === id)
