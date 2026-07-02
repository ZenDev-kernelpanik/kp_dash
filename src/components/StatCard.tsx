import type { ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: ReactNode
  hint?: string
  icon: ReactNode
  accent?: string
}

export function StatCard({ label, value, hint, icon, accent = 'var(--color-accent)' }: StatCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/70 p-5 backdrop-blur-sm transition-colors duration-200 hover:border-[var(--color-accent)]/50">
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-15 blur-2xl transition-opacity duration-300 group-hover:opacity-30"
        style={{ background: accent }}
        aria-hidden
      />
      <div className="flex items-start justify-between">
        <span className="text-xs font-500 uppercase tracking-[0.12em] text-[var(--color-ink-muted)]">
          {label}
        </span>
        <span
          className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--color-border)] text-[var(--color-ink-muted)]"
          style={{ color: accent }}
        >
          {icon}
        </span>
      </div>
      <div className="mt-4 font-display text-3xl font-800 tabular-nums text-[var(--color-ink)]">
        {value}
      </div>
      {hint && <div className="mt-1 text-xs text-[var(--color-ink-faint)]">{hint}</div>}
    </div>
  )
}
