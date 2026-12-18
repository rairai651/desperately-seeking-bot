import { useId } from 'react'
import { motion } from 'framer-motion'
import { spring } from '../../lib/motion'
import { cn } from '../../lib/cn'

/** Underlined tab bar with a sliding indicator. Options: { value, label, count? }. */
export default function Tabs({ options, value, onChange, label, className }) {
  const id = useId()
  return (
    <div
      role="tablist"
      aria-label={label}
      className={cn('-mb-px flex gap-5 overflow-x-auto overflow-y-hidden [scrollbar-width:none]', className)}
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'relative flex h-10 shrink-0 items-center gap-1.5 text-[13px] font-semibold transition-colors outline-none',
              active ? 'text-ink' : 'text-ink-3 hover:text-ink-2',
            )}
          >
            {option.label}
            {option.count != null && (
              <span
                className={cn(
                  'rounded-md px-1.5 py-px text-[11px] tabular-nums transition-colors',
                  active ? 'bg-brand-soft text-brand-ink' : 'bg-surface-2 text-ink-3',
                )}
              >
                {option.count}
              </span>
            )}
            {active && (
              <motion.span
                layoutId={`tabs-${id}`}
                transition={spring}
                className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-brand"
              />
            )}
          </button>
        )
      })}
    </div>
  )
}
