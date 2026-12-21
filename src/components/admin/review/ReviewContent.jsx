import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronDown, ChevronUp, CircleCheck, X } from 'lucide-react'
import Avatar from '../../ui/Avatar'
import Button from '../../ui/Button'
import Checkbox from '../../ui/Checkbox'
import SegmentedControl from '../../ui/SegmentedControl'
import Select from '../../ui/Select'
import { useToast } from '../../ui/toast/toastContext'
import StatusBadge from '../shared/StatusBadge'
import RequesterCard from './RequesterCard'
import ProblemSummary from './ProblemSummary'
import AiAnalysis from './AiAnalysis'
import DecisionEditor from './DecisionEditor'
import { AI_RATINGS, DECISION_MIN, STATUS_OPTIONS, TEAM } from '../../../constants/admin'
import { publishDecision, rerunAnalysis, saveDecisionDraft } from '../../../services/adminService'
import { fadeUp, stagger } from '../../../lib/motion'
import { formatDateTime } from '../../../lib/format'
import { cn } from '../../../lib/cn'

const dotTone = { amber: 'bg-amber', blue: 'bg-blue', green: 'bg-green', red: 'bg-red' }

const statusOption = (option) => (
  <>
    <span className={cn('size-2 rounded-full', dotTone[option.tone])} aria-hidden />
    {option.label}
  </>
)

const assigneeOptions = [{ value: null, label: 'Unassigned' }, ...TEAM.map((m) => ({ value: m.id, label: m.name, role: m.role }))]

const assigneeOption = (option) =>
  option.value ? (
    <>
      <Avatar name={option.label} size="xs" />
      <span className="truncate">{option.label}</span>
    </>
  ) : (
    <>
      <span className="size-6 rounded-full border border-dashed border-line-strong" aria-hidden />
      <span className="text-ink-2">Unassigned</span>
    </>
  )

/**
 * Everything a reviewer needs for one case, top to bottom:
 * who asked → what they asked → what the AI thinks → the team's verdict.
 */
