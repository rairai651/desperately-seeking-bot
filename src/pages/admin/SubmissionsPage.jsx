import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Inbox, RotateCcw } from 'lucide-react'
import Card from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import Select from '../../components/ui/Select'
import Tabs from '../../components/ui/Tabs'
import Pagination from '../../components/ui/Pagination'
import { useToast } from '../../components/ui/toast/toastContext'
import PageTitle from '../../components/admin/shared/PageTitle'
import EmptyState from '../../components/admin/shared/EmptyState'
import SubmissionsTable from '../../components/admin/submissions/SubmissionsTable'
import { useAdmin } from '../../context/admin/adminContext'
import { PRIORITY, STATUS_TABS } from '../../constants/admin'
import { matchesSubmission } from '../../lib/filters'
import { stagger } from '../../lib/motion'

const PAGE_SIZE = 8

const SORTS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'oldest', label: 'Oldest first' },
  { value: 'priority', label: 'Highest priority' },
]

const sorters = {
  newest: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  oldest: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
  priority: (a, b) => PRIORITY[a.priority].rank - PRIORITY[b.priority].rank,
}

const DEFAULT_FILTERS = { status: 'all', category: 'all', priority: 'all', sort: 'newest' }

export default function SubmissionsPage() {
  const toast = useToast()
  const { submissions, search, setSearch, openSheet, selectedId, sheetOpen } = useAdmin()
  const [filters, setFilters] = useState(DEFAULT_FILTERS)
  const [page, setPage] = useState(1)

  const setFilter = (key) => (value) => {
    setFilters((current) => ({ ...current, [key]: value }))
    setPage(1)
  }

  const categoryOptions = useMemo(
    () => [
      { value: 'all', label: 'All categories' },
      ...[...new Set(submissions.map((item) => item.category))].sort().map((c) => ({ value: c, label: c })),
    ],
    [submissions],
  )

  const priorityOptions = [
    { value: 'all', label: 'Any priority' },
    ...Object.entries(PRIORITY).map(([value, meta]) => ({ value, label: `${meta.label} priority` })),
  ]

  // Search + category + priority first, so tab counts reflect the other filters.
  const base = useMemo(
    () =>
      submissions.filter(
        (item) =>
          matchesSubmission(item, search) &&
          (filters.category === 'all' || item.category === filters.category) &&
          (filters.priority === 'all' || item.priority === filters.priority),
      ),
    [submissions, search, filters.category, filters.priority],
  )

  const tabs = STATUS_TABS.map((tab) => ({
    ...tab,
    count: tab.value === 'all' ? base.length : base.filter((item) => item.status === tab.value).length,
  }))

  const filtered = useMemo(
    () =>
      base
        .filter((item) => filters.status === 'all' || item.status === filters.status)
        .sort(sorters[filters.sort]),
    [base, filters.status, filters.sort],
  )

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)
  const isFiltered = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS) || Boolean(search)

  const reset = () => {
    setFilters(DEFAULT_FILTERS)
    setSearch('')
    setPage(1)
  }

  return (
    <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="space-y-6">
      <PageTitle
        title="All submissions"
        description="Every problem submitted to Desperately Seeking Bot, with its AI analysis and review status."
        actions={
          <Button
            icon={Download}
            onClick={() => toast({ title: 'Export started', description: `${filtered.length} cases will be emailed as CSV.` })}
          >
            Export {filtered.length}
          </Button>
        }
      />

      <Card className="overflow-hidden">
        <div className="flex flex-col gap-3 px-5 pt-5 lg:flex-row lg:items-center">
          <div className="grid flex-1 grid-cols-1 gap-2 sm:grid-cols-3">
            <Select value={filters.category} options={categoryOptions} onChange={setFilter('category')} />
            <Select value={filters.priority} options={priorityOptions} onChange={setFilter('priority')} />
            <Select value={filters.sort} options={SORTS} onChange={setFilter('sort')} />
          </div>
          <AnimatePresence>
            {isFiltered && (
              <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 8 }}>
                <Button variant="ghost" icon={RotateCcw} onClick={reset}>
                  Reset
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-3 border-b border-line px-5">
          <Tabs label="Filter by status" options={tabs} value={filters.status} onChange={setFilter('status')} />
        </div>

        {visible.length > 0 ? (
          <SubmissionsTable
            items={visible}
            onOpen={openSheet}
            activeId={sheetOpen ? selectedId : null}
            pageKey={`${currentPage}-${JSON.stringify(filters)}-${search}`}
          />
        ) : (
          <EmptyState
            icon={Inbox}
            title="No submissions match"
            description="Try another status, category or search term."
            action={
              <Button size="sm" onClick={reset}>
                Clear filters
              </Button>
            }
          />
        )}

        <div className="border-t border-line">
          <Pagination
            page={currentPage}
            pageCount={pageCount}
            onChange={setPage}
            total={filtered.length}
            pageSize={PAGE_SIZE}
          />
        </div>
      </Card>
    </motion.div>
  )
}
