import { cn } from '../../lib/cn'

const tones = {
  neutral: 'bg-surface-2 text-ink-2',
  brand: 'bg-brand-soft text-brand-ink',
  amber: 'bg-amber-soft text-amber',
  green: 'bg-green-soft text-green',
  red: 'bg-red-soft text-red',
  blue: 'bg-blue-soft text-blue',
}

const dots = {
  neutral: 'bg-ink-3',
  brand: 'bg-brand-ink',
  amber: 'bg-amber',
  green: 'bg-green',
  red: 'bg-red',
  blue: 'bg-blue',
}

/** Small status pill. A dot + text label keeps meaning readable without colour. */
export default function Badge({ tone = 'neutral', dot = false, className, children }) {
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center gap-1.5 rounded-md px-2 text-xs font-semibold whitespace-nowrap',
        tones[tone],
        className,
      )}
    >
      {dot && <span className={cn('size-1.5 rounded-full', dots[tone])} aria-hidden />}
      {children}
    </span>
  )
}
