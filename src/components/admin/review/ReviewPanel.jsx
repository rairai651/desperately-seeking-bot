import { AnimatePresence, motion } from 'framer-motion'
import { MousePointerClick } from 'lucide-react'
import ReviewContent from './ReviewContent'
import Drawer from '../../ui/Drawer'
import { fadeUp, swap } from '../../../lib/motion'

function EmptyReview() {
  return (
    <div className="flex flex-col items-center px-6 py-20 text-center">
      <span className="flex size-11 items-center justify-center rounded-xl bg-surface-2 text-ink-3">
        <MousePointerClick className="size-5" aria-hidden />
      </span>
      <p className="mt-3 text-sm font-semibold text-ink">Select a submission</p>
      <p className="mt-1 max-w-[16rem] text-[13px] text-ink-3">
        Choose a case from the list to read the AI analysis and publish a decision.
      </p>
    </div>
  )
}

/** Sticky side panel on wide screens. */
export function ReviewPanel({ item, ...props }) {
  return (
    <motion.aside
      variants={fadeUp}
      aria-label="Case review"
      className="rounded-2xl border border-line bg-surface shadow-card xl:sticky xl:top-24 xl:max-h-[calc(100vh-7rem)] xl:overflow-y-auto dsb-scroll"
    >
      <div className="p-5">
        <AnimatePresence mode="wait" initial={false}>
          {item ? (
            <motion.div key={item.id} {...swap}>
              <ReviewContent item={item} {...props} />
            </motion.div>
          ) : (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <EmptyReview />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  )
}

/** Slide-over sheet for opening a case from any page. */
export function ReviewSheet({ open, item, onClose, ...props }) {
  return (
    <Drawer open={open && Boolean(item)} onClose={onClose} label={item ? `Review ${item.id}` : 'Review'}>
      {item && (
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={item.id} {...swap}>
            <ReviewContent item={item} onClose={onClose} {...props} />
          </motion.div>
        </AnimatePresence>
      )}
    </Drawer>
  )
}
