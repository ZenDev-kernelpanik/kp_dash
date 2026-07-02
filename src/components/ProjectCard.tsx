import { useState } from 'react'
import type { Project } from '../data/types'
import { STATUS_META } from '../data/types'
import { ProgressRing } from './ProgressRing'
import { AlertIcon, CheckIcon, CircleIcon, StackIcon } from './icons'

const TIER_LABEL: Record<number, string> = {
  1: 'Lead',
  2: 'Priority',
  3: 'Low friction',
  4: 'Buildout',
  99: 'Parked',
}

export function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false)
  const status = STATUS_META[project.status]
  const done = project.tasks.filter((t) => t.done).length
  const total = project.tasks.length
  const panelId = `tasks-${project.id}`

  return (
    <article
      className={`group flex flex-col rounded-2xl border bg-[var(--color-surface)]/70 p-5 backdrop-blur-sm transition-colors duration-200 ${
        project.parked
          ? 'border-[var(--color-border-soft)] opacity-80 hover:opacity-100'
          : 'border-[var(--color-border)]'
      } hover:border-[var(--color-accent)]/50`}
    >
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="truncate font-display text-lg font-700 text-[var(--color-ink)]">
              {project.name}
            </h3>
            <span
              className="inline-flex items-center gap-1 rounded-md border border-[var(--color-border)] px-1.5 py-0.5 text-[0.65rem] font-500 text-[var(--color-ink-muted)]"
              title={`Stack: ${project.stack}`}
            >
              <StackIcon stack={project.stack} width={12} height={12} />
              {project.stack}
            </span>
          </div>
          <div className="mt-1.5 flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5" style={{ color: status.color }}>
              <span className={`h-1.5 w-1.5 rounded-full ${status.dot}`} aria-hidden />
              {status.label}
            </span>
            <span className="text-[var(--color-ink-faint)]">·</span>
            <span className="text-[var(--color-ink-faint)]">{TIER_LABEL[project.tier]}</span>
          </div>
        </div>
        <ProgressRing value={project.progress} color={status.color} />
      </div>

      {/* Summary */}
      <p className="mt-3.5 text-sm leading-relaxed text-[var(--color-ink-muted)]">
        {project.summary}
      </p>

      {/* Blocker */}
      <div className="mt-3 flex items-start gap-2 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-2)]/60 px-3 py-2">
        <AlertIcon
          width={15}
          height={15}
          className="mt-0.5 shrink-0"
          style={{ color: status.color }}
        />
        <p className="text-[0.8rem] leading-snug text-[var(--color-ink)]">
          <span className="font-600 text-[var(--color-ink-muted)]">Next: </span>
          {project.blocker}
        </p>
      </div>

      {/* Task toggle */}
      <div className="mt-auto pt-4">
        <div className="mb-2 flex items-center justify-between text-xs text-[var(--color-ink-faint)]">
          <span className="font-500 uppercase tracking-wider">
            {done} / {total} tasks
          </span>
          <span className="tabular-nums">{project.path}</span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-border)]"
          role="progressbar"
          aria-valuenow={done}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-label={`${done} of ${total} tasks complete`}
        >
          <div
            className="h-full rounded-full transition-[width] duration-500"
            style={{ width: `${total ? (done / total) * 100 : 0}%`, background: status.color }}
          />
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls={panelId}
          className="mt-3 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[var(--color-border)] py-2 text-xs font-500 text-[var(--color-ink-muted)] transition-colors duration-200 hover:border-[var(--color-accent)]/50 hover:text-[var(--color-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
        >
          {open ? 'Hide checklist' : 'Show checklist'}
          <svg
            width={14}
            height={14}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            aria-hidden
          >
            <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {open && (
          <ul id={panelId} className="mt-3 space-y-1.5">
            {project.tasks.map((task, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-[0.8rem] leading-snug text-[var(--color-ink-muted)]"
              >
                {task.done ? (
                  <CheckIcon
                    width={15}
                    height={15}
                    className="mt-px shrink-0 text-[var(--color-ready)]"
                  />
                ) : (
                  <CircleIcon
                    width={15}
                    height={15}
                    className="mt-px shrink-0 text-[var(--color-ink-faint)]"
                  />
                )}
                <span className={task.done ? 'text-[var(--color-ink-faint)] line-through' : ''}>
                  {task.label}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}
