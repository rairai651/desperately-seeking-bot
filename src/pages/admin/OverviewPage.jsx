import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import PageHeader from '../../components/admin/overview/PageHeader'
import StatsStrip from '../../components/admin/overview/StatsStrip'
import ActivityChart from '../../components/admin/overview/ActivityChart'
import CategoryBreakdown from '../../components/admin/overview/CategoryBreakdown'
import SubmissionsCard from '../../components/admin/submissions/SubmissionsCard'
import { ReviewPanel } from '../../components/admin/review/ReviewPanel'
import { useToast } from '../../components/ui/toast/toastContext'
import { useAdmin } from '../../context/admin/adminContext'
import { CURRENT_ADMIN, OPEN_STATUSES, REVIEW_SLA_HOURS } from '../../constants/admin'
import { stagger } from '../../lib/motion'
import { hoursSince } from '../../lib/filters'

export default function OverviewPage() {
  const toast = useToast()
  const { data, submissions, counts, selected, isWide, sheetOpen, openCase, reviewProps, search, setSearch } = useAdmin()
  const [exporting, setExporting] = useState(false)

  const overdue = useMemo(
    () =>
      submissions.filter(
        (item) =>
          OPEN_STATUSES.includes(item.status) &&
          hoursSince(item.createdAt) > REVIEW_SLA_HOURS,
      ).length,
    [submissions],
  )

  const reviewNext = () => {
    const next = submissions.find((item) => item.status === 'pending' || item.status === 'ai_failed')
    if (next) {
      openCase(next.id)
    } else {
      toast({ title: 'Queue is clear', description: 'Every submission has been reviewed.', tone: 'info' })
    }
  }

  const exportReport = async () => {
    setExporting(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setExporting(false)
    toast({ title: 'Report is on its way', description: 'We’ll email you the CSV in a minute.' })
  }

  return (
    <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="space-y-6">
      <PageHeader
        name={CURRENT_ADMIN.name}
        waiting={counts.queue}
        overdue={overdue}
        onExport={exportReport}
        exporting={exporting}
        onReviewNext={reviewNext}
      />

      <StatsStrip items={data.kpis} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <ActivityChart data={data.activity} />
        <CategoryBreakdown items={data.categories} />
      </div>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <SubmissionsCard
          items={submissions}
          selectedId={isWide || sheetOpen ? selected?.id : null}
          onSelect={openCase}
          search={search}
          onClearSearch={() => setSearch('')}
        />
        {isWide && <ReviewPanel {...reviewProps} />}
      </div>
    </motion.div>
  )
}
