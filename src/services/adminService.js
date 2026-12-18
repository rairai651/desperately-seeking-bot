/**
 * Admin API layer.
 *
 * Currently backed by mock data with simulated latency so loading and error
 * states behave like the real thing. When the backend is ready, replace each
 * function body with a `fetch(`${API_BASE_URL}/admin/...`)` call — components and
 * hooks only depend on these function signatures.
 *
 * Tip: append `?simulateError=1` to the admin URL to preview the error state.
 */
import { activity, categories, kpis, notifications, queue, systemHealth } from '../data/admin/metrics'
import { submissions } from '../data/admin/submissions'
import { users } from '../data/admin/users'
import { activitySeed } from '../data/admin/activity'
import { accuracyByCategory, insightsKpis, ratedCount, responseTimes, topCauses } from '../data/admin/insights'
import { defaultSettings } from '../data/admin/settings'

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const clone = (value) => structuredClone(value)

const shouldFail = () =>
  typeof window !== 'undefined' &&
  new URLSearchParams(window.location.search).get('simulateError') === '1'

export async function fetchDashboard() {
  await wait(900)
  if (shouldFail()) {
    throw new Error('We could not reach the submissions service.')
  }
  return clone({
    kpis,
    activity,
    categories,
    notifications,
    queue,
    systemHealth,
    submissions,
    users,
    activityLog: activitySeed,
    insights: { kpis: insightsKpis, ratedCount, accuracyByCategory, responseTimes, topCauses },
    settings: defaultSettings,
  })
}

export async function saveDecisionDraft(id, payload) {
  await wait(600)
  return { id, ...payload, savedAt: new Date().toISOString() }
}

export async function publishDecision(id, payload) {
  await wait(1100)
  return { id, ...payload, status: 'resolved', publishedAt: new Date().toISOString() }
}

/** Re-run AI analysis for a case whose first attempt failed. */
export async function rerunAnalysis(submission) {
  await wait(1800)
  return {
    state: 'complete',
    confidence: 'medium',
    summary: `Initial analysis for "${submission.title}". The symptoms suggest a configuration issue that can be resolved without replacing hardware.`,
    causes: [
      { label: 'Outdated firmware or driver', likelihood: 'High' },
      { label: 'Power or signal instability', likelihood: 'Medium' },
    ],
    steps: [
      'Update the device firmware to the latest stable version.',
      'Restart the device and the connected computer.',
      'If the issue continues, reset the device to factory settings.',
    ],
    draft:
      'Thanks for reporting this. Please update the device firmware and restart both the device and your computer. If the problem continues after that, let us know and we will arrange a deeper check.',
  }
}

export async function saveSettings(settings) {
  await wait(700)
  return settings
}

export async function inviteTeamMember(email) {
  await wait(800)
  return { id: email, name: email.split('@')[0], email, role: 'Invited', pending: true }
}
