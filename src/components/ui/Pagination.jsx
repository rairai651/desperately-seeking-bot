import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { spring } from '../../lib/motion'
import { cn } from '../../lib/cn'

export default function Pagination({ page, pageCount, onChange, total, pageSize }) {
  const from = total === 0 ? 0 : (page - 1) * pageSize + 1
  const to = Math.min(total, page * pageSize)
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1)

  return (
    <div className="flex items-center justify-between gap-4 px-5 py-3 text-xs text-ink-3">
      <span className="tabular-nums">
        Showing {from}–{to} of {total}
      </span>
      {pageCount > 1 && (
        <nav aria-label="Pagination" className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onChange(page - 1)}
            disabled={page === 1}
            className="rounded-md p-1.5 text-ink-2 hover:bg-surface-2 disabled:opacity-40"
            aria-label="Previous page"
          >
            <ChevronLeft className="size-4" />
          </button>
          {pages.map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onChange(n)}
              aria-current={n === page ? 'page' : undefined}
              className={cn(
                'relative size-7 rounded-md text-xs font-semibold tabular-nums transition-colors',
                n === page ? 'text-ink' : 'text-ink-3 hover:text-ink',
              )}
            >
              {n === page && (
                <motion.span
                  layoutId="pagination-active"
                  transition={spring}
                  className="absolute inset-0 rounded-md bg-surface-2 ring-1 ring-line"
                />
              )}
              <span className="relative">{n}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => onChange(page + 1)}
            disabled={page === pageCount}
            className="rounded-md p-1.5 text-ink-2 hover:bg-surface-2 disabled:opacity-40"
            aria-label="Next page"
          >
            <ChevronRight className="size-4" />
          </button>
        </nav>
      )}
    </div>
  )
}
