import { useId } from 'react'
import { cn } from '../../lib/cn'

export default function TextField({ label, hint, error, className, inputClassName, ...props }) {
  const id = useId()
  const hintId = useId()
  return (
    <div className={className}>
      {label && (
        <label htmlFor={id} className="mb-1.5 block text-[13px] font-medium text-ink-2">
          {label}
        </label>
      )}
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={hint || error ? hintId : undefined}
        className={cn(
          'h-10 w-full rounded-lg border bg-surface px-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-3',
          'focus:ring-2 focus:ring-brand/20 disabled:bg-surface-2 disabled:text-ink-3',
          error ? 'border-red' : 'border-line hover:border-line-strong focus:border-line-strong',
          inputClassName,
        )}
        {...props}
      />
      {(hint || error) && (
        <p id={hintId} className={cn('mt-1.5 text-xs', error ? 'font-medium text-red' : 'text-ink-3')}>
          {error || hint}
        </p>
      )}
    </div>
  )
}
