import { AnimatePresence, motion } from 'framer-motion'
import Avatar from '../../ui/Avatar'
import Badge from '../../ui/Badge'
import StatusBadge from '../shared/StatusBadge'
import { PRIORITY, TEAM } from '../../../constants/admin'
import { ease } from '../../../lib/motion'
import { formatDateTime, timeAgo } from '../../../lib/format'
import { cn } from '../../../lib/cn'

const GRID = 'lg:grid lg:grid-cols-[minmax(0,1fr)_110px_92px_112px_140px_110px] lg:items-center lg:gap-4'

/** Full-width submissions table; collapses to stacked rows below `lg`. */
export default function SubmissionsTable({ items, onOpen, activeId, pageKey }) {
  return (
    <div>
      <div
        className={cn(
          'hidden border-b border-line bg-surface-2/50 px-5 py-2 text-[11px] font-semibold tracking-[0.06em] text-ink-3 uppercase lg:grid',
          GRID,
        )}
        aria-hidden
      >
        <span>Case</span>
        <span>Category</span>
        <span>Priority</span>
        <span>Status</span>
        <span>Owner</span>
        <span className="text-right">Submitted</span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.ul key={pageKey} initial="hidden" animate="show" exit={{ opacity: 0, transition: { duration: 0.12 } }}>
          {items.map((item, index) => {
            const owner = TEAM.find((member) => member.id === item.assignee)
            const priority = PRIORITY[item.priority]
            return (
              <motion.li
                key={item.id}
                variants={{
                  hidden: { opacity: 0, y: 6 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease, delay: index * 0.03 } },
                }}
                className="border-b border-line last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => onOpen(item.id)}
                  className={cn(
                    'w-full px-5 py-3.5 text-left transition-colors outline-none focus-visible:bg-surface-2',
                    item.id === activeId ? 'bg-brand-soft/60' : 'hover:bg-surface-2/70',
                    GRID,
                  )}
                >
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] font-medium text-ink-3">{item.id}</p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-ink">{item.title}</p>
                    <p className="mt-0.5 truncate text-xs text-ink-3">{item.user.name}</p>
                  </div>
                  <div className="hidden lg:block">
                    <Badge>{item.category}</Badge>
                  </div>
                  <div className="hidden lg:block">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-2">
                      <span
                        className={cn(
                          'size-1.5 rounded-full',
                          { red: 'bg-red', amber: 'bg-amber', neutral: 'bg-ink-3' }[priority.tone],
                        )}
                        aria-hidden
                      />
                      {priority.label}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-3 lg:mt-0 lg:block">
                    <StatusBadge status={item.status} />
                    <span className="text-xs text-ink-3 lg:hidden">
                      {item.category} · {timeAgo(item.createdAt)}
                    </span>
                  </div>
                  <div className="hidden min-w-0 items-center gap-2 lg:flex">
                    {owner ? (
                      <>
                        <Avatar name={owner.name} size="xs" />
                        <span className="truncate text-[13px] text-ink-2">{owner.name}</span>
                      </>
                    ) : (
                      <span className="text-[13px] text-ink-3">Unassigned</span>
                    )}
                  </div>
                  <div className="hidden text-right lg:block">
                    <p className="text-[13px] text-ink-2">{timeAgo(item.createdAt)}</p>
                    <p className="text-[11px] text-ink-3">{formatDateTime(item.createdAt)}</p>
                  </div>
                </button>
              </motion.li>
            )
          })}
        </motion.ul>
      </AnimatePresence>
    </div>
  )
}
