import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Inbox } from 'lucide-react'
import Card, { CardHeader } from '../../ui/Card'
import Button from '../../ui/Button'
import StatusTabs from './StatusTabs'
import SubmissionRow, { ROW_GRID } from './SubmissionRow'
import { cn } from '../../../lib/cn'

function matches(item, query) {
  if (!query) return true
  const q = query.trim().toLowerCase()
  return [item.id, item.title, item.user.name, item.category].some((field) => field.toLowerCase().includes(q))
}

export default function SubmissionsCard({ items, selectedId, onSelect, search, onClearSearch }) {
  const [tab, setTab] = useState('all')

  const searched = useMemo(() => items.filter((item) => matches(item, search)), [items, search])

  const counts = useMemo(() => {
    const result = { all: searched.length }
    for (const item of searched) result[item.status] = (result[item.status] ?? 0) + 1
    return result
  }, [searched])

  const visible = tab === 'all' ? searched : searched.filter((item) => item.status === tab)
  const hasFilters = tab !== 'all' || Boolean(search)

  return (
    <Card className="flex min-w-0 flex-col overflow-hidden">
      <CardHeader title="Incoming submissions" description="Every case arrives with an AI initial analysis attached" />

      <div className="mt-4 border-b border-line">
        <StatusTabs value={tab} onChange={setTab} counts={counts} />
      </div>

      <div
        className={cn(
          'hidden border-b border-line bg-surface-2/50 px-5 py-2 text-[11px] font-semibold tracking-[0.06em] text-ink-3 uppercase md:grid',
          ROW_GRID,
        )}
        aria-hidden
      >
        <span>Problem</span>
        <span>Category</span>
        <span>Status</span>
        <span className="text-right">Owner</span>
      </div>

      <div className="relative flex-1">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.length > 0 ? (
            <motion.ul key="list" layout className="relative">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((item, index) => (
                  <SubmissionRow
                    key={item.id}
                    item={item}
                    index={index}
                    selected={item.id === selectedId}
                    onSelect={onSelect}
                  />
                ))}
              </AnimatePresence>
            </motion.ul>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center px-6 py-16 text-center"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-surface-2 text-ink-3">
                <Inbox className="size-5" aria-hidden />
              </span>
              <p className="mt-3 text-sm font-semibold text-ink">No submissions match</p>
              <p className="mt-1 max-w-xs text-[13px] text-ink-3">
                Try a different status or search term.
              </p>
              {hasFilters && (
                <Button
                  size="sm"
                  className="mt-4"
                  onClick={() => {
                    setTab('all')
                    onClearSearch()
                  }}
                >
                  Clear filters
                </Button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between border-t border-line px-5 py-3 text-xs text-ink-3">
        <span className="tabular-nums">
          Showing {visible.length} of {items.length}
        </span>
        <span>Sorted by newest</span>
      </div>
    </Card>
  )
}
