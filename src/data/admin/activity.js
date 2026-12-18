/** Seed events for the activity log. New events are added live by the data hook. */
const minutesAgo = (m) => new Date(Date.now() - m * 60_000).toISOString()

export const activitySeed = [
  { id: 'a1', type: 'submitted', actor: 'Ayesha Rahman', caseId: 'DSB-2026-0142', text: 'submitted a new problem', at: minutesAgo(12) },
  { id: 'a2', type: 'assigned', actor: 'Sombit M.', caseId: 'DSB-2026-0142', text: 'assigned the case to Tanvir Hasan', at: minutesAgo(10) },
  { id: 'a3', type: 'status', actor: 'Tanvir Hasan', caseId: 'DSB-2026-0142', text: 'moved the case to In review', at: minutesAgo(8) },
  { id: 'a4', type: 'submitted', actor: 'Rafi Karim', caseId: 'DSB-2026-0141', text: 'submitted a new problem', at: minutesAgo(38) },
  { id: 'a5', type: 'ai_failed', actor: 'AI service', caseId: 'DSB-2026-0139', text: 'could not analyse the case — the model timed out', at: minutesAgo(129) },
  { id: 'a6', type: 'assigned', actor: 'Sombit M.', caseId: 'DSB-2026-0139', text: 'assigned the case to Mishkat R.', at: minutesAgo(120) },
  { id: 'a7', type: 'rated', actor: 'Raisha K.', caseId: 'DSB-2026-0138', text: 'rated the AI analysis as Partially correct', at: minutesAgo(170) },
  { id: 'a8', type: 'published', actor: 'Tanvir Hasan', caseId: 'DSB-2026-0137', text: 'published the final decision', at: minutesAgo(240) },
  { id: 'a9', type: 'archived', actor: 'Tanvir Hasan', caseId: 'DSB-2026-0137', text: 'added the case to the public archive', at: minutesAgo(238) },
  { id: 'a10', type: 'published', actor: 'Sombit M.', caseId: 'DSB-2026-0136', text: 'published the final decision', at: minutesAgo(300) },
  { id: 'a11', type: 'ai_failed', actor: 'AI service', caseId: 'DSB-2026-0134', text: 'returned an empty response', at: minutesAgo(539) },
  { id: 'a12', type: 'published', actor: 'Raisha K.', caseId: 'DSB-2026-0131', text: 'published the final decision', at: minutesAgo(25 * 60) },
  { id: 'a13', type: 'ai_failed', actor: 'AI service', caseId: 'DSB-2026-0127', text: 'hit the provider rate limit', at: minutesAgo(34 * 60) },
  { id: 'a14', type: 'published', actor: 'Tanvir Hasan', caseId: 'DSB-2026-0129', text: 'published the final decision', at: minutesAgo(46 * 60) },
  { id: 'a15', type: 'settings', actor: 'Sombit M.', caseId: null, text: 'changed the AI model to Gemini 2.0 Flash', at: minutesAgo(60 * 60) },
  { id: 'a16', type: 'published', actor: 'Sombit M.', caseId: 'DSB-2026-0128', text: 'published the final decision', at: minutesAgo(70 * 60) },
]
