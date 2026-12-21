import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import BrandMark from './BrandMark'
import Avatar from '../../ui/Avatar'
import { CURRENT_ADMIN, NAV_SECTIONS } from '../../../constants/admin'
import { fadeUp, spring, stagger } from '../../../lib/motion'
import { formatNumber } from '../../../lib/format'
import { cn } from '../../../lib/cn'

export default function SidebarContent({ counts = {}, onNavigate, health, layoutGroup = 'nav' }) {
  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pt-5 pb-6">
        <BrandMark />
      </div>

      <motion.nav
        variants={stagger(0.035, 0.1)}
        initial="hidden"
        animate="show"
        className="flex-1 space-y-6 overflow-y-auto px-3 dsb-scroll"
        aria-label="Admin"
      >
        {NAV_SECTIONS.map((section) => (
          <div key={section.title}>
            <p className="px-3 pb-2 text-[11px] font-semibold tracking-[0.08em] text-ink-3 uppercase">
              {section.title}
            </p>
            <ul className="space-y-0.5">
              {section.items.map(({ id, label, icon: Icon, path, countKey, highlight }) => {
                const count = countKey ? counts[countKey] : undefined
                return (
                  <motion.li key={id} variants={fadeUp}>
                    <NavLink
                      to={path}
                      end={path === '/admin'}
                      onClick={onNavigate}
                      className={({ isActive }) =>
                        cn(
                          'group relative flex h-9 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors outline-none',
                          'focus-visible:ring-2 focus-visible:ring-brand/30',
                          isActive ? 'text-ink' : 'text-ink-2 hover:bg-surface-2/70 hover:text-ink',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {isActive && (
                            <motion.span
                              layoutId={`${layoutGroup}-active`}
                              transition={spring}
                              className="absolute inset-0 rounded-lg bg-surface shadow-card ring-1 ring-line"
                            />
                          )}
                          <Icon
                            className={cn('relative size-[17px] transition-colors', isActive ? 'text-brand-ink' : 'text-ink-3 group-hover:text-ink-2')}
                            strokeWidth={1.8}
                            aria-hidden
                          />
                          <span className="relative flex-1 text-left">{label}</span>
                          {count > 0 && (
                            <span
                              className={cn(
                                'relative rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums',
                                highlight ? 'bg-amber-soft text-amber' : 'text-ink-3',
                              )}
                            >
                              {formatNumber(count)}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  </motion.li>
                )
              })}
            </ul>
          </div>
        ))}
      </motion.nav>

      <div className="space-y-3 p-3">
        {health && (
          <div className="rounded-xl border border-line bg-surface px-3.5 py-3">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
              <span className="relative flex size-2">
                <motion.span
                  className="absolute inset-0 rounded-full bg-green"
                  animate={{ scale: [1, 2.2], opacity: [0.5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                />
                <span className="relative size-2 rounded-full bg-green" />
              </span>
              AI service operational
            </div>
            <p className="mt-1 text-xs text-ink-3">
              Avg. {health.avgResponse} · {health.successRate} success today
            </p>
          </div>
        )}

        <div className="flex items-center gap-3 rounded-xl px-2 py-1.5">
          <Avatar name={CURRENT_ADMIN.name} size="sm" />
          <div className="min-w-0 flex-1 leading-tight">
            <p className="truncate text-sm font-semibold text-ink">{CURRENT_ADMIN.name}</p>
            <p className="truncate text-xs text-ink-3">{CURRENT_ADMIN.role}</p>
          </div>
          <button
            type="button"
            className="rounded-lg p-2 text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
            aria-label="Sign out"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
