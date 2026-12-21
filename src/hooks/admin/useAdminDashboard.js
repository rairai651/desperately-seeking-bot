import { useCallback, useEffect, useMemo, useState } from 'react'
import { fetchDashboard } from '../../services/adminService'
import { AI_RATINGS, OPEN_STATUSES, STATUS, TEAM } from '../../constants/admin'

const byNewest = (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
const memberName = (id) => TEAM.find((member) => member.id === id)?.name

/** Turns a submission change into human-readable activity-log entries. */
function describeChange(prev, patch, actor) {
  const events = []
  if (patch.publishedAt) {
    events.push({ type: 'published', text: 'published the final decision' })
  } else if (patch.status && patch.status !== prev.status) {
    events.push({ type: 'status', text: `moved the case to ${STATUS[patch.status].label}` })
  }
  if ('assignee' in patch && patch.assignee !== prev.assignee) {
    events.push({
      type: 'assigned',
      text: !patch.assignee
        ? 'unassigned the case'
        : memberName(patch.assignee) === actor
          ? 'took ownership of the case'
          : `assigned the case to ${memberName(patch.assignee)}`,
    })
  }
  if (patch.ai && prev.ai.state === 'failed' && patch.ai.state === 'complete') {
    events.push({ type: 'rerun', text: 're-ran the AI analysis successfully' })
  }
  if ('archived' in patch && patch.archived !== prev.archived) {
    events.push({
      type: 'archived',
      text: patch.archived ? 'added the case to the public archive' : 'removed the case from the public archive',
    })
  }
  if (patch.rating && patch.rating !== prev.rating) {
    const label = AI_RATINGS.find((r) => r.value === patch.rating)?.label
    events.push({ type: 'rated', text: `rated the AI analysis as ${label}` })
  }
  return events
}

/**
 * Loads admin data and owns all client-side state for the admin console:
 * submissions, the activity log and settings. Every mutation goes through
 * here, so the activity log stays accurate automatically.
 */
export function useAdminDashboard({ actor }) {
  const [state, setState] = useState({ status: 'loading', data: null, error: null })
  const [submissions, setSubmissions] = useState([])
  const [activityLog, setActivityLog] = useState([])
  const [settings, setSettings] = useState(null)
  const [selectedId, setSelectedId] = useState(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    fetchDashboard()
      .then((data) => {
        if (cancelled) return
        const sorted = [...data.submissions].sort(byNewest)
        setState({ status: 'ready', data, error: null })
        setSubmissions(sorted)
        setActivityLog(data.activityLog)
        setSettings(data.settings)
        setSelectedId((current) => current ?? sorted[0]?.id ?? null)
      })
      .catch((error) => {
        if (!cancelled) setState({ status: 'error', data: null, error })
      })
    return () => {
      cancelled = true
    }
  }, [attempt])

  const retry = useCallback(() => {
    setState({ status: 'loading', data: null, error: null })
    setAttempt((n) => n + 1)
  }, [])

  const logActivity = useCallback(
    (entry) => {
      setActivityLog((log) => [
        { id: crypto.randomUUID(), actor, at: new Date().toISOString(), caseId: null, ...entry },
        ...log,
      ])
    },
    [actor],
  )

  const updateSubmission = useCallback(
    (id, patch) => {
      const prev = submissions.find((item) => item.id === id)
      if (!prev) return
      setSubmissions((list) => list.map((item) => (item.id === id ? { ...item, ...patch } : item)))
      describeChange(prev, patch, actor).forEach((event) => logActivity({ ...event, caseId: id }))
    },
    [submissions, logActivity, actor],
  )

  const updateSettings = useCallback(
    (next, summary) => {
      setSettings(next)
      if (summary) logActivity({ type: 'settings', text: summary })
    },
    [logActivity],
  )

  const selected = useMemo(
    () => submissions.find((item) => item.id === selectedId) ?? null,
    [submissions, selectedId],
  )

  const counts = useMemo(
    () => ({
      all: submissions.length,
      queue: submissions.filter((item) => item.status === 'pending' || item.status === 'ai_failed').length,
      open: submissions.filter((item) => OPEN_STATUSES.includes(item.status)).length,
    }),
    [submissions],
  )

  return {
    status: state.status,
    error: state.error,
    data: state.data,
    submissions,
    activityLog,
    settings,
    counts,
    selected,
    selectedId,
    select: setSelectedId,
    updateSubmission,
    updateSettings,
    logActivity,
    retry,
  }
}
