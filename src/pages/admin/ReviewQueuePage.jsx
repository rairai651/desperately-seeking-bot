import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { PartyPopper } from 'lucide-react'
import SegmentedControl from '../../components/ui/SegmentedControl'
import { useToast } from '../../components/ui/toast/toastContext'
import PageTitle from '../../components/admin/shared/PageTitle'
import MiniStats from '../../components/admin/shared/MiniStats'
import EmptyState from '../../components/admin/shared/EmptyState'
import QueueItem from '../../components/admin/queue/QueueItem'
import { ReviewPanel } from '../../components/admin/review/ReviewPanel'
import { useAdmin } from '../../context/admin/adminContext'
import { CURRENT_ADMIN, OPEN_STATUSES, REVIEW_SLA_HOURS } from '../../constants/admin'
import { hoursSince, matchesSubmission } from '../../lib/filters'
import { fadeUp, stagger } from '../../lib/motion'

const SCOPES = [
  { value: 'all', label: 'All open' },
  { value: 'unassigned', label: 'Unassigned' },
  { value: 'mine', label: 'Assigned to me' },
]

export default function ReviewQueuePage() {
  const toast = useToast()
  const { submissions, updateSubmission, search, openCase, isWide, sheetOpen, selected, select, reviewProps } = useAdmin()
  const [scope, setScope] = useState('all')
  const initialised = useRef(false)

  // Oldest first — the case that has waited longest is always at the top.
  const open = useMemo(
    () =>
      submissions
        .filter((item) => OPEN_STATUSES.includes(item.status))
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt)),
    [submissions],
  )

  const queue = open.filter(
    (item) =>
      matchesSubmission(item, search) &&
      (scope === 'all' ||
        (scope === 'unassigned' && !item.assignee) ||
        (scope === 'mine' && item.assignee === CURRENT_ADMIN.id)),
  )

  const overdue = open.filter((item) => hoursSince(item.createdAt) >= REVIEW_SLA_HOURS).length
  const unassigned = open.filter((item) => !item.assignee).length
  const oldest = open[0] ? Math.round(hoursSince(open[0].createdAt)) : 0

  // On wide screens keep the side panel on an open case: start with the oldest.
  const firstOpenId = open[0]?.id
  const selectedIsOpen = Boolean(selected && OPEN_STATUSES.includes(selected.status))
  useEffect(() => {
    if (isWide && !initialised.current && firstOpenId) {
      initialised.current = true
      if (!selectedIsOpen) select(firstOpenId)
    }
  }, [isWide, firstOpenId, selectedIsOpen, select])

  const assignToMe = (id) => {
    updateSubmission(id, { assignee: CURRENT_ADMIN.id, status: 'in_review' })
    toast({ title: 'Assigned to you', description: `${id} moved to In review.` })
  }

  return (
    <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="space-y-6">
      <PageTitle
        title="Review queue"
        description={`Open cases, oldest first. Every case should get a final decision within ${REVIEW_SLA_HOURS} hours.`}
      />

      <MiniStats
        items={[
          { label: 'Open cases', value: open.length },
          { label: `Over ${REVIEW_SLA_HOURS} h`, value: overdue, tone: overdue ? 'red' : 'neutral' },
          { label: 'Unassigned', value: unassigned, tone: unassigned ? 'amber' : 'neutral' },
          { label: 'Longest wait', value: oldest, suffix: 'h' },
        ]}
      />

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <motion.section variants={fadeUp} aria-label="Queue" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SegmentedControl label="Queue scope" options={SCOPES} value={scope} onChange={setScope} />
            <p className="text-xs text-ink-3 tabular-nums">{queue.length} cases</p>
          </div>

          <AnimatePresence mode="popLayout" initial={false}>
            {queue.length > 0 ? (
              <motion.ul key="list" className="space-y-3 pt-2">
                <AnimatePresence mode="popLayout" initial={false}>
                  {queue.map((item, index) => (
                    <QueueItem
                      key={item.id}
                      item={item}
                      index={index}
                      selected={(isWide || sheetOpen) && item.id === selected?.id}
                      onOpen={openCase}
                      onAssignToMe={assignToMe}
                    />
                  ))}
                </AnimatePresence>
              </motion.ul>
            ) : (
              <motion.div key="empty" className="rounded-2xl border border-line bg-surface">
                <EmptyState
                  icon={PartyPopper}
                  title={scope === 'mine' ? 'Nothing assigned to you' : 'The queue is clear'}
                  description="New submissions will appear here as soon as the AI finishes its analysis."
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.section>

        {isWide && <ReviewPanel {...reviewProps} />}
      </div>
    </motion.div>
  )
}
