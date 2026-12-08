// Edit freely: each group renders as a block of chips on the About section.

export const skillGroups: { title: string; items: string[] }[] = [
  { title: 'Languages', items: ['Python', 'JavaScript', 'SQL'] },
  { title: 'Backend', items: ['FastAPI', 'Flask', 'REST APIs'] },
  {
    title: 'AI & Agentic Development',
    items: ['Google ADK', 'RAG', 'LLMs', 'Function Calling', 'Multi-Agent Systems'],
  },
  { title: 'Tools & Technologies', items: ['Docker', 'Git', 'PostgreSQL', 'Playwright', 'CI/CD'] },
]

export const currentlyExploring: string[] = [
  'Agent evaluation & observability',
  'Model Context Protocol',
  'Self-hosting on a phone',
  'Local-first apps',
]
