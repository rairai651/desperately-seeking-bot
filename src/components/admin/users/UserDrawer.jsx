import { motion } from 'framer-motion'
import { CalendarDays, Clock, Mail, X } from 'lucide-react'
import Avatar from '../../ui/Avatar'
import Badge from '../../ui/Badge'
import Drawer from '../../ui/Drawer'
import StatusBadge from '../shared/StatusBadge'
import { OPEN_STATUSES } from '../../../constants/admin'
import { fadeUp, stagger } from '../../../lib/motion'
import { formatDateTime, timeAgo } from '../../../lib/format'

export default function UserDrawer({ user, cases, onClose, onOpenCase }) {
  const open = cases.filter((item) => OPEN_STATUSES.includes(item.status)).length
  const resolved = cases.filter((item) => item.status === 'resolved').length

  return (
    <Drawer open={Boolean(user)} onClose={onClose} label={user ? `${user.name} profile` : 'User profile'} className="max-w-md">
      {user && (
        <motion.div variants={stagger(0.05, 0.1)} initial="hidden" animate="show" className="space-y-6">
          <motion.div variants={fadeUp} className="flex items-start justify-between">
            <div className="flex items-center gap-3.5">
              <Avatar name={user.name} size="md" className="size-12 text-base" />
              <div>
                <p className="text-lg font-semibold tracking-tight text-ink">{user.name}</p>
                <Badge tone={user.type === 'registered' ? 'brand' : 'neutral'} className="mt-1">
                  {user.type === 'registered' ? 'Registered' : 'Guest'}
                </Badge>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-1.5 text-ink-3 hover:bg-surface-2 hover:text-ink"
              aria-label="Close profile"
            >
              <X className="size-4" />
            </button>
          </motion.div>

          <motion.dl variants={fadeUp} className="space-y-2.5 text-[13px]">
            <div className="flex items-center gap-2.5 text-ink-2">
              <Mail className="size-4 text-ink-3" aria-hidden />
              <dt className="sr-only">Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div className="flex items-center gap-2.5 text-ink-2">
              <CalendarDays className="size-4 text-ink-3" aria-hidden />
              <dt className="sr-only">Joined</dt>
              <dd>Joined {formatDateTime(user.joined)}</dd>
            </div>
            <div className="flex items-center gap-2.5 text-ink-2">
              <Clock className="size-4 text-ink-3" aria-hidden />
              <dt className="sr-only">Last active</dt>
              <dd>Active {timeAgo(user.lastActive)}</dd>
            </div>
          </motion.dl>

          <motion.dl variants={fadeUp} className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line">
            {[
              ['Submissions', user.totalSubmissions],
              ['Open', open],
              ['Resolved', resolved],
            ].map(([label, value]) => (
              <div key={label} className="bg-surface px-4 py-3">
                <dt className="text-xs text-ink-3">{label}</dt>
                <dd className="mt-0.5 text-xl font-semibold text-ink tabular-nums">{value}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div variants={fadeUp}>
            <p className="mb-2 text-[13px] font-semibold text-ink">Recent cases</p>
            {cases.length ? (
              <ul className="divide-y divide-line overflow-hidden rounded-xl border border-line">
                {cases.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onOpenCase(item.id)}
                      className="flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left transition-colors hover:bg-surface-2/70"
                    >
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] text-ink-3">{item.id}</p>
                        <p className="truncate text-[13px] font-semibold text-ink">{item.title}</p>
                      </div>
                      <StatusBadge status={item.status} />
                    </button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-xl border border-dashed border-line px-4 py-6 text-center text-[13px] text-ink-3">
                No cases in the current dataset.
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </Drawer>
  )
}
