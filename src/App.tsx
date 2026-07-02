import { useMemo, useState } from 'react'
import { projects } from './data/projects'
import type { Status } from './data/types'
import { ProjectCard } from './components/ProjectCard'
import { StatCard } from './components/StatCard'
import { BoltIcon, FolderIcon, LayersIcon, PauseIcon, RocketIcon } from './components/icons'

type Filter = 'active' | 'all' | Status | 'parked'

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'active', label: 'Active queue' },
  { id: 'ready', label: 'Ship-ready' },
  { id: 'progress', label: 'In progress' },
  { id: 'blocked', label: 'Blocked' },
  { id: 'parked', label: 'Parked' },
  { id: 'all', label: 'Everything' },
]

export default function App() {
  const [filter, setFilter] = useState<Filter>('active')

  const active = useMemo(() => projects.filter((p) => !p.parked), [])

  const stats = useMemo(() => {
    const avg = Math.round(active.reduce((s, p) => s + p.progress, 0) / active.length)
    const blocked = active.filter((p) => p.status === 'blocked').length
    const openTasks = active.reduce(
      (s, p) => s + p.tasks.filter((t) => !t.done).length,
      0,
    )
    return { count: active.length, avg, blocked, openTasks, parked: projects.length - active.length }
  }, [active])

  const visible = useMemo(() => {
    const list = [...projects].sort((a, b) => a.tier - b.tier || b.progress - a.progress)
    switch (filter) {
      case 'all':
        return list
      case 'active':
        return list.filter((p) => !p.parked)
      case 'parked':
        return list.filter((p) => p.parked)
      default:
        return list.filter((p) => p.status === filter)
    }
  }, [filter])

  return (
    <div className="mx-auto min-h-full max-w-7xl px-5 py-8 sm:px-8 lg:py-12">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-[var(--color-accent)]">
            <RocketIcon width={18} height={18} />
            <span className="text-xs font-600 uppercase tracking-[0.18em]">Portfolio Ship Queue</span>
          </div>
          <h1 className="mt-2 font-display text-4xl font-800 leading-tight text-[var(--color-ink)] sm:text-5xl">
            Ship the near-done.
            <span className="text-[var(--color-ink-faint)]"> Park the rest.</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[var(--color-ink-muted)]">
            Live status across every app in <code className="rounded bg-[var(--color-surface-2)] px-1.5 py-0.5 text-[var(--color-ink)]">V/Projects</code>. Worked top-down by priority tier.
          </p>
        </div>
      </header>

      {/* KPI row */}
      <section className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          label="Active apps"
          value={stats.count}
          hint="in the ship queue"
          icon={<FolderIcon width={16} height={16} />}
        />
        <StatCard
          label="Avg. completion"
          value={`${stats.avg}%`}
          hint="across active apps"
          icon={<BoltIcon width={16} height={16} />}
          accent="var(--color-progress)"
        />
        <StatCard
          label="Blocked"
          value={stats.blocked}
          hint="need a decision or key"
          icon={<LayersIcon width={16} height={16} />}
          accent="var(--color-blocked)"
        />
        <StatCard
          label="Open tasks"
          value={stats.openTasks}
          hint={`+ ${stats.parked} apps parked`}
          icon={<PauseIcon width={16} height={16} />}
          accent="var(--color-ready)"
        />
      </section>

      {/* Filters */}
      <nav
        className="mt-9 flex flex-wrap gap-2"
        aria-label="Filter projects by status"
      >
        {FILTERS.map((f) => {
          const activeTab = filter === f.id
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              aria-pressed={activeTab}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-500 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)] ${
                activeTab
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/15 text-[var(--color-ink)]'
                  : 'border-[var(--color-border)] text-[var(--color-ink-muted)] hover:border-[var(--color-accent)]/50 hover:text-[var(--color-ink)]'
              }`}
            >
              {f.label}
            </button>
          )
        })}
      </nav>

      {/* Grid */}
      <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </section>

      {visible.length === 0 && (
        <p className="mt-16 text-center text-sm text-[var(--color-ink-faint)]">
          Nothing in this view.
        </p>
      )}

      {/* Footer */}
      <footer className="mt-14 border-t border-[var(--color-border-soft)] pt-6 text-xs text-[var(--color-ink-faint)]">
        Derived from <code className="text-[var(--color-ink-muted)]">V/Projects/CLAUDE.md</code> · {projects.length} projects tracked
      </footer>
    </div>
  )
}
