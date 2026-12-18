import { useId } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { spring } from '../../lib/motion'
import { cn } from '../../lib/cn'

/** Single-choice toggle group with a sliding selection pill. */
export default function SegmentedControl({ options, value, onChange, label, size = 'md', showCheck = false, className }) {
  const groupId = useId()
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn('inline-flex rounded-lg bg-surface-2 p-0.5', className)}
    >
      {options.map((option) => {
        const active = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={cn(
              'relative flex-1 rounded-md font-semibold whitespace-nowrap transition-colors outline-none',
              'focus-visible:ring-2 focus-visible:ring-brand/30',
              size === 'sm' ? 'h-7 px-2.5 text-xs' : 'h-8 px-3 text-[13px]',
              active ? 'text-ink' : 'text-ink-3 hover:text-ink-2',
            )}
          >
            {active && (
              <motion.span
                layoutId={`seg-${groupId}`}
                transition={spring}
                className="absolute inset-0 rounded-md bg-surface shadow-card ring-1 ring-line"
              />
            )}
            <span className="relative inline-flex items-center justify-center gap-1.5">
              {showCheck && active && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={spring}>
                  <Check className="size-3.5 text-brand-ink" strokeWidth={2.5} aria-hidden />
                </motion.span>
              )}
              {option.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