export default function ReviewContent({ item, onUpdate, onClose, onStep, position }) {
  const toast = useToast()
  const [notify, setNotify] = useState(true)
  const [analysing, setAnalysing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [error, setError] = useState('')
  const [savedAt, setSavedAt] = useState(null)

  const isPublished = item.status === 'resolved' && Boolean(item.decision)

  const rerun = async () => {
    setAnalysing(true)
    try {
      const ai = await rerunAnalysis(item)
      onUpdate({ ai, status: item.status === 'ai_failed' ? 'pending' : item.status })
      toast({ title: 'Analysis ready', description: `${item.id} has a new AI initial analysis.` })
    } catch {
      toast({ title: 'Analysis failed again', description: 'Please try later or review manually.', tone: 'error' })
    } finally {
      setAnalysing(false)
    }
  }

  const saveDraft = async () => {
    setSaving(true)
    try {
      const result = await saveDecisionDraft(item.id, { decision: item.decision })
      setSavedAt(result.savedAt)
      toast({ title: 'Draft saved', description: 'Only your team can see drafts.', tone: 'info' })
    } catch {
      toast({ title: 'Couldn’t save draft', description: 'Check your connection and try again.', tone: 'error' })
    } finally {
      setSaving(false)
    }
  }

  const publish = async () => {
    if (item.decision.trim().length < DECISION_MIN) {
      setError(`Write at least ${DECISION_MIN} characters so the user gets a clear answer.`)
      return
    }
    setError('')
    setPublishing(true)
    try {
      const result = await publishDecision(item.id, { decision: item.decision, notify })
      onUpdate({ status: result.status, publishedAt: result.publishedAt })
      toast({
        title: 'Final decision published',
        description: `${item.user.name.split(' ')[0]} can now see it on their profile${notify ? ' and by email' : ''}.`,
      })
    } catch {
      toast({ title: 'Publishing failed', description: 'Nothing was sent. Please try again.', tone: 'error' })
    } finally {
      setPublishing(false)
    }
  }

  return (
    <motion.div variants={stagger(0.05)} initial="hidden" animate="show" className="space-y-5">
      {/* Header */}
      <motion.div variants={fadeUp} className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-[0.08em] text-ink-3 uppercase">Reviewing</p>
          <p className="mt-1 font-mono text-[15px] font-semibold text-ink">{item.id}</p>
        </div>
        <div className="flex items-center gap-1">
          <StatusBadge status={item.status} />
          <div className="ml-1 flex">
            <button
              type="button"
              onClick={() => onStep(-1)}
              disabled={position.index === 0}
              className="rounded-md p-1.5 text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink disabled:opacity-40"
              aria-label="Previous case"
            >
              <ChevronUp className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => onStep(1)}
              disabled={position.index === position.total - 1}
              className="rounded-md p-1.5 text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink disabled:opacity-40"
              aria-label="Next case"
            >
              <ChevronDown className="size-4" />
            </button>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-1.5 text-ink-3 transition-colors hover:bg-surface-2 hover:text-ink"
              aria-label="Close review panel"
            >
              <X className="size-4" />
            </button>
          )}
        </div>
      </motion.div>

      <motion.div variants={fadeUp}>
        <RequesterCard user={item.user} />
      </motion.div>

      <motion.div variants={fadeUp}>
        <ProblemSummary item={item} />
      </motion.div>

      <motion.div variants={fadeUp}>
        <AiAnalysis ai={item.ai} analysing={analysing} onRerun={rerun} />
      </motion.div>

      {item.ai.state === 'complete' && !analysing && (
        <motion.div variants={fadeUp}>
          <p className="mb-1.5 text-[13px] font-medium text-ink-2">Was the AI analysis accurate?</p>
          <SegmentedControl
            label="Rate the AI analysis"
            options={AI_RATINGS}
            value={item.rating}
            onChange={(rating) => onUpdate({ rating })}
            showCheck
            className="flex w-full"
          />
        </motion.div>
      )}

      <motion.div variants={fadeUp} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Select
          label="Status"
          value={item.status}
          options={STATUS_OPTIONS}
          onChange={(status) => onUpdate({ status })}
          renderOption={statusOption}
        />
        <Select
          label="Assigned to"
          value={item.assignee}
          options={assigneeOptions}
          onChange={(assignee) => onUpdate({ assignee })}
          renderOption={assigneeOption}
        />
      </motion.div>

      <motion.div variants={fadeUp} className="border-t border-line pt-5">
        <AnimatePresence initial={false}>
          {isPublished && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="mb-4 flex items-start gap-2.5 rounded-xl bg-green-soft px-3.5 py-3 text-[13px] text-green">
                <CircleCheck className="mt-px size-4 shrink-0" aria-hidden />
                <p>
                  <span className="font-semibold">Decision published</span>
                  {item.publishedAt && ` · ${formatDateTime(item.publishedAt)}`}. Editing and publishing again will
                  update what the user sees.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <DecisionEditor
          value={item.decision}
          onChange={(decision) => {
            onUpdate({ decision })
            if (error) setError('')
          }}
          aiDraft={item.ai.state === 'complete' ? item.ai.draft : null}
          error={error}
        />
      </motion.div>

      <motion.div variants={fadeUp} className="space-y-4">
        <Checkbox checked={notify} onChange={setNotify}>
          Notify the user by email and on their profile
        </Checkbox>

        <div className="flex flex-col-reverse gap-2 sm:flex-row">
          <Button size="lg" onClick={saveDraft} loading={saving} disabled={publishing || !item.decision}>
            Save draft
          </Button>
          <Button
            size="lg"
            variant="primary"
            iconRight={ArrowRight}
            onClick={publish}
            loading={publishing}
            disabled={saving}
            className="sm:flex-1"
          >
            {isPublished ? 'Update decision' : 'Publish final decision'}
          </Button>
        </div>

        <p className="text-xs leading-relaxed text-ink-3">
          {savedAt ? `Draft saved ${formatDateTime(savedAt)}. ` : ''}
          Publishing sends the verdict to the user’s profile and marks the case resolved.
        </p>
      </motion.div>
    </motion.div>
  )
}
