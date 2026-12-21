import { useId, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Card, { CardHeader } from '../../ui/Card'
import SegmentedControl from '../../ui/SegmentedControl'
import { useElementSize } from '../../../hooks/useElementSize'
import { CHART_RANGES } from '../../../constants/admin'
import { ease } from '../../../lib/motion'
import { formatNumber } from '../../../lib/format'

const HEIGHT = 232
const PAD = { top: 12, right: 4, bottom: 28, left: 32 }
const BAR_GAP = 2 // surface gap between paired bars
const RADIUS = 3

const SERIES = [
  { key: 'submitted', label: 'Submitted', color: 'var(--dsb-chart-1)' },
  { key: 'resolved', label: 'Resolved', color: 'var(--dsb-chart-2)' },
]

const dayFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric' })
const shortFmt = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' })
const longFmt = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })

/** Round tick step (1, 2, 2.5, 5 × 10ⁿ) so the axis reads 0 / 20 / 40 / 60 / 80. */
function niceStep(max, count) {
  const raw = max / count
  const magnitude = 10 ** Math.floor(Math.log10(raw))
  const nice = [1, 2, 2.5, 5, 10].find((n) => n * magnitude >= raw)
  return nice * magnitude
}

const TICK_COUNT = 4

export default function ActivityChart({ data }) {
  const [range, setRange] = useState(14)
  const [hovered, setHovered] = useState(null)
  const [ref, { width }] = useElementSize()
  const clipId = useId()

  const points = useMemo(() => data.slice(-range), [data, range])
  const totals = useMemo(() => {
    const submitted = points.reduce((sum, d) => sum + d.submitted, 0)
    const resolved = points.reduce((sum, d) => sum + d.resolved, 0)
    return { submitted, resolved, rate: submitted ? Math.round((resolved / submitted) * 100) : 0 }
  }, [points])

  const plotW = Math.max(0, width - PAD.left - PAD.right)
  const plotH = HEIGHT - PAD.top - PAD.bottom
  const tickStep = niceStep(Math.max(...points.map((d) => Math.max(d.submitted, d.resolved))), TICK_COUNT)
  const yMax = tickStep * TICK_COUNT
  const ticks = Array.from({ length: TICK_COUNT + 1 }, (_, i) => i * tickStep)

  const band = points.length ? plotW / points.length : 0
  const groupW = Math.min(band * 0.62, 34)
  const barW = Math.max(2, (groupW - BAR_GAP) / 2)
  const y = (v) => PAD.top + plotH - (v / yMax) * plotH
  const baseline = PAD.top + plotH
  const labelEvery = range <= 14 ? 1 : 5

  const active = hovered != null ? points[hovered] : null
  const tooltipLeft = hovered != null ? PAD.left + band * hovered + band / 2 : 0

  return (
    <Card className="flex flex-col">
      <CardHeader
        title="Submissions vs. resolved"
        description={`Last ${range} days`}
        action={
          <SegmentedControl
            label="Date range"
            size="sm"
            options={CHART_RANGES}
            value={range}
            onChange={(value) => {
              setHovered(null)
              setRange(value)
            }}
          />
        }
      />

      <div className="flex flex-wrap items-end gap-x-8 gap-y-3 px-5 pt-4">
        {SERIES.map((series) => (
          <div key={series.key}>
            <p className="flex items-center gap-2 text-xs font-medium text-ink-2">
              <span className="size-2.5 rounded-[3px]" style={{ background: series.color }} aria-hidden />
              {series.label}
            </p>
            <motion.p
              key={`${series.key}-${range}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 text-xl font-semibold tracking-tight text-ink tabular-nums"
            >
              {formatNumber(totals[series.key])}
            </motion.p>
          </div>
        ))}
        <div className="ml-auto text-right">
          <p className="text-xs font-medium text-ink-2">Resolution rate</p>
          <motion.p
            key={`rate-${range}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-1 text-xl font-semibold tracking-tight text-ink tabular-nums"
          >
            {totals.rate}%
          </motion.p>
        </div>
      </div>

      <div ref={ref} className="relative mt-2 px-1 pb-3" onPointerLeave={() => setHovered(null)}>
        {width > 0 && (
          <svg width={width} height={HEIGHT} role="img" aria-label={`Bar chart of daily submissions and resolutions over the last ${range} days`}>
            <defs>
              <clipPath id={clipId}>
                <rect x={0} y={0} width={width} height={baseline} />
              </clipPath>
            </defs>

            {/* Recessive grid */}
            {ticks.map((tick) => (
              <g key={tick}>
                <line
                  x1={PAD.left}
                  x2={width - PAD.right}
                  y1={y(tick)}
                  y2={y(tick)}
                  stroke="var(--dsb-line)"
                  strokeDasharray={tick === 0 ? undefined : '3 4'}
                />
                <text x={PAD.left - 8} y={y(tick)} dy="0.32em" textAnchor="end" className="fill-ink-3 text-[11px] tabular-nums">
                  {tick}
                </text>
              </g>
            ))}

            {/* Hover column */}
            <AnimatePresence>
              {hovered != null && (
                <motion.rect
                  key="hover"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, x: PAD.left + band * hovered + 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  y={PAD.top}
                  width={Math.max(0, band - 2)}
                  height={plotH}
                  rx={6}
                  fill="var(--dsb-surface-2)"
                />
              )}
            </AnimatePresence>

            {/* Bars — clipped at the baseline so only the data-end is rounded */}
            <g clipPath={`url(#${clipId})`}>
              {points.map((d, i) => {
                const gx = PAD.left + band * i + (band - groupW) / 2
                return SERIES.map((series, s) => {
                  const h = (d[series.key] / yMax) * plotH
                  return (
                    <motion.rect
                      key={`${d.date}-${series.key}`}
                      x={gx + s * (barW + BAR_GAP)}
                      width={barW}
                      rx={RADIUS}
                      fill={series.color}
                      initial={{ y: baseline, height: 0 }}
                      animate={{
                        y: baseline - h,
                        height: h + RADIUS,
                        opacity: hovered == null || hovered === i ? 1 : 0.45,
                      }}
                      transition={{
                        y: { duration: 0.7, ease, delay: i * 0.025 },
                        height: { duration: 0.7, ease, delay: i * 0.025 },
                        opacity: { duration: 0.15 },
                      }}
                    />
                  )
                })
              })}
            </g>

            {/* X labels */}
            {points.map((d, i) =>
              i % labelEvery === 0 || i === points.length - 1 ? (
                <text
                  key={d.date}
                  x={PAD.left + band * i + band / 2}
                  y={HEIGHT - 8}
                  textAnchor="middle"
                  className={hovered === i ? 'fill-ink text-[11px] font-semibold' : 'fill-ink-3 text-[11px]'}
                >
                  {range === 7 ? shortFmt.format(new Date(d.date)) : dayFmt.format(new Date(d.date))}
                </text>
              ) : null,
            )}

            {/* Hit targets: full-height columns, larger than the marks */}
            {points.map((d, i) => (
              <rect
                key={`hit-${d.date}`}
                x={PAD.left + band * i}
                y={PAD.top}
                width={band}
                height={plotH + PAD.bottom}
                fill="transparent"
                onPointerEnter={() => setHovered(i)}
              />
            ))}
          </svg>
        )}

        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0, left: tooltipLeft }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease }}
              className="pointer-events-none absolute top-0 z-10 w-44 -translate-x-1/2 rounded-xl border border-line bg-surface p-3 shadow-pop"
              style={{ left: tooltipLeft }}
            >
              <p className="text-xs font-semibold text-ink">{longFmt.format(new Date(active.date))}</p>
              <dl className="mt-2 space-y-1.5">
                {SERIES.map((series) => (
                  <div key={series.key} className="flex items-center justify-between text-xs">
                    <dt className="flex items-center gap-2 text-ink-2">
                      <span className="size-2 rounded-[2px]" style={{ background: series.color }} aria-hidden />
                      {series.label}
                    </dt>
                    <dd className="font-semibold text-ink tabular-nums">{active[series.key]}</dd>
                  </div>
                ))}
                <div className="flex items-center justify-between border-t border-line pt-1.5 text-xs">
                  <dt className="text-ink-3">Resolved share</dt>
                  <dd className="font-semibold text-ink tabular-nums">
                    {Math.round((active.resolved / active.submitted) * 100)}%
                  </dd>
                </div>
              </dl>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Table view for screen readers */}
      <table className="sr-only">
        <caption>Daily submissions and resolutions, last {range} days</caption>
        <thead>
          <tr>
            <th scope="col">Date</th>
            <th scope="col">Submitted</th>
            <th scope="col">Resolved</th>
          </tr>
        </thead>
        <tbody>
          {points.map((d) => (
            <tr key={d.date}>
              <th scope="row">{shortFmt.format(new Date(d.date))}</th>
              <td>{d.submitted}</td>
              <td>{d.resolved}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}
