import { useId } from 'react'
import { motion } from 'framer-motion'
import { spring } from '../../lib/motion'
import { cn } from '../../lib/cn'

/** On/off toggle. Pass `label` + optional `description` for a settings row. */
export default function Switch({ checked, onChange, label, description, disabled = false, className }) {
  const id = useId()
  const descId = useId()
  const control = (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label ? undefined : 'Toggle'}
      aria-describedby={description ? descId : undefined}
      disabled={disabled}
      onClick={(event) => {
        event.stopPropagation()
        onChange(!checked)
      }}
      className={cn(
        'relative inline-flex h-[22px] w-[38px] shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 outline-none',
        'focus-visible:ring-2 focus-visible:ring-brand/30 disabled:cursor-not-allowed disabled:opacity-50',
        checked ? 'justify-end bg-brand' : 'justify-start bg-line-strong',
      )}
    >
      <motion.span layout transition={spring} className="size-[18px] rounded-full bg-white shadow-sm" />
    </button>
  )

  if (!label) return control

  return (
    <div className={cn('flex items-start justify-between gap-6', className)}>
      <div className="min-w-0">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
        </label>
        {description && (
          <p id={descId} className="mt-0.5 text-[13px] text-ink-3">
            {description}
          </p>
        )}
      </div>
      {control}
    </div>
  )
}
