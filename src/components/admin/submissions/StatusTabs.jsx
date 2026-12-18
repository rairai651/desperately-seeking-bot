import { motion } from 'framer-motion'
import { STATUS_TABS } from '../../../constants/admin'
import { spring } from '../../../lib/motion'
import { cn } from '../../../lib/cn'

export default function StatusTabs({ value, onChange, counts }) {
  return (
    <div role="tablist" aria-label="Filter by status" className="-mb-px flex gap-5 overflow-x-auto overflow-y-hidden px-5 [scrollbar-width:none]">
      {STATUS_TABS.map((tab) => {
        const active = tab.value === value
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.value)}
            className={cn(
              'relative flex h-10 shrink-0 items-center gap-1.5 text-[13px] font-semibold transition-colors outline-none',
              'focus-visible:text-ink',
              active ? 'text-ink' : 'text-ink-3 hover:text-ink-2',
            )}
          >
            {tab.label}
            <span
              className={cn(
                'rounded-md px-1.5 py-px text-[11px] tabular-nums transition-colors',
                active ? 'bg-brand-soft text-brand-ink' : 'bg-surface-2 text-ink-3',
              )}
            >
              {counts[tab.value] ?? 0}
            </span>
            {active && (
              <motion.span
                layoutId="status-tab-underline"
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
