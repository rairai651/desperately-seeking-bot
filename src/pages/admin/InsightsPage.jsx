import { motion } from 'framer-motion'
import { ArrowRight, CircleCheck, TriangleAlert } from 'lucide-react'
import Card, { CardHeader } from '../../components/ui/Card'
import PageTitle from '../../components/admin/shared/PageTitle'
import StatsStrip from '../../components/admin/overview/StatsStrip'
import AccuracyByCategory from '../../components/admin/insights/AccuracyByCategory'
import ResponseTimeChart from '../../components/admin/insights/ResponseTimeChart'
import { useAdmin } from '../../context/admin/adminContext'
import { ease, stagger } from '../../lib/motion'
import { formatNumber, timeAgo } from '../../lib/format'

export default function InsightsPage() {
  const { data, submissions, openSheet } = useAdmin()
  const { insights } = data
  const failures = submissions.filter((item) => item.ai.state === 'failed')
  const maxCause = Math.max(...insights.topCauses.map((c) => c.count))

  return (
    <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="space-y-6">
      <PageTitle
        title="AI insights"
        description={`How well the AI's initial analysis holds up under human review — based on ${formatNumber(insights.ratedCount)} rated cases this month.`}
      />

      <StatsStrip items={insights.kpis} />

      <div className="grid gap-6 xl:grid-cols-2">
        <AccuracyByCategory rows={insights.accuracyByCategory} />
        <ResponseTimeChart points={insights.responseTimes} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader title="Needs attention" description="Cases where the AI could not produce an analysis" />
          <div className="flex-1 p-5 pt-4">
            {failures.length ? (
              <ul className="space-y-2">
                {failures.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: 0.2 + i * 0.06, duration: 0.3, ease } }}
                  >
                    <button
                      type="button"
                      onClick={() => openSheet(item.id)}
                      className="group flex w-full items-center gap-3 rounded-xl border border-line px-3.5 py-3 text-left transition-colors hover:border-line-strong hover:bg-surface-2/60"
                    >
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-red-soft text-red">
                        <TriangleAlert className="size-4" aria-hidden />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[13px] font-semibold text-ink">{item.title}</p>
                        <p className="truncate text-xs text-ink-3">
                          {item.id} · {item.ai.error} · {timeAgo(item.createdAt)}
                        </p>
                      </div>
                      <ArrowRight className="size-4 text-ink-3 transition-transform group-hover:translate-x-0.5" aria-hidden />
                    </button>
                  </motion.li>
                ))}
              </ul>
            ) : (
              <p className="flex items-center gap-2 rounded-xl bg-green-soft px-4 py-3 text-[13px] font-medium text-green">
                <CircleCheck className="size-4" aria-hidden />
                No failed analyses right now.
              </p>
            )}
          </div>
        </Card>

        <Card className="flex flex-col">
          <CardHeader title="Most common root causes" description="What the AI identified most often this month" />
          <ol className="flex-1 space-y-3.5 p-5 pt-4">
            {insights.topCauses.map((cause, i) => (
              <li key={cause.label} className="grid grid-cols-[20px_minmax(0,1fr)_40px] items-center gap-3">
                <span className="text-xs font-semibold text-ink-3 tabular-nums">{i + 1}</span>
                <div>
                  <p className="truncate text-[13px] font-medium text-ink">{cause.label}</p>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2">
                    <motion.div
                      className="h-full rounded-full bg-chart-1"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(cause.count / maxCause) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.07 }}
                    />
                  </div>
                </div>
                <span className="text-right text-[13px] font-semibold text-ink tabular-nums">{cause.count}</span>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </motion.div>
  )
}
