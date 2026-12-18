import {
  Archive,
  Inbox,
  LayoutGrid,
  ScrollText,
  Settings2,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'

/** Submission lifecycle — the single source for labels and badge tones. */
export const STATUS = {
  pending: { label: 'Pending', tone: 'amber' },
  in_review: { label: 'In review', tone: 'blue' },
  resolved: { label: 'Resolved', tone: 'green' },
  ai_failed: { label: 'AI failed', tone: 'red' },
}

export const STATUS_OPTIONS = Object.entries(STATUS).map(([value, meta]) => ({
  value,
  label: meta.label,
  tone: meta.tone,
}))

export const STATUS_TABS = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'in_review', label: 'In review' },
  { value: 'resolved', label: 'Resolved' },
  { value: 'ai_failed', label: 'AI failed' },
]

export const AI_RATINGS = [
  { value: 'correct', label: 'Correct' },
  { value: 'partial', label: 'Partially' },
  { value: 'incorrect', label: 'Incorrect' },
]

export const CHART_RANGES = [
  { value: 7, label: '7D' },
  { value: 14, label: '14D' },
  { value: 30, label: '30D' },
]

export const DECISION_LIMIT = 1000
export const DECISION_MIN = 20

/**
 * Admin navigation. `countKey` pulls a live count from the data layer;
 * `search` is the top-bar placeholder for that page (null hides the field).
 */
export const NAV_SECTIONS = [
  {
    title: 'Workspace',
    items: [
      { id: 'overview', label: 'Overview', icon: LayoutGrid, path: '/admin', search: 'Search cases' },
      { id: 'submissions', label: 'All submissions', icon: Inbox, path: '/admin/submissions', countKey: 'all', search: 'Search cases' },
      { id: 'queue', label: 'Review queue', icon: ShieldCheck, path: '/admin/queue', countKey: 'queue', highlight: true, search: 'Search queue' },
      { id: 'archives', label: 'Problem archives', icon: Archive, path: '/admin/archives', search: 'Search archive' },
      { id: 'users', label: 'Users', icon: Users, path: '/admin/users', search: 'Search users' },
      { id: 'insights', label: 'AI insights', icon: Sparkles, path: '/admin/insights', search: null },
    ],
  },
  {
    title: 'System',
    items: [
      { id: 'settings', label: 'Settings', icon: Settings2, path: '/admin/settings', search: null },
      { id: 'activity', label: 'Activity log', icon: ScrollText, path: '/admin/activity', search: 'Search activity' },
    ],
  },
]

export const NAV_ITEMS = NAV_SECTIONS.flatMap((section) => section.items)

export function findNavItem(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/admin'
  return NAV_ITEMS.find((item) => item.path === clean) ?? NAV_ITEMS[0]
}

export const PRIORITY = {
  high: { label: 'High', tone: 'red', rank: 0 },
  medium: { label: 'Medium', tone: 'amber', rank: 1 },
  low: { label: 'Low', tone: 'neutral', rank: 2 },
}

/** Statuses that still need a human decision. */
export const OPEN_STATUSES = ['pending', 'ai_failed', 'in_review']

/** Hours a case may wait before it breaches the review SLA. */
export const REVIEW_SLA_HOURS = 24

export const TEAM = [
  { id: 'tanvir', name: 'Tanvir Hasan', role: 'Hardware' },
  { id: 'sombit', name: 'Sombit M.', role: 'Support lead' },
  { id: 'raisha', name: 'Raisha K.', role: 'Accounts' },
  { id: 'mishkat', name: 'Mishkat R.', role: 'Network' },
]

export const CURRENT_ADMIN = { id: 'sombit', name: 'Sombit M.', role: 'Support lead · Admin', email: 'sombit@dsb.team' }
