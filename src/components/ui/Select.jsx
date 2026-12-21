import { useCallback, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ChevronDown } from 'lucide-react'
import { useClickOutside } from '../../hooks/useClickOutside'
import { popover } from '../../lib/motion'
import { cn } from '../../lib/cn'

/**
 * Accessible custom select.
 * `renderValue` / `renderOption` let callers add a dot, avatar, etc.
 */
export default function Select({
  label,
  value,
  options,
  onChange,
  placeholder = 'Select',
  renderOption = (option) => option.label,
  className,
}) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const rootRef = useRef(null)
  const listId = useId()
  const labelId = useId()

  const close = useCallback(() => setOpen(false), [])
  useClickOutside(rootRef, close, open)

  const selected = options.find((option) => option.value === value)

  const openList = () => {
    setActive(Math.max(0, options.findIndex((option) => option.value === value)))
    setOpen(true)
  }

  const choose = (option) => {
    onChange(option.value)
    setOpen(false)
  }

  const onKeyDown = (event) => {
    if (!open && ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
      event.preventDefault()
      openList()
      return
    }
    if (!open) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((i) => (i + 1) % options.length)
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((i) => (i - 1 + options.length) % options.length)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      choose(options[active])
    } else if (event.key === 'Tab') {
      setOpen(false)
    }
  }

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      {label && (
        <span id={labelId} className="mb-1.5 block text-[13px] font-medium text-ink-2">
          {label}
        </span>
      )}
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={label ? labelId : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
        className={cn(
          'flex h-10 w-full items-center justify-between gap-2 rounded-lg border bg-surface px-3 text-left text-sm text-ink',
          'transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand/30',
          open ? 'border-line-strong' : 'border-line hover:border-line-strong',
        )}
      >
        <span className="flex min-w-0 items-center gap-2 truncate">
          {selected ? renderOption(selected) : <span className="text-ink-3">{placeholder}</span>}
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown className="size-4 text-ink-3" aria-hidden />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            {...popover}
            style={{ transformOrigin: 'top' }}
            className="absolute inset-x-0 z-30 mt-1.5 max-h-64 overflow-auto rounded-xl border border-line bg-surface p-1 shadow-pop dsb-scroll"
          >
            {options.map((option, index) => {
              const isSelected = option.value === value
              return (
                <li
                  key={option.value ?? 'none'}
                  role="option"
                  aria-selected={isSelected}
                  onPointerEnter={() => setActive(index)}
                  onClick={() => choose(option)}
                  className={cn(
                    'flex cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-sm text-ink',
                    index === active && 'bg-surface-2',
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2 truncate">{renderOption(option)}</span>
                  {isSelected && <Check className="size-4 text-brand-ink" aria-hidden />}
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
