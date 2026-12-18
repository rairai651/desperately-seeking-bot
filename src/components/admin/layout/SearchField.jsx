import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X } from 'lucide-react'
import { cn } from '../../../lib/cn'

/** Search with a ⌘K / Ctrl+K shortcut. */
export default function SearchField({ value, onChange, placeholder = "Search", className }) {
  const inputRef = useRef(null)

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <label
      className={cn(
        'group flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3 shadow-card transition-colors',
        'focus-within:border-line-strong focus-within:ring-2 focus-within:ring-brand/20',
        className,
      )}
    >
      <Search className="size-4 shrink-0 text-ink-3" aria-hidden />
      <input
        ref={inputRef}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-3"
      />
      <AnimatePresence mode="wait" initial={false}>
        {value ? (
          <motion.button
            key="clear"
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => onChange('')}
            className="rounded p-0.5 text-ink-3 hover:text-ink"
            aria-label="Clear search"
          >
            <X className="size-3.5" />
          </motion.button>
        ) : (
          <motion.kbd
            key="kbd"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="hidden rounded border border-line px-1.5 font-ui text-[11px] font-medium text-ink-3 md:inline"
          >
            Ctrl K
          </motion.kbd>
        )}
      </AnimatePresence>
    </label>
  )
}
