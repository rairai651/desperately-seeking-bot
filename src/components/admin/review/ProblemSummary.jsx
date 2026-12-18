import { useState } from 'react'
import { motion } from 'framer-motion'
import { formatDateTime } from '../../../lib/format'
import Badge from '../../ui/Badge'

const priorityTone = { high: 'red', medium: 'amber', low: 'neutral' }

export default function ProblemSummary({ item }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = item.description.length > 160

  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5">
        <Badge>{item.category}</Badge>
        <Badge tone={priorityTone[item.priority]}>
          {item.priority[0].toUpperCase() + item.priority.slice(1)} priority
        </Badge>
        <span className="ml-auto text-xs text-ink-3">{formatDateTime(item.createdAt)}</span>
      </div>
      <h3 className="mt-3 text-lg leading-snug font-semibold tracking-tight text-ink">{item.title}</h3>
      <motion.p layout className={`mt-1.5 text-sm leading-relaxed text-ink-2 ${!expanded && isLong ? 'line-clamp-3' : ''}`}>
        {item.description}
      </motion.p>
      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 text-xs font-semibold text-brand-ink hover:underline"
        >
          {expanded ? 'Show less' : 'Show more'}
        </button>
      )}
    </div>
  )
}
