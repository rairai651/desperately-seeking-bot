import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Card, { CardHeader } from '../../ui/Card'
import { ease } from '../../../lib/motion'

// Quality states use the reserved status colours, always paired with a legend and text labels.
const SEGMENTS = [
  { key: 'correct', label: 'Correct', color: 'var(--dsb-green)' },
  { key: 'partial', label: 'Partially', color: 'var(--dsb-amber)' },
  { key: 'incorrect', label: 'Incorrect', color: 'var(--dsb-red)' },
]

/** 100% stacked bars: how reviewers rated the AI per category. */
export default function AccuracyByCategory({ rows }) {
  const [hovered, setHovered] = useState(null)

  return (
    <Card className="flex flex-col">
      <CardHeader title="Accuracy by category" description="How reviewers rated the AI's initial analysis" />

      <ul className="mt-4 flex items-center gap-4 px-5 text-xs text-ink-2" aria-label="Legend">
        {SEGMENTS.map((segment) => (
          <li key={segment.key} className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-[3px]" style={{ background: segment.color }} aria-hidden />
            {segment.label}
          </li>
        ))}
      </ul>

      <ul className="flex flex-1 flex-col justify-center gap-4 px-5 pt-5 pb-6">
        {rows.map((row, i) => (
          <li key={row.label} onPointerLeave={() => setHovered(null)}>
            <div className="flex items-baseline justify-between text-[13px]">
              <span className="font-medium text-ink">{row.label}</span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={hovered?.row === row.label ? hovered.key : 'default'}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.12 }}
                  className="text-ink-3 tabular-nums"
                >
                  {hovered?.row === row.label ? (
                    <>
                      {SEGMENTS.find((s) => s.key === hovered.key).label}{' '}
                      <span className="font-semibold text-ink">{row[hovered.key]}%</span>
                    </>
                  ) : (
                    <>
                      <span className="font-semibold text-ink">{row.correct}%</span> correct
                    </>
                  )}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="mt-2 flex h-2.5 gap-[2px] overflow-hidden rounded-full" role="img" aria-label={`${row.label}: ${row.correct}% correct, ${row.partial}% partially, ${row.incorrect}% incorrect`}>
              {SEGMENTS.map((segment, s) => (
                <motion.span
                  key={segment.key}
                  onPointerEnter={() => setHovered({ row: row.label, key: segment.key })}
                  className="h-full first:rounded-l-full last:rounded-r-full"
                  style={{ background: segment.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${row[segment.key]}%` }}
                  viewport={{ once: true }}
                  animate={{ opacity: hovered && hovered.row === row.label && hovered.key !== segment.key ? 0.45 : 1 }}
                  transition={{ width: { duration: 0.8, ease, delay: 0.1 + i * 0.06 + s * 0.08 }, opacity: { duration: 0.15 } }}
                />
              ))}
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
