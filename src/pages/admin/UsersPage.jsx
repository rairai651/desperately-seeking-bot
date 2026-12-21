import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Users } from 'lucide-react'
import Card from '../../components/ui/Card'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import FilterChips from '../../components/ui/FilterChips'
import PageTitle from '../../components/admin/shared/PageTitle'
import MiniStats from '../../components/admin/shared/MiniStats'
import EmptyState from '../../components/admin/shared/EmptyState'
import UserDrawer from '../../components/admin/users/UserDrawer'
import { useAdmin } from '../../context/admin/adminContext'
import { OPEN_STATUSES } from '../../constants/admin'
import { hoursSince, matchesQuery } from '../../lib/filters'
import { ease, stagger } from '../../lib/motion'
import { formatDateTime, timeAgo } from '../../lib/format'
import { cn } from '../../lib/cn'

const GRID = 'md:grid md:grid-cols-[minmax(0,1fr)_100px_100px_90px_120px] md:items-center md:gap-4'

export default function UsersPage() {
  const { data, submissions, search, openSheet } = useAdmin()
  const [filter, setFilter] = useState('all')
  const [activeUserId, setActiveUserId] = useState(null)

  // Attach each user's cases from the live submissions list.
  const users = useMemo(
    () =>
      data.users.map((user) => {
        const cases = submissions.filter((item) => item.user.name === user.name)
        return { ...user, cases, open: cases.filter((item) => OPEN_STATUSES.includes(item.status)).length }
      }),
    [data.users, submissions],
  )

  const filters = [
    { value: 'all', label: 'All users', count: users.length },
    { value: 'registered', label: 'Registered', count: users.filter((u) => u.type === 'registered').length },
    { value: 'guest', label: 'Guests', count: users.filter((u) => u.type === 'guest').length },
    { value: 'open', label: 'With open cases', count: users.filter((u) => u.open > 0).length },
  ]

  const visible = users.filter(
    (user) =>
      matchesQuery(search, user.name, user.email) &&
      (filter === 'all' || (filter === 'open' ? user.open > 0 : user.type === filter)),
  )

  const activeUser = users.find((user) => user.id === activeUserId) ?? null
  const newThisWeek = users.filter((u) => hoursSince(u.joined) < 7 * 24).length

  return (
    <motion.div variants={stagger(0.08)} initial="hidden" animate="show" className="space-y-6">
      <PageTitle
        title="Users"
        description="People who have submitted problems. Contact details are masked; open a profile to see their cases."
      />

      <MiniStats
        items={[
          { label: 'Total users', value: users.length },
          { label: 'Registered', value: users.filter((u) => u.type === 'registered').length },
          { label: 'With open cases', value: users.filter((u) => u.open > 0).length, tone: 'amber' },
          { label: 'Joined this week', value: newThisWeek, tone: 'green' },
        ]}
      />

      <Card className="overflow-hidden">
        <div className="p-5 pb-4">
          <FilterChips label="Filter users" options={filters} value={filter} onChange={setFilter} />
        </div>

        <div
          className={cn(
            'hidden border-y border-line bg-surface-2/50 px-5 py-2 text-[11px] font-semibold tracking-[0.06em] text-ink-3 uppercase md:grid',
            GRID,
          )}
          aria-hidden
        >
          <span>User</span>
          <span>Type</span>
          <span>Submissions</span>
          <span>Open</span>
          <span className="text-right">Last active</span>
        </div>

        <AnimatePresence mode="popLayout" initial={false}>
          {visible.length > 0 ? (
            <motion.ul key={filter + search} initial="hidden" animate="show" className="border-t border-line md:border-t-0">
              {visible.map((user, index) => (
                <motion.li
                  key={user.id}
                  variants={{
                    hidden: { opacity: 0, y: 6 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease, delay: index * 0.025 } },
                  }}
                  className="border-b border-line last:border-b-0"
                >
                  <button
                    type="button"
                    onClick={() => setActiveUserId(user.id)}
                    className={cn('w-full px-5 py-3 text-left transition-colors hover:bg-surface-2/70', GRID)}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar name={user.name} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">{user.name}</p>
                        <p className="truncate text-xs text-ink-3">
                          {user.email}
                          <span className="md:hidden"> · {user.totalSubmissions} submissions</span>
                        </p>
                      </div>
                    </div>
                    <div className="hidden md:block">
                      <Badge tone={user.type === 'registered' ? 'brand' : 'neutral'}>
                        {user.type === 'registered' ? 'Registered' : 'Guest'}
                      </Badge>
                    </div>
                    <span className="hidden text-sm text-ink tabular-nums md:block">{user.totalSubmissions}</span>
                    <span className="hidden md:block">
                      {user.open > 0 ? (
                        <Badge tone="amber" dot>
                          {user.open}
                        </Badge>
                      ) : (
                        <span className="text-sm text-ink-3">—</span>
                      )}
                    </span>
                    <div className="hidden text-right md:block">
                      <p className="text-[13px] text-ink-2">{timeAgo(user.lastActive)}</p>
                      <p className="text-[11px] text-ink-3">Joined {formatDateTime(user.joined).split(',')[0]}</p>
                    </div>
                  </button>
                </motion.li>
              ))}
            </motion.ul>
          ) : (
            <EmptyState key="empty" icon={Users} title="No users match" description="Try another filter or search term." />
          )}
        </AnimatePresence>
      </Card>

      <UserDrawer
        user={activeUser}
        cases={activeUser?.cases ?? []}
        onClose={() => setActiveUserId(null)}
        onOpenCase={(id) => {
          setActiveUserId(null)
          openSheet(id)
        }}
      />
    </motion.div>
  )
}
