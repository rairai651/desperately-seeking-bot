import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import SidebarContent from './SidebarContent'
import { ease } from '../../../lib/motion'

/** Fixed rail on large screens, slide-in drawer below `lg`. */
export default function Sidebar({ open, onClose, counts, health }) {
  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-line bg-canvas lg:block">
        <SidebarContent counts={counts} health={health} />
      </aside>

      <AnimatePresence>
        {open && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
            />
            <motion.aside
              className="absolute inset-y-0 left-0 w-72 max-w-[85vw] border-r border-line bg-canvas shadow-pop"
              initial={{ x: '-100%' }}
              animate={{ x: 0, transition: { duration: 0.35, ease } }}
              exit={{ x: '-100%', transition: { duration: 0.25, ease } }}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
            >
              <button
                type="button"
                onClick={onClose}
                className="absolute top-5 right-3 rounded-lg p-1.5 text-ink-3 hover:bg-surface-2 hover:text-ink"
                aria-label="Close navigation"
              >
                <X className="size-4" />
              </button>
              <SidebarContent counts={counts} onNavigate={onClose} health={health} layoutGroup="drawer" />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
