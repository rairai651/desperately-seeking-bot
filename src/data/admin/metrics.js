/** Mock workspace-wide metrics. Replace with API data when the backend is ready. */

export const kpis = [
  {
    id: 'total',
    label: 'Total submissions',
    value: 1284,
    delta: '+12.4%',
    trend: 'up',
    hint: 'vs last month',
  },
  {
    id: 'awaiting',
    label: 'Awaiting review',
    value: 24,
    delta: '7 older than 24 h',
    trend: 'warn',
  },
  {
    id: 'in_review',
    label: 'In review',
    value: 17,
    delta: '4 agents active',
    trend: 'neutral',
  },
  {
    id: 'resolved',
    label: 'Resolved this week',
    value: 96,
    delta: '+18',
    trend: 'up',
    hint: 'vs last week',
  },
  {
    id: 'ai_failure',
    label: 'AI failure rate',
    value: 2.1,
    decimals: 1,
    suffix: '%',
    delta: '−0.6 pts',
    trend: 'up',
    hint: 'this week',
  },
]

/** 30 days of activity, oldest first. Ranges slice from the end. */
const submitted = [
  38, 42, 35, 47, 51, 44, 40, 46, 53, 49, 41, 55, 58, 47,
  44, 36, 52, 34, 50, 48, 57, 39, 49, 62, 66, 51, 53, 55, 64, 59,
]
const resolved = [
  31, 36, 33, 40, 44, 41, 37, 39, 45, 47, 38, 48, 50, 43,
  40, 33, 46, 32, 47, 41, 52, 38, 44, 53, 60, 47, 48, 51, 58, 55,
]

export const activity = submitted.map((value, i) => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() - (submitted.length - 1 - i))
  return { date: date.toISOString(), submitted: value, resolved: resolved[i] }
})

export const categories = [
  { label: 'Technical', share: 38, count: 488 },
  { label: 'Account & security', share: 22, count: 282 },
  { label: 'Billing & payments', share: 16, count: 205 },
  { label: 'Network', share: 14, count: 180 },
  { label: 'Education', share: 10, count: 129 },
]

export const notifications = [
  { id: 1, text: '7 submissions have waited more than 24 hours', time: '5 min ago', tone: 'amber' },
  { id: 2, text: 'AI analysis failed for DSB-2026-0139', time: '2 h ago', tone: 'red' },
  { id: 3, text: 'Raisha published a decision on DSB-2026-0131', time: '3 h ago', tone: 'green' },
]

export const systemHealth = { operational: true, avgResponse: '6.4 s', successRate: '97.9%' }

export const queue = { waiting: 24, overdue: 7 }
