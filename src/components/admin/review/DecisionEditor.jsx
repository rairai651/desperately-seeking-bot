import { useEffect, useId, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bold, Italic, List, WandSparkles } from 'lucide-react'
import { DECISION_LIMIT } from '../../../constants/admin'
import { cn } from '../../../lib/cn'

const TOOLS = [
  { id: 'bold', label: 'Bold', icon: Bold, wrap: ['**', '**'] },
  { id: 'italic', label: 'Italic', icon: Italic, wrap: ['_', '_'] },
  { id: 'list', label: 'Bulleted list', icon: List, prefix: '- ' },
]

/**
 * Plain-text decision editor with light markdown helpers.
 * "Insert AI draft" types the AI's suggested reply in, so the reviewer
 * starts from it and edits — the AI never publishes on its own.
 */
export default function DecisionEditor({ value, onChange, aiDraft, error }) {
  const textareaRef = useRef(null)
  const frameRef = useRef(0)
  const [typing, setTyping] = useState(false)
  const id = useId()
  const errorId = useId()

  useEffect(() => () => cancelAnimationFrame(frameRef.current), [])

  const insertDraft = () => {
    if (!aiDraft) return
    cancelAnimationFrame(frameRef.current)
    setTyping(true)
    const start = performance.now()
    const duration = Math.min(900, aiDraft.length * 4)
    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration)
      onChange(aiDraft.slice(0, Math.round(aiDraft.length * progress)))
      if (progress < 1) {
        frameRef.current = requestAnimationFrame(step)
      } else {
        setTyping(false)
        textareaRef.current?.focus()
      }
    }
    frameRef.current = requestAnimationFrame(step)
  }

  const applyTool = (tool) => {
    const el = textareaRef.current
    if (!el) return
    const { selectionStart: s, selectionEnd: e } = el
    let next
    let cursor
    if (tool.wrap) {
      const [open, close] = tool.wrap
      next = value.slice(0, s) + open + value.slice(s, e) + close + value.slice(e)
      cursor = e + open.length + close.length
    } else {
      const lineStart = value.lastIndexOf('\n', s - 1) + 1
      next = value.slice(0, lineStart) + tool.prefix + value.slice(lineStart)
      cursor = e + tool.prefix.length
    }
    onChange(next.slice(0, DECISION_LIMIT))
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(cursor, cursor)
    })
  }

  const ratio = value.length / DECISION_LIMIT

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label htmlFor={id} className="text-[13px] font-medium text-ink-2">
          Final review decision
        </label>
        <span className="text-xs text-ink-3">Visible to the user</span>
      </div>

      <div
        className={cn(
          'overflow-hidden rounded-xl border bg-surface transition-colors',
          'focus-within:ring-2 focus-within:ring-brand/20',
          error ? 'border-red' : 'border-line focus-within:border-line-strong',
        )}
      >
        <div className="flex items-center gap-0.5 border-b border-line px-1.5 py-1">
          {TOOLS.map((tool) => (
            <button
              key={tool.id}
              type="button"
              onClick={() => applyTool(tool)}
              className="rounded-md p-1.5 text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
              aria-label={tool.label}
              title={tool.label}
            >
              <tool.icon className="size-3.5" strokeWidth={2.2} />
            </button>
          ))}
          {aiDraft && (
            <motion.button
              type="button"
              onClick={insertDraft}
              disabled={typing}
              whileTap={{ scale: 0.97 }}
              className="ml-auto inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-soft disabled:opacity-60"
            >
              <WandSparkles className="size-3.5" aria-hidden />
              {typing ? 'Inserting…' : 'Insert AI draft'}
            </motion.button>
          )}
        </div>

        <textarea
          id={id}
          ref={textareaRef}
          value={value}
          onChange={(event) => onChange(event.target.value.slice(0, DECISION_LIMIT))}
          rows={7}
          placeholder="Write the final decision the user will see on their profile…"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className="block w-full resize-y bg-transparent px-3.5 py-3 text-sm leading-relaxed text-ink outline-none placeholder:text-ink-3"
        />

        <div className="flex items-center justify-end gap-2 px-3.5 pb-2.5">
          <div className="h-1 w-16 overflow-hidden rounded-full bg-surface-2" aria-hidden>
            <motion.div
              className={cn('h-full rounded-full', ratio > 0.9 ? 'bg-amber' : 'bg-brand-ink')}
              animate={{ width: `${Math.min(100, ratio * 100)}%` }}
              transition={{ duration: 0.2 }}
            />
          </div>
          <span className={cn('text-xs tabular-nums', ratio > 0.9 ? 'text-amber' : 'text-ink-3')}>
            {value.length} / {DECISION_LIMIT}
          </span>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.p
            id={errorId}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-1.5 text-xs font-medium text-red"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
