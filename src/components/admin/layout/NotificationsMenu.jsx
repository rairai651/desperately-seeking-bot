import { useCallback, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Bell } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useClickOutside } from '../../../hooks/useClickOutside'
import { popover } from '../../../lib/motion'
import { cn } from '../../../lib/cn'

const dot = { amber: 'bg-amber', red: 'bg-red', green: 'bg-green' }

export default function NotificationsMenu({ items = [] }) {
  const [open, setOpen] = useState(false)
  const [seen, setSeen] = useState(false)
  const ref = useRef(null)
  const close = useCallback(() => setOpen(false), [])
  useClickOutside(ref, close, open)

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v)
          setSeen(true)
        }}
        aria-expanded={open}
        aria-label="Notifications"
        className={cn(
          'relative flex size-9 items-center justify-center rounded-lg text-ink-2 transition-colors hover:bg-surface-2 hover:text-ink',
          open && 'bg-surface-2 text-ink',
        )}
      >
        <Bell className="size-[18px]" />
        <AnimatePresence>
          {!seen && items.length > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute top-2 right-2 size-2 rounded-full bg-amber ring-2 ring-canvas"
            />
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            {...popover}
            style={{ transformOrigin: 'top right' }}
            className="absolute right-0 z-40 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-line bg-surface p-1.5 shadow-pop"
          >
            <p className="px-2.5 pt-1.5 pb-2 text-[13px] font-semibold text-ink">Notifications</p>
            <ul>
              {items.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0, transition: { delay: 0.04 * i } }}
                  className="flex gap-3 rounded-lg px-2.5 py-2.5 hover:bg-surface-2"
                >
                  <span className={cn('mt-1.5 size-1.5 shrink-0 rounded-full', dot[item.tone])} aria-hidden />
                  <div>
                    <p className="text-[13px] leading-snug text-ink">{item.text}</p>
                    <p className="mt-0.5 text-xs text-ink-3">{item.time}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
            <Link
              to="/admin/activity"
              onClick={close}
              className="mt-1 flex items-center justify-between rounded-lg border-t border-line px-2.5 py-2.5 text-[13px] font-semibold text-brand-ink hover:bg-surface-2"
            >
              View activity log
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
