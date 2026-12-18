import { motion } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import Button from '../../ui/Button'
import { fadeUp, stagger } from '../../../lib/motion'
import { formatLongDate, greeting } from '../../../lib/format'

export default function PageHeader({ name, waiting, overdue, onExport, onReviewNext, exporting }) {
  const firstName = name.split(' ')[0]
  return (
    <motion.div
      variants={stagger(0.06)}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        <motion.p variants={fadeUp} className="text-[13px] font-medium text-ink-3">
          {formatLongDate()}
        </motion.p>
        <motion.h1 variants={fadeUp} className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">
          {greeting()}, {firstName}
        </motion.h1>
        <motion.p variants={fadeUp} className="mt-1.5 max-w-xl text-sm text-ink-2">
          <span className="font-semibold text-ink">{waiting} cases</span> are waiting for review
          {overdue > 0 && (
            <>
              {' '}— <span className="text-amber">{overdue} have waited more than a day</span>
            </>
          )}
          .
        </motion.p>
      </div>
      <motion.div variants={fadeUp} className="flex gap-2">
        <Button icon={Download} onClick={onExport} loading={exporting}>
          Export
        </Button>
        <Button variant="primary" iconRight={ArrowRight} onClick={onReviewNext}>
          Review next case
        </Button>
      </motion.div>
    </motion.div>
  )
}
