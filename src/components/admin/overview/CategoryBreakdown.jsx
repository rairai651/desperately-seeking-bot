import { motion } from 'framer-motion'
import Card, { CardHeader } from '../../ui/Card'
import { ease } from '../../../lib/motion'
import { formatNumber } from '../../../lib/format'

/** Share of submissions per category — one hue, length carries the magnitude. */
export default function CategoryBreakdown({ items }) {
  const max = Math.max(...items.map((item) => item.share))
  const total = items.reduce((sum, item) => sum + item.count, 0)

  return (
    <Card className="flex flex-col">
      <CardHeader title="By category" description={`${formatNumber(total)} submissions this month`} />
      <ul className="flex flex-1 flex-col justify-center gap-4 px-5 pt-5 pb-6">
        {items.map((item, i) => (
          <li key={item.label}>
            <div className="flex items-baseline justify-between gap-3 text-[13px]">
              <span className="font-medium text-ink">{item.label}</span>
              <span className="text-ink-3 tabular-nums">
                {formatNumber(item.count)}
                <span className="ml-2 inline-block w-9 text-right font-semibold text-ink">{item.share}%</span>
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
              <motion.div
                className="h-full rounded-full bg-chart-1"
                initial={{ width: 0 }}
                whileInView={{ width: `${(item.share / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease, delay: 0.15 + i * 0.07 }}
              />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
