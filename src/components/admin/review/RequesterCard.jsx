import { ChevronRight } from 'lucide-react'
import Avatar from '../../ui/Avatar'

export default function RequesterCard({ user }) {
  return (
    <button
      type="button"
      className="group flex w-full items-center gap-3 rounded-xl border border-line bg-surface px-3.5 py-3 text-left transition-colors hover:border-line-strong hover:bg-surface-2/60"
    >
      <Avatar name={user.name} size="md" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
        <p className="truncate text-xs text-ink-3">
          {user.email} · {user.submissions} {user.submissions === 1 ? 'submission' : 'submissions'}
        </p>
      </div>
      <ChevronRight
        className="size-4 text-ink-3 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden
      />
    </button>
  )
}
