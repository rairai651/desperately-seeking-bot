import { motion } from 'framer-motion'

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center px-6 py-16 text-center"
    >
      <span className="flex size-11 items-center justify-center rounded-xl bg-surface-2 text-ink-3">
        <Icon className="size-5" aria-hidden />
      </span>
      <p className="mt-3 text-sm font-semibold text-ink">{title}</p>
      {description && <p className="mt-1 max-w-xs text-[13px] text-ink-3">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </motion.div>
  )
}
