import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Archive,
  ArrowRightLeft,
  CircleCheck,
  FilePlus2,
  RotateCw,
  ScrollText,
  Settings2,
  Star,
  TriangleAlert,
  UserPlus,
} from 'lucide-react'
import Card from '../../components/ui/Card'
import FilterChips from '../../components/ui/FilterChips'
import PageTitle from '../../components/admin/shared/PageTitle'
import EmptyState from '../../components/admin/shared/EmptyState'
import { useAdmin } from '../../context/admin/adminContext'
import { matchesQuery } from '../../lib/filters'
import { ease, stagger } from '../../lib/motion'
import { cn } from '../../lib/cn'

const TYPES = {
  submitted: { icon: FilePlus2, tone: 'bg-surface-2 text-ink-2', group: 'cases' },
  published: { icon: CircleCheck, tone: 'bg-green-soft text-green', group: 'decisions' },
  status: { icon: ArrowRightLeft, tone: 'bg-blue-soft text-blue', group: 'cases' },
  assigned: { icon: UserPlus, tone: 'bg-brand-soft text-brand-ink', group: 'cases' },
  archived: { icon: Archive, tone: 'bg-surface-2 text-ink-2', group: 'decisions' },
  rated: { icon: Star, tone: 'bg-amber-soft text-amber', group: 'ai' },
  ai_failed: { icon: TriangleAlert, tone: 'bg-red-soft text-red', group: 'ai' },
  rerun: { icon: RotateCw, tone: 'bg-brand-soft text-brand-ink', group: 'ai' },
  settings: { icon: Settings2, tone: 'bg-surface-2 text-ink-2', group: 'system' },
}

const FILTERS = [
  { value: 'all', label: 'Everything' },
  { value: 'decisions', label: 'Decisions' },
  { value: 'cases', label: 'Case updates' },
  { value: 'ai', label: 'AI' },
  { value: 'system', label: 'System' },
]

const timeFmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' })
const dayFmt = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

function dayLabel(date) {
  const d = new Date(date)
  const today = new Date()
  const yesterday = new Date()
  yesterday.setDate(today.getDate() - 1)
  if (d.toDateString() === today.toDateString()) return 'Today'
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday'
  return dayFmt.format(d)
}

export default function ActivityPage() {
  const { activityLog, search, openSheet } = useAdmin()
  const [filter, setFilter] = useState('all')

  const filtered = activityLog
    .filter((event) => filter === 'all' || TYPES[event.type]?.group === filter)
    .filter((event) => matchesQuery(search, event.actor, event.text, event.caseId))

  const groups = useMemo(() => {
    const sorted = [...filtered].sort((a, b) => new Date(b.at) - new Date(a.at))
    const map = new Map()
    for (const event of sorted) {
      const label = dayLabel(event.at)
      if (!map.has(label)) map.set(label, [])
      map.get(label).push(event)
    }
    return [...map.entries()]
  }, [filtered])

  const options = FILTERS.map((f) => ({
    ...f,
    count: f.value === 'all' ? activityLog.length : activityLog.filter((e) => TYPES[e.type]?.group === f.value).length,
  }))

  return (
    <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="space-y-6">
      <PageTitle
        title="Activity log"
        description="A record of everything that happens to submissions — including changes you make in this session."
      />

      <FilterChips label="Filter activity" options={options} value={filter} onChange={setFilter} />

      <Card className="p-5 sm:p-6">
        {groups.length === 0 ? (
          <EmptyState icon={ScrollText} title="No activity matches" description="Try another filter or search term." />
        ) : (
          <div className="space-y-8">
            {groups.map(([label, events]) => (
              <section key={label} aria-label={label}>
                <h2 className="mb-4 text-xs font-semibold tracking-[0.08em] text-ink-3 uppercase">{label}</h2>
                <ol className="relative">
                  {/* Timeline rail */}
                  <motion.span
                    className="absolute top-2 bottom-2 left-[15px] w-px origin-top bg-line"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.8, ease }}
                    aria-hidden
                  />
                  <AnimatePresence initial={false}>
                    {events.map((event, i) => {
                      const meta = TYPES[event.type] ?? TYPES.settings
                      const Icon = meta.icon
                      return (
                        <motion.li
                          key={event.id}
                          layout
                          initial={{ opacity: 0, x: -8 }}
                          animate={{ opacity: 1, x: 0, transition: { duration: 0.35, ease, delay: Math.min(i, 10) * 0.035 } }}
                          exit={{ opacity: 0 }}
                          className="relative flex gap-4 pb-5 last:pb-0"
                        >
                          <span className={cn('relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full ring-4 ring-surface', meta.tone)}>
                            <Icon className="size-[15px]" aria-hidden />
                          </span>
                          <div className="flex min-w-0 flex-1 flex-col gap-0.5 pt-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                            <p className="text-sm text-ink-2">
                              <span className="font-semibold text-ink">{event.actor}</span> {event.text}
                              {event.caseId && (
                                <>
                                  {' '}on{' '}
                                  <button
                                    type="button"
                                    onClick={() => openSheet(event.caseId)}
                                    className="font-mono text-[13px] font-medium text-brand-ink hover:underline"
                                  >
                                    {event.caseId}
                                  </button>
                                </>
                              )}
                            </p>
                            <time dateTime={event.at} className="shrink-0 text-xs text-ink-3 tabular-nums">
                              {timeFmt.format(new Date(event.at))}
                            </time>
                          </div>
                        </motion.li>
                      )
                    })}
                  </AnimatePresence>
                </ol>
              </section>
            ))}
          </div>
        )}
      </Card>
    </motion.div>
  )
}
