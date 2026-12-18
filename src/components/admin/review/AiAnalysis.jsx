import { AnimatePresence, motion } from 'framer-motion'
import { RotateCw, TriangleAlert } from 'lucide-react'
import Button from '../../ui/Button'
import Skeleton from '../../ui/Skeleton'
import { ease } from '../../../lib/motion'
import { cn } from '../../../lib/cn'

const CONFIDENCE = { low: 1, medium: 2, high: 3 }

function ConfidenceMeter({ level }) {
  const filled = CONFIDENCE[level] ?? 0
  return (
    <span className="flex items-center gap-2 text-xs text-ink-3">
      <span className="flex gap-0.5" aria-hidden>
        {[1, 2, 3].map((n) => (
          <motion.span
            key={n}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 0.2 + n * 0.08, duration: 0.3, ease }}
            className={cn('h-3 w-1 origin-bottom rounded-full', n <= filled ? 'bg-brand-ink' : 'bg-line-strong')}
          />
        ))}
      </span>
      <span>{level[0].toUpperCase() + level.slice(1)} confidence</span>
    </span>
  )
}

export default function AiAnalysis({ ai, analysing, onRerun }) {
  return (
    <section aria-label="AI initial analysis" className="rounded-xl border border-line bg-surface-2/60">
      <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
        <p className="text-[11px] font-semibold tracking-[0.08em] text-ink-2 uppercase">AI initial analysis</p>
        {ai.state === 'complete' && !analysing && <ConfidenceMeter level={ai.confidence} />}
      </header>

      <AnimatePresence mode="wait" initial={false}>
        {analysing ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2.5 p-4"
            role="status"
          >
            <p className="text-xs font-medium text-ink-3">Analysing the submission…</p>
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-11/12" />
            <Skeleton className="h-3 w-3/4" />
          </motion.div>
        ) : ai.state === 'failed' ? (
          <motion.div
            key="failed"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-start gap-3 p-4"
          >
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-red-soft text-red">
              <TriangleAlert className="size-4" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink">The AI couldn’t analyse this case</p>
              <p className="mt-0.5 text-[13px] text-ink-2">{ai.error}</p>
              <Button size="sm" icon={RotateCw} className="mt-3" onClick={onRerun}>
                Run analysis again
              </Button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="complete"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease }}
            className="space-y-4 p-4"
          >
            <p className="text-sm leading-relaxed text-ink">{ai.summary}</p>

            <div>
              <p className="mb-2 text-xs font-semibold text-ink-2">Likely causes</p>
              <ul className="space-y-1.5">
                {ai.causes.map((cause) => (
                  <li key={cause.label} className="flex items-center justify-between gap-3 text-[13px]">
                    <span className="text-ink">{cause.label}</span>
                    <span
                      className={cn(
                        'shrink-0 text-xs font-semibold',
                        cause.likelihood === 'High' ? 'text-ink' : 'text-ink-3',
                      )}
                    >
                      {cause.likelihood}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-ink-2">Suggested steps</p>
              <ol className="space-y-1.5">
                {ai.steps.map((step, i) => (
                  <li key={step} className="flex gap-2.5 text-[13px] text-ink">
                    <span className="mt-px flex size-[18px] shrink-0 items-center justify-center rounded-full bg-surface text-[10px] font-semibold text-ink-2 ring-1 ring-line">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
