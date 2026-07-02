export type Status = 'blocked' | 'progress' | 'ready'

export type Stack =
  | 'Flutter'
  | 'Expo'
  | 'React Native'
  | 'Kotlin'
  | 'Python'
  | 'Docker'
  | 'Web'

export interface Task {
  label: string
  done: boolean
}

export interface Project {
  id: string
  name: string
  stack: Stack
  /** Ship-queue tier: 1 = highest priority. 99 = parked/backlog. */
  tier: number
  status: Status
  /** 0–100 rough completion. */
  progress: number
  /** Short human summary of where it stands. */
  summary: string
  /** The single biggest thing standing between it and shipping. */
  blocker: string
  path: string
  tasks: Task[]
  parked?: boolean
}

export const STATUS_META: Record<
  Status,
  { label: string; color: string; dot: string }
> = {
  blocked: {
    label: 'Blocked',
    color: 'var(--color-blocked)',
    dot: 'bg-[var(--color-blocked)]',
  },
  progress: {
    label: 'In progress',
    color: 'var(--color-progress)',
    dot: 'bg-[var(--color-progress)]',
  },
  ready: {
    label: 'Ship-ready',
    color: 'var(--color-ready)',
    dot: 'bg-[var(--color-ready)]',
  },
}
