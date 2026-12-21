import { AnimatePresence, motion } from 'framer-motion'
import Badge from '../../ui/Badge'
import { STATUS } from '../../../constants/admin'

/** Status pill that cross-fades when the status changes. */
export default function StatusBadge({ status }) {
  const meta = STATUS[status] ?? { label: status, tone: 'neutral' }
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={status}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        transition={{ duration: 0.16 }}
        className="inline-flex"
      >
        <Badge tone={meta.tone} dot>
          {meta.label}
        </Badge>
      </motion.span>
    </AnimatePresence>
  )
}
