import { useCallback, useMemo, useRef, useState } from 'react'
import ProfileHero from '../components/profile/ProfileHero'
import SubmissionsPanel from '../components/profile/SubmissionsPanel'
import VerdictPanel from '../components/profile/VerdictPanel'
import RecentUpdates from '../components/profile/RecentUpdates'
import { PROFILE_USER, SUBMISSIONS, RECENT_UPDATES, STATUS_META } from '../data/profile'
import '../components/profile/profile.css'
import '../components/profile/profile-responsive.css'

export default function UserProfile() {
  const [selectedId, setSelectedId] = useState(
    () => (SUBMISSIONS.find((s) => s.status === 'resolved') ?? SUBMISSIONS[0])?.id ?? null,
  )
  const [feedback, setFeedback] = useState({})
  const [updates, setUpdates] = useState(RECENT_UPDATES)
  const asideRef = useRef(null)

  const stats = useMemo(
    () => ({
      total: SUBMISSIONS.length,
      review: SUBMISSIONS.filter((s) => STATUS_META[s.status].group === 'review').length,
      resolved: SUBMISSIONS.filter((s) => s.status === 'resolved').length,
    }),
    [],
  )

  const selected = useMemo(() => SUBMISSIONS.find((s) => s.id === selectedId) ?? null, [selectedId])

  // On stacked (mobile / tablet) layouts the verdict sits below the list, so bring it into view.
  const handleSelect = useCallback((id) => {
    setSelectedId(id)
    if (window.matchMedia('(max-width: 1023px)').matches) {
      requestAnimationFrame(() => {
        asideRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    }
  }, [])

  const handleFeedback = useCallback((id, value) => {
    setFeedback((prev) => ({ ...prev, [id]: prev[id] === value ? null : value }))
  }, [])

  const handleMarkAllRead = useCallback(() => {
    setUpdates((prev) => prev.map((u) => ({ ...u, unread: false })))
  }, [])

  return (
    <div className="dsp-page px-4 pb-16 pt-28 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <ProfileHero user={PROFILE_USER} stats={stats} />

        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-7">
          <SubmissionsPanel items={SUBMISSIONS} selectedId={selectedId} onSelect={handleSelect} />

          <div ref={asideRef} className="dsp-aside flex min-w-0 flex-col gap-5">
            <VerdictPanel item={selected} feedback={selected ? feedback[selected.id] : null} onFeedback={handleFeedback} />
            <RecentUpdates updates={updates} onMarkAllRead={handleMarkAllRead} />
          </div>
        </div>
      </div>
    </div>
  )
}
