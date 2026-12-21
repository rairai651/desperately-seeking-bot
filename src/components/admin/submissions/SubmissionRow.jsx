import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import Avatar from '../../ui/Avatar'
import Badge from '../../ui/Badge'
import StatusBadge from '../shared/StatusBadge'
import { TEAM } from '../../../constants/admin'
import { ease, spring } from '../../../lib/motion'
import { timeAgo } from '../../../lib/format'
import { cn } from '../../../lib/cn'

export const ROW_GRID = 'md:grid md:grid-cols-[minmax(0,1fr)_104px_104px_32px] md:items-center md:gap-4'

const SubmissionRow = forwardRef(function SubmissionRow({ item, selected, onSelect, index }, ref) {
  const assignee = TEAM.find((member) => member.id === item.assignee)

  return (
    <motion.li
      ref={ref}
      layout="position"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease, delay: index * 0.03 } }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
      className="relative border-b border-line last:border-b-0"
    >
      <button
        type="button"
        onClick={() => onSelect(item.id)}
        aria-current={selected ? 'true' : undefined}
        className={cn(
          'relative w-full px-5 py-3.5 text-left transition-colors outline-none',
          'focus-visible:bg-surface-2',
          selected ? 'bg-brand-soft/60' : 'hover:bg-surface-2/70',
          ROW_GRID,
        )}
      >
        {selected && (
          <motion.span
            layoutId="row-selected-marker"
            transition={spring}
            className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-brand"
          />
        )}

        <div className="min-w-0">
          <p className="font-mono text-[11px] font-medium text-ink-3">{item.id}</p>
          <p className="mt-0.5 truncate text-sm font-semibold text-ink">{item.title}</p>
          <p className="mt-0.5 truncate text-xs text-ink-3">
            {item.user.name} · {timeAgo(item.createdAt)}
          </p>
        </div>

        <div className="hidden md:block">
          <Badge>{item.category}</Badge>
        </div>

        <div className="mt-2.5 flex items-center justify-between md:mt-0 md:block">
          <StatusBadge status={item.status} />
          <span className="text-xs text-ink-3 md:hidden">{item.category}</span>
        </div>

        <div className="hidden justify-end md:flex">
          {assignee ? (
            <span title={`Assigned to ${assignee.name}`}>
              <Avatar name={assignee.name} size="xs" />
            </span>
          ) : (
            <span
              title="Unassigned"
              className="size-6 rounded-full border border-dashed border-line-strong"
              aria-label="Unassigned"
            />
          )}
        </div>
      </button>
    </motion.li>
  )
})

export default SubmissionRow
