'use client'

import { Search } from 'lucide-react'
import { developers } from '@/data/developers'

// Category chips, an optional developer picker and an optional search box,
// shared by projects/tools/blog.
export default function FilterBar<T extends string>({
  options,
  active,
  onChange,
  query,
  onQuery,
  placeholder,
  developer,
  onDeveloper,
}: {
  options: readonly T[]
  active: T | 'All'
  onChange: (v: T | 'All') => void
  query?: string
  onQuery?: (v: string) => void
  placeholder?: string
  developer?: string
  onDeveloper?: (v: string) => void
}) {
  const all: (T | 'All')[] = ['All', ...options]
  return (
    <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
        {all.map((opt) => {
          const on = opt === active
          return (
            <button
              key={opt}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => onChange(opt)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                on
                  ? 'border-fg bg-fg text-bg'
                  : 'border-line text-sub hover:border-mute hover:bg-hover hover:text-fg'
              }`}
            >
              {opt}
            </button>
          )
        })}
      </div>

      <div className="flex flex-wrap gap-3">
        {onDeveloper && (
          <label className="block">
            <span className="sr-only">Filter by developer</span>
            <select
              value={developer ?? 'All'}
              onChange={(e) => onDeveloper(e.target.value)}
              className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-fg outline-none transition-colors focus:border-mute"
            >
              <option value="All">All developers</option>
              {developers.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>
        )}
        {onQuery && (
          <label className="relative block sm:w-64">
            <span className="sr-only">Search</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mute" />
            <input
              type="search"
              value={query ?? ''}
              onChange={(e) => onQuery(e.target.value)}
              placeholder={placeholder ?? 'Search…'}
              className="w-full rounded-lg border border-line bg-surface py-2 pl-9 pr-3 text-sm text-fg outline-none transition-colors placeholder:text-mute focus:border-mute"
            />
          </label>
        )}
      </div>
    </div>
  )
}
