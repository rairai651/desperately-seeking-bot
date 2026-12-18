import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Clock } from 'lucide-react'
import AnimatedNumber from '../../ui/AnimatedNumber'
import { fadeUp } from '../../../lib/motion'
import { cn } from '../../../lib/cn'

// `trend` says whether the change is good (up) or bad (down); the arrow follows the sign of the delta.
const trendStyle = {
  up: { className: 'text-green' },
  down: { className: 'text-red' },
  warn: { className: 'text-amber', Icon: Clock },
  neutral: { className: 'text-ink-3', Icon: null },
}

function arrowFor(delta) {
  if (/^[−-]/.test(delta)) return ArrowDownRight
  if (/^\+/.test(delta)) return ArrowUpRight
  return null
}

// Spans keep the hairline grid tidy at every breakpoint (2 → 3 → 5 columns).
const spans = ['', '', '', '', 'col-span-2 sm:col-span-2 xl:col-span-1']

/**
 * One strip with hairline dividers instead of five floating cards —
 * calmer, denser, and easier to scan.
 */
export default function StatsStrip({ items }) {
  return (
    <motion.section
      variants={fadeUp}
      aria-label="Key metrics"
      className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-card sm:grid-cols-3 xl:grid-cols-5"
    >
      {items.map((item, i) => {
        const style = trendStyle[item.trend] ?? trendStyle.neutral
        const { className } = style
        const Icon = 'Icon' in style ? style.Icon : arrowFor(item.delta)
        return (
          <motion.div
            key={item.id}
            whileHover={{ backgroundColor: 'var(--dsb-surface-2)' }}
            transition={{ duration: 0.15 }}
            className={cn('bg-surface px-5 py-4', spans[i])}
          >
            <p className="text-[13px] font-medium text-ink-2">{item.label}</p>
            <p className="mt-2 text-[28px] leading-none font-semibold tracking-tight text-ink tabular-nums">
              <AnimatedNumber value={item.value} decimals={item.decimals} />
              {item.suffix && <span className="ml-0.5 text-xl text-ink-2">{item.suffix}</span>}
            </p>
            <p className="mt-2.5 flex items-center gap-1 text-xs">
              <span className={cn('inline-flex items-center gap-0.5 font-semibold', className)}>
                {Icon && <Icon className="size-3.5" strokeWidth={2.2} aria-hidden />}
                {item.delta}
              </span>
              {item.hint && <span className="text-ink-3">{item.hint}</span>}
            </p>
          </motion.div>
        )
      })}
    </motion.section>
  )
}
