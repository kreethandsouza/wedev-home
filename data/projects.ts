// To add a project, add an object to this array. Nothing else needs to change.
// Set `url` to a path like "/swarr/" for apps hosted on this same domain.

export type ProjectCategory =
  | 'AI & Machine Learning'
  | 'Agentic AI'
  | 'Backend Development'
  | 'Full Stack'
  | 'Developer Tools'
  | 'Experiments'

export type ProjectStatus = 'Completed' | 'In Progress' | 'Experiment'

export type Project = {
  slug: string
  /** id of an entry in developers.ts */
  developer: string
  name: string
  description: string
  category: ProjectCategory
  status: ProjectStatus
  tech: string[]
  /** Path under /public, e.g. "/projects/swarr.png". Falls back to a pattern. */
  image?: string
  github?: string
  /** Live demo. Relative ("/swarr/") or absolute. */
  url?: string
}

export const projectCategories: ProjectCategory[] = [
  'AI & Machine Learning',
  'Agentic AI',
  'Backend Development',
  'Full Stack',
  'Developer Tools',
  'Experiments',
]

export const projects: Project[] = [
  {
    slug: 'swarr',
    developer: 'kreethandsouza',
    name: 'Swarr',
    description:
      'A mobile-first music player that streams a shared Konkani song catalog straight from Google Drive, with playlists that follow your Google account.',
    category: 'Full Stack',
    status: 'Completed',
    tech: ['React', 'Vite', 'Tailwind', 'Google Drive API'],
    image: '/projects/swarr.png',
    url: '/swarr/',
  },
  // ↓ Placeholders — replace or delete.
  {
    slug: 'agent-orchestrator',
    developer: 'kreethandsouza',
    name: 'Agent Orchestrator',
    description: 'Placeholder: a multi-agent workflow runner with tool calling and traceable steps.',
    category: 'Agentic AI',
    status: 'In Progress',
    tech: ['Python', 'Google ADK', 'FastAPI'],
  },
  {
    slug: 'doc-rag',
    developer: 'kreethandsouza',
    name: 'Doc Q&A (RAG)',
    description: 'Placeholder: ask questions over your own documents using retrieval-augmented generation.',
    category: 'AI & Machine Learning',
    status: 'Experiment',
    tech: ['Python', 'RAG', 'PostgreSQL'],
  },
  {
    slug: 'api-toolkit',
    developer: 'kreethandsouza',
    name: 'API Toolkit',
    description: 'Placeholder: a small REST service template with auth, validation and CI already wired up.',
    category: 'Backend Development',
    status: 'Completed',
    tech: ['FastAPI', 'Docker', 'CI/CD'],
  },
]
