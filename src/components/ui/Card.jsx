import { motion } from 'framer-motion'
import { fadeUp } from '../../lib/motion'
import { cn } from '../../lib/cn'

/** Base surface. Animates in as part of any parent `stagger` sequence. */
export default function Card({ as = 'section', className, children, ...props }) {
  const Component = motion[as]
  return (
    <Component
      variants={fadeUp}
      className={cn('rounded-2xl border border-line bg-surface shadow-card', className)}
      {...props}
    >
      {children}
    </Component>
  )
}

export function CardHeader({ title, description, action, className }) {
  return (
    <div className={cn('flex items-start justify-between gap-4 px-5 pt-5', className)}>
      <div className="min-w-0">
        <h2 className="text-[15px] font-semibold tracking-tight text-ink">{title}</h2>
        {description && <p className="mt-0.5 text-[13px] text-ink-3">{description}</p>}
      </div>
      {action}
    </div>
  )
}
