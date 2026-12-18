import { motion } from 'framer-motion'
import { CloudOff, RotateCw } from 'lucide-react'
import Button from '../../ui/Button'
import { ease } from '../../../lib/motion'

export default function DashboardError({ message, onRetry }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease } }}
      exit={{ opacity: 0 }}
      role="alert"
      className="mx-auto mt-16 flex max-w-md flex-col items-center rounded-2xl border border-line bg-surface px-8 py-12 text-center shadow-card"
    >
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 300, damping: 20 }}
        className="flex size-12 items-center justify-center rounded-xl bg-red-soft text-red"
      >
        <CloudOff className="size-5" aria-hidden />
      </motion.span>
      <h2 className="mt-4 text-base font-semibold text-ink">Dashboard didn’t load</h2>
      <p className="mt-1.5 text-sm text-ink-2">{message}</p>
      <p className="mt-1 text-[13px] text-ink-3">No submission data was lost.</p>
      <Button variant="primary" icon={RotateCw} className="mt-6" onClick={onRetry}>
        Try again
      </Button>
    </motion.div>
  )
}
