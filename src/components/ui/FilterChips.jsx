import { useId } from 'react'
import { motion } from 'framer-motion'
import { spring } from '../../lib/motion'
import { cn } from '../../lib/cn'

/** Pill filters with a sliding active background. Options: { value, label, count? }. */
export default function FilterChips({ options, value, onChange, label, className }) {
  const id = useId()
  return (
    <div role="radiogroup" aria-label={label} className={cn('flex flex-wrap gap-1.5', className)}>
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
              'relative h-8 rounded-full px-3.5 text-[13px] font-semibold transition-colors outline-none',
              'focus-visible:ring-2 focus-visible:ring-brand/30',
              active ? 'text-on-brand' : 'border border-line bg-surface text-ink-2 hover:border-line-strong hover:text-ink',
            )}
          >
            {active && (
              <motion.span layoutId={`chip-${id}`} transition={spring} className="absolute inset-0 rounded-full bg-brand" />
            )}
            <span className="relative flex items-center gap-1.5">
              {option.label}
              {option.count != null && (
                <span className={cn('text-[11px] tabular-nums', active ? 'opacity-80' : 'text-ink-3')}>
                  {option.count}
                </span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}
