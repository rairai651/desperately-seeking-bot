import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { UserPlus } from 'lucide-react'
import Avatar from '../../ui/Avatar'
import Badge from '../../ui/Badge'
import StatusBadge from '../shared/StatusBadge'
import { REVIEW_SLA_HOURS, TEAM } from '../../../constants/admin'
import { ease, spring } from '../../../lib/motion'
import { hoursSince } from '../../../lib/filters'
import { cn } from '../../../lib/cn'

function waitTone(hours) {
  if (hours >= REVIEW_SLA_HOURS) return { bar: 'bg-red', text: 'text-red', label: 'Over deadline' }
  if (hours >= REVIEW_SLA_HOURS / 2) return { bar: 'bg-amber', text: 'text-amber', label: 'Due soon' }
  return { bar: 'bg-brand-ink', text: 'text-ink-3', label: 'On track' }
}

function formatWait(hours) {
  if (hours < 1) return `${Math.max(1, Math.round(hours * 60))} min`
  return `${Math.round(hours)} h`
}

/** One case in the review queue, with a waiting-time bar measured against the review deadline. */
const QueueItem = forwardRef(function QueueItem({ item, selected, onOpen, onAssignToMe, index }, ref) {
  const hours = hoursSince(item.createdAt)
  const tone = waitTone(hours)
  const owner = TEAM.find((member) => member.id === item.assignee)

  return (
    <motion.li
      ref={ref}
      layout="position"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease, delay: index * 0.035 } }}
      exit={{ opacity: 0, x: -16, transition: { duration: 0.2 } }}
    >
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpen(item.id)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            onOpen(item.id)
          }
        }}
        className={cn(
          'relative cursor-pointer overflow-hidden rounded-xl border bg-surface p-4 transition-colors outline-none',
          'focus-visible:ring-2 focus-visible:ring-brand/30',
          selected ? 'border-brand/40 bg-brand-soft/40' : 'border-line hover:border-line-strong',
        )}
      >
        {selected && (
          <motion.span
            layoutId="queue-selected"
            transition={spring}
            className="absolute inset-y-3 left-0 w-[3px] rounded-r-full bg-brand"
          />
        )}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-mono text-[11px] font-medium text-ink-3">{item.id}</p>
              {item.priority === 'high' && (
                <Badge tone="red" className="h-5 px-1.5 text-[10px]">
                  High priority
                </Badge>
              )}
            </div>
            <p className="mt-1 text-sm leading-snug font-semibold text-ink">{item.title}</p>
            <p className="mt-1 text-xs text-ink-3">
              {item.user.name} · {item.category}
            </p>
          </div>
          <StatusBadge status={item.status} />
        </div>

        <div className="mt-4 flex items-center gap-4">
          <div className="flex-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-ink-2">
                Waiting <span className="font-semibold text-ink tabular-nums">{formatWait(hours)}</span>
              </span>
              <span className={cn('font-semibold', tone.text)}>{tone.label}</span>
            </div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-surface-2">
              <motion.div
                className={cn('h-full rounded-full', tone.bar)}
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(100, (hours / REVIEW_SLA_HOURS) * 100)}%` }}
                transition={{ duration: 0.8, ease, delay: 0.2 + index * 0.04 }}
              />
            </div>
          </div>

          {owner ? (
            <span className="flex shrink-0 items-center gap-1.5 text-xs text-ink-2" title={`Assigned to ${owner.name}`}>
              <Avatar name={owner.name} size="xs" />
              <span className="hidden sm:inline">{owner.name.split(' ')[0]}</span>
            </span>
          ) : (
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={(event) => {
                event.stopPropagation()
                onAssignToMe(item.id)
              }}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-semibold text-ink-2 transition-colors hover:border-line-strong hover:text-ink"
            >
              <UserPlus className="size-3.5" aria-hidden />
              Assign to me
            </motion.button>
          )}
        </div>
      </div>
    </motion.li>
  )
})

export default QueueItem
