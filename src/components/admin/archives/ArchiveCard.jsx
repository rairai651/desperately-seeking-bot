import { forwardRef } from 'react'
import { motion } from 'framer-motion'
import { Globe, Lock, Quote } from 'lucide-react'
import Badge from '../../ui/Badge'
import Switch from '../../ui/Switch'
import { AI_RATINGS, TEAM } from '../../../constants/admin'
import { ease } from '../../../lib/motion'
import { formatDateTime } from '../../../lib/format'

const ratingTone = { correct: 'green', partial: 'amber', incorrect: 'red' }

/**
 * A resolved case as it would appear in the public archive.
 * The requester's identity is never shown — only the problem and the verdict.
 */
const ArchiveCard = forwardRef(function ArchiveCard({ item, index, onOpen, onTogglePublic }, ref) {
  const reviewer = TEAM.find((member) => member.id === item.assignee)
  const rating = AI_RATINGS.find((r) => r.value === item.rating)

  return (
    <motion.article
      ref={ref}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease, delay: index * 0.04 } }}
      exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
      whileHover={{ y: -2 }}
      className="flex flex-col rounded-2xl border border-line bg-surface p-5 shadow-card transition-shadow hover:shadow-pop"
    >
      <div className="flex items-center justify-between gap-2">
        <Badge>{item.category}</Badge>
        <span className="font-mono text-[11px] text-ink-3">{item.id}</span>
      </div>

      <button type="button" onClick={() => onOpen(item.id)} className="mt-3 text-left">
        <h3 className="text-[15px] leading-snug font-semibold text-ink hover:text-brand-ink">{item.title}</h3>
      </button>
      <p className="mt-1 text-xs text-ink-3">
        Submitted by a user · resolved {item.publishedAt ? formatDateTime(item.publishedAt) : 'recently'}
      </p>

      <div className="relative mt-4 flex-1 rounded-xl bg-surface-2/70 p-3.5">
        <Quote className="absolute top-3 right-3 size-4 text-line-strong" aria-hidden />
        <p className="text-[11px] font-semibold tracking-[0.06em] text-ink-3 uppercase">Team decision</p>
        <p className="mt-1.5 line-clamp-4 text-[13px] leading-relaxed text-ink">{item.decision}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-ink-3">
        {reviewer && <span>Reviewed by {reviewer.name}</span>}
        {rating && (
          <Badge tone={ratingTone[rating.value]} className="ml-auto h-5 text-[11px]">
            AI: {rating.label}
          </Badge>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-4">
        <span className="flex items-center gap-2 text-[13px] font-medium text-ink-2">
          {item.archived ? (
            <Globe className="size-4 text-green" aria-hidden />
          ) : (
            <Lock className="size-4 text-ink-3" aria-hidden />
          )}
          {item.archived ? 'Public in archive' : 'Private'}
        </span>
        <Switch checked={Boolean(item.archived)} onChange={(value) => onTogglePublic(item.id, value)} />
      </div>
    </motion.article>
  )
})

export default ArchiveCard
