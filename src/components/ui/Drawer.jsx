import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ease } from '../../lib/motion'
import { cn } from '../../lib/cn'

/** Right-hand slide-over with backdrop. Closes on Escape or backdrop click. */
export default function Drawer({ open, onClose, label, className, children }) {
  useEffect(() => {
    if (!open) return
    const onKey = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-ink/30 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={{ x: '100%' }}
            animate={{ x: 0, transition: { duration: 0.4, ease } }}
            exit={{ x: '100%', transition: { duration: 0.28, ease } }}
            className={cn(
              'absolute inset-y-0 right-0 w-full max-w-lg overflow-y-auto border-l border-line bg-surface p-5 shadow-pop dsb-scroll sm:p-6',
              className,
            )}
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
