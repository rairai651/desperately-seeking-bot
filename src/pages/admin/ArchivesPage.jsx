import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Archive } from 'lucide-react'
import FilterChips from '../../components/ui/FilterChips'
import SegmentedControl from '../../components/ui/SegmentedControl'
import { useToast } from '../../components/ui/toast/toastContext'
import PageTitle from '../../components/admin/shared/PageTitle'
import EmptyState from '../../components/admin/shared/EmptyState'
import ArchiveCard from '../../components/admin/archives/ArchiveCard'
import { useAdmin } from '../../context/admin/adminContext'
import { matchesQuery } from '../../lib/filters'
import { fadeUp, stagger } from '../../lib/motion'

const VISIBILITY = [
  { value: 'all', label: 'All' },
  { value: 'public', label: 'Public' },
  { value: 'private', label: 'Private' },
]

export default function ArchivesPage() {
  const toast = useToast()
  const { submissions, updateSubmission, search, openSheet } = useAdmin()
  const [category, setCategory] = useState('all')
  const [visibility, setVisibility] = useState('all')

  const resolved = useMemo(
    () =>
      submissions
        .filter((item) => item.status === 'resolved' && item.decision)
        .sort((a, b) => new Date(b.publishedAt ?? b.createdAt) - new Date(a.publishedAt ?? a.createdAt)),
    [submissions],
  )

  const categories = [
    { value: 'all', label: 'All', count: resolved.length },
    ...[...new Set(resolved.map((item) => item.category))].sort().map((c) => ({
      value: c,
      label: c,
      count: resolved.filter((item) => item.category === c).length,
    })),
  ]

  const visible = resolved.filter(
    (item) =>
      matchesQuery(search, item.title, item.decision, item.category, item.id) &&
      (category === 'all' || item.category === category) &&
      (visibility === 'all' || (visibility === 'public' ? item.archived : !item.archived)),
  )

  const publicCount = resolved.filter((item) => item.archived).length

  const togglePublic = (id, value) => {
    updateSubmission(id, { archived: value })
    toast({
      title: value ? 'Added to public archive' : 'Removed from public archive',
      description: value ? 'Visitors can now read this solution. User details stay hidden.' : 'Only your team can see this case now.',
      tone: value ? 'success' : 'info',
    })
  }

  return (
    <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="space-y-6">
      <PageTitle
        title="Problem archives"
        description={`Resolved cases that can help future visitors. ${publicCount} of ${resolved.length} are public — names and emails are never shown.`}
      />

      <motion.div variants={fadeUp} className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <FilterChips label="Category" options={categories} value={category} onChange={setCategory} />
        <SegmentedControl label="Visibility" options={VISIBILITY} value={visibility} onChange={setVisibility} size="sm" />
      </motion.div>

      <AnimatePresence mode="popLayout" initial={false}>
        {visible.length > 0 ? (
          <motion.div key="grid" layout className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {visible.map((item, index) => (
                <ArchiveCard
                  key={item.id}
                  item={item}
                  index={index}
                  onOpen={openSheet}
                  onTogglePublic={togglePublic}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div key="empty" className="rounded-2xl border border-line bg-surface">
            <EmptyState icon={Archive} title="No archived cases match" description="Try another category or search term." />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
