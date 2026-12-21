import { useId, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Card, { CardHeader } from '../../ui/Card'
import { useElementSize } from '../../../hooks/useElementSize'
import { ease } from '../../../lib/motion'

const HEIGHT = 220
const PAD = { top: 16, right: 12, bottom: 28, left: 34 }
const dayFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })

/** Single-series line: average seconds per AI analysis. Crosshair + tooltip on hover. */
export default function ResponseTimeChart({ points, target = 8 }) {
  const [ref, { width }] = useElementSize()
  const [hovered, setHovered] = useState(null)
  const gradientId = useId()

  const plotW = Math.max(0, width - PAD.left - PAD.right)
  const plotH = HEIGHT - PAD.top - PAD.bottom
  const yMax = 10
  const ticks = [0, 2.5, 5, 7.5, 10]

  const coords = useMemo(
    () =>
      points.map((p, i) => ({
        ...p,
        x: PAD.left + (points.length > 1 ? (i / (points.length - 1)) * plotW : 0),
        y: PAD.top + plotH - (p.value / yMax) * plotH,
      })),
    [points, plotW, plotH],
  )

  const line = coords.map((c, i) => `${i ? 'L' : 'M'}${c.x},${c.y}`).join(' ')
  const area = coords.length ? `${line} L${coords.at(-1).x},${PAD.top + plotH} L${coords[0].x},${PAD.top + plotH} Z` : ''
  const active = hovered != null ? coords[hovered] : null
  const latest = points.at(-1)?.value ?? 0
  const first = points[0]?.value ?? 0

  const onMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left - PAD.left
    const index = Math.round((x / plotW) * (points.length - 1))
    setHovered(Math.max(0, Math.min(points.length - 1, index)))
  }

  return (
    <Card className="flex flex-col">
      <CardHeader
        title="Average response time"
        description="Seconds per AI analysis, last 14 days"
        action={
          <div className="text-right">
            <p className="text-xl font-semibold tracking-tight text-ink tabular-nums">{latest.toFixed(1)} s</p>
            <p className="text-xs font-semibold text-green">{(first - latest).toFixed(1)} s faster</p>
          </div>
        }
      />
      <div ref={ref} className="relative mt-2 px-1 pb-3">
        {width > 0 && (
          <svg
            width={width}
            height={HEIGHT}
            role="img"
            aria-label={`Line chart of average AI response time, from ${first} seconds to ${latest} seconds`}
            onPointerMove={onMove}
            onPointerLeave={() => setHovered(null)}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="var(--dsb-chart-1)" stopOpacity="0.16" />
                <stop offset="100%" stopColor="var(--dsb-chart-1)" stopOpacity="0" />
              </linearGradient>
            </defs>

            {ticks.map((tick) => {
              const y = PAD.top + plotH - (tick / yMax) * plotH
              return (
                <g key={tick}>
                  <line x1={PAD.left} x2={width - PAD.right} y1={y} y2={y} stroke="var(--dsb-line)" strokeDasharray={tick ? '3 4' : undefined} />
                  <text x={PAD.left - 8} y={y} dy="0.32em" textAnchor="end" className="fill-ink-3 text-[11px] tabular-nums">
                    {tick}s
                  </text>
                </g>
              )
            })}

            {/* Target line, labelled directly */}
            <line
              x1={PAD.left}
              x2={width - PAD.right}
              y1={PAD.top + plotH - (target / yMax) * plotH}
              y2={PAD.top + plotH - (target / yMax) * plotH}
              stroke="var(--dsb-ink-3)"
              strokeDasharray="6 4"
            />
            <text
              x={width - PAD.right}
              y={PAD.top + plotH - (target / yMax) * plotH - 6}
              textAnchor="end"
              className="fill-ink-3 text-[11px]"
            >
              Target {target}s
            </text>

            <motion.path
              d={area}
              fill={`url(#${gradientId})`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            />
            <motion.path
              d={line}
              fill="none"
              stroke="var(--dsb-chart-1)"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, ease }}
            />

            {coords.map((c, i) => {
              const last = i === coords.length - 1
              // Every third day, plus the latest — skipping any label that would crowd it.
              const show = last || (i % 3 === 0 && coords.length - 1 - i >= 2)
              return show ? (
                <text
                  key={c.date}
                  x={c.x}
                  y={HEIGHT - 8}
                  textAnchor={last ? 'end' : i === 0 ? 'start' : 'middle'}
                  className="fill-ink-3 text-[11px]"
                >
                  {dayFmt.format(new Date(c.date))}
                </text>
              ) : null
            })}

            <AnimatePresence>
              {active && (
                <motion.g key="crosshair" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <motion.line
                    animate={{ x1: active.x, x2: active.x }}
                    transition={{ duration: 0.1 }}
                    y1={PAD.top}
                    y2={PAD.top + plotH}
                    stroke="var(--dsb-line-strong)"
                  />
                  <motion.circle
                    animate={{ cx: active.x, cy: active.y }}
                    transition={{ duration: 0.1 }}
                    r={5}
                    fill="var(--dsb-chart-1)"
                    stroke="var(--dsb-surface)"
                    strokeWidth={2}
                  />
                </motion.g>
              )}
            </AnimatePresence>
          </svg>
        )}

        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0, left: Math.min(Math.max(active.x, 70), width - 70) }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12 }}
              className="pointer-events-none absolute top-0 -translate-x-1/2 rounded-lg border border-line bg-surface px-3 py-2 text-xs shadow-pop"
              style={{ left: active.x }}
            >
              <p className="font-semibold text-ink">{dayFmt.format(new Date(active.date))}</p>
              <p className="mt-0.5 text-ink-2">
                <span className="font-semibold text-ink tabular-nums">{active.value.toFixed(1)} s</span> average
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <table className="sr-only">
        <caption>Average AI response time per day</caption>
        <tbody>
          {points.map((p) => (
            <tr key={p.date}>
              <th scope="row">{dayFmt.format(new Date(p.date))}</th>
              <td>{p.value} seconds</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}
