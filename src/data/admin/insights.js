/** Mock AI quality metrics, based on reviewer ratings of each AI initial analysis. */

export const insightsKpis = [
  { id: 'accuracy', label: 'Rated correct', value: 71, suffix: '%', delta: '+4 pts', trend: 'up', hint: 'vs last month' },
  { id: 'partial', label: 'Partially correct', value: 21, suffix: '%', delta: '−1 pt', trend: 'neutral', hint: 'vs last month' },
  { id: 'incorrect', label: 'Rated incorrect', value: 8, suffix: '%', delta: '−3 pts', trend: 'up', hint: 'vs last month' },
  { id: 'response', label: 'Avg. response time', value: 6.4, decimals: 1, suffix: 's', delta: '−0.8 s', trend: 'up', hint: 'this week' },
  { id: 'failure', label: 'Failure rate', value: 2.1, decimals: 1, suffix: '%', delta: '−0.6 pts', trend: 'up', hint: 'this week' },
]

export const ratedCount = 412

export const accuracyByCategory = [
  { label: 'Technical', correct: 78, partial: 16, incorrect: 6 },
  { label: 'Account & security', correct: 74, partial: 19, incorrect: 7 },
  { label: 'Billing & payments', correct: 66, partial: 24, incorrect: 10 },
  { label: 'Network', correct: 63, partial: 27, incorrect: 10 },
  { label: 'Education', correct: 58, partial: 29, incorrect: 13 },
]

/** Average seconds per analysis, last 14 days (oldest first). */
const seconds = [8.1, 7.9, 8.4, 7.6, 7.2, 7.5, 7.1, 6.9, 7.3, 6.8, 6.6, 6.2, 6.5, 6.4]
export const responseTimes = seconds.map((value, i) => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() - (seconds.length - 1 - i))
  return { date: date.toISOString(), value }
})

export const topCauses = [
  { label: 'Outdated driver or firmware', count: 96 },
  { label: 'Cached or corrupted app data', count: 81 },
  { label: 'Payment retry / duplicate capture', count: 57 },
  { label: 'Wrong account or region settings', count: 44 },
  { label: 'Network interference', count: 38 },
]
