import { useId } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'

/** Native checkbox for accessibility, with an animated drawn tick on top. */
export default function Checkbox({ checked, onChange, children, className }) {
  const id = useId()
  return (
    <label htmlFor={id} className={cn('group flex cursor-pointer items-center gap-2.5 text-[13px] text-ink-2', className)}>
      <span className="relative inline-flex size-[18px] shrink-0">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="peer absolute inset-0 cursor-pointer opacity-0"
        />
        <motion.span
          animate={{
            backgroundColor: checked ? 'var(--dsb-brand)' : 'var(--dsb-surface)',
            borderColor: checked ? 'var(--dsb-brand)' : 'var(--dsb-line-strong)',
          }}
          transition={{ duration: 0.15 }}
          className="pointer-events-none flex size-full items-center justify-center rounded-[5px] border peer-focus-visible:ring-2 peer-focus-visible:ring-brand/30"
        >
          <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
            <motion.path
              d="M2.5 6.2 5 8.5l4.5-5"
              fill="none"
              stroke="var(--dsb-on-brand)"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
              transition={{ duration: 0.2 }}
            />
          </svg>
        </motion.span>
      </span>
      {children}
    </label>
  )
}
