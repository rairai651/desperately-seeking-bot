import { motion } from 'framer-motion'
import { fadeUp, stagger } from '../../../lib/motion'

/** Standard page heading for admin sub-pages. */
export default function PageTitle({ title, description, actions }) {
  return (
    <motion.div
      variants={stagger(0.06)}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
    >
      <div>
        <motion.h1 variants={fadeUp} className="text-2xl font-semibold tracking-tight text-ink">
          {title}
        </motion.h1>
        {description && (
          <motion.p variants={fadeUp} className="mt-1.5 max-w-2xl text-sm text-ink-2">
            {description}
          </motion.p>
        )}
      </div>
      {actions && (
        <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
          {actions}
        </motion.div>
      )}
    </motion.div>
  )
}
