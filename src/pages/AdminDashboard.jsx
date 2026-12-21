import { useCallback, useMemo, useState } from 'react'
import { useLocation, useRoutes, Navigate } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import AdminShell from '../components/admin/layout/AdminShell'
import { ReviewSheet } from '../components/admin/review/ReviewPanel'
import DashboardSkeleton from '../components/admin/states/DashboardSkeleton'
import DashboardError from '../components/admin/states/DashboardError'
import ToastProvider from '../components/ui/toast/ToastProvider'
import { AdminContext } from '../context/admin/adminContext'
import { useAdminDashboard } from '../hooks/admin/useAdminDashboard'
import { useTheme } from '../hooks/admin/useTheme'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { CURRENT_ADMIN, findNavItem } from '../constants/admin'
import { ease } from '../lib/motion'
import OverviewPage from './admin/OverviewPage'
import SubmissionsPage from './admin/SubmissionsPage'
import ReviewQueuePage from './admin/ReviewQueuePage'
import ArchivesPage from './admin/ArchivesPage'
import UsersPage from './admin/UsersPage'
import InsightsPage from './admin/InsightsPage'
import SettingsPage from './admin/SettingsPage'
import ActivityPage from './admin/ActivityPage'

/** Admin sub-routes, relative to `/admin`. */
const routes = [
  { index: true, element: <OverviewPage /> },
  { path: 'submissions', element: <SubmissionsPage /> },
  { path: 'queue', element: <ReviewQueuePage /> },
  { path: 'archives', element: <ArchivesPage /> },
  { path: 'users', element: <UsersPage /> },
  { path: 'insights', element: <InsightsPage /> },
  { path: 'settings', element: <SettingsPage /> },
  { path: 'activity', element: <ActivityPage /> },
  { path: '*', element: <Navigate to="/admin" replace /> },
]

function AdminLayout({ theme, onToggleTheme }) {
  const location = useLocation()
  const section = findNavItem(location.pathname)
  const isWide = useMediaQuery('(min-width: 1280px)')
  const admin = useAdminDashboard({ actor: CURRENT_ADMIN.name })
  const { status, error, data, counts, submissions, selected, select, updateSubmission, retry } = admin

  const [search, setSearch] = useState('')
  const [sheetOpen, setSheetOpen] = useState(false)
  const [lastPath, setLastPath] = useState(location.pathname)

  // Reset per-page UI when the route changes (adjusting state during render).
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname)
    setSearch('')
    setSheetOpen(false)
  }

  const element = useRoutes(routes, location)

  /** Always opens the case in the slide-over sheet. */
  const openSheet = useCallback(
    (id) => {
      select(id)
      setSheetOpen(true)
    },
    [select],
  )

  /** Split-view pages: select in the side panel on wide screens, sheet otherwise. */
  const openCase = useCallback((id) => (isWide ? select(id) : openSheet(id)), [isWide, select, openSheet])

  const closeSheet = useCallback(() => setSheetOpen(false), [])

  const reviewProps = useMemo(() => {
    if (!selected) return { item: null }
    const index = submissions.findIndex((item) => item.id === selected.id)
    return {
      item: selected,
      onUpdate: (patch) => updateSubmission(selected.id, patch),
      onStep: (direction) => {
        const next = submissions[index + direction]
        if (next) select(next.id)
      },
      position: { index, total: submissions.length },
    }
  }, [selected, submissions, updateSubmission, select])

  const context = { ...admin, search, setSearch, openSheet, openCase, closeSheet, sheetOpen, isWide, reviewProps }

  return (
    <AdminContext.Provider value={context}>
      <AdminShell
        section={section}
        counts={counts}
        health={data?.systemHealth}
        topbar={{
          search,
          onSearch: setSearch,
          theme,
          onToggleTheme,
          notifications: data?.notifications ?? [],
        }}
      >
        <AnimatePresence mode="wait">
          {status === 'loading' && <DashboardSkeleton key="loading" />}
          {status === 'error' && <DashboardError key="error" message={error?.message} onRetry={retry} />}
          {status === 'ready' && (
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease } }}
              exit={{ opacity: 0, y: -4, transition: { duration: 0.15 } }}
            >
              {element}
            </motion.div>
          )}
        </AnimatePresence>
      </AdminShell>

      <ReviewSheet open={sheetOpen} onClose={closeSheet} {...reviewProps} />
    </AdminContext.Provider>
  )
}

/** `/admin/*` — the support team's console. Owns theme, motion and toasts. */
export default function AdminDashboard() {
  const { theme, toggle } = useTheme()

  return (
    <MotionConfig reducedMotion="user">
      <div className="dsb-admin min-h-screen" data-theme={theme}>
        <ToastProvider>
          <AdminLayout theme={theme} onToggleTheme={toggle} />
        </ToastProvider>
      </div>
    </MotionConfig>
  )
}
