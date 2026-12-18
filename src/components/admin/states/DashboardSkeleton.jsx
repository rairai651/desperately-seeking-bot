import { motion } from 'framer-motion'
import Skeleton from '../../ui/Skeleton'

/** Mirrors the real layout so nothing jumps when data arrives. */
export default function DashboardSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      role="status"
      aria-label="Loading dashboard"
      className="space-y-6"
    >
      <div className="space-y-2">
        <Skeleton className="h-3.5 w-40" />
        <Skeleton className="h-8 w-72" />
        <Skeleton className="h-3.5 w-96 max-w-full" />
      </div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3 xl:grid-cols-5">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className={`space-y-3 bg-surface px-5 py-4 ${i === 4 ? 'col-span-2 sm:col-span-2 xl:col-span-1' : ''}`}>
            <Skeleton className="h-3 w-24" />
            <Skeleton className="h-7 w-16" />
            <Skeleton className="h-3 w-28" />
          </div>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="h-[380px] rounded-2xl border border-line bg-surface p-5">
          <Skeleton className="h-4 w-48" />
          <div className="mt-10 flex h-56 items-end gap-3">
            {Array.from({ length: 14 }, (_, i) => (
              <Skeleton key={i} className="flex-1 rounded-t-md rounded-b-none" style={{ height: `${40 + ((i * 37) % 55)}%` }} />
            ))}
          </div>
        </div>
        <div className="space-y-5 rounded-2xl border border-line bg-surface p-5">
          <Skeleton className="h-4 w-32" />
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-1.5 w-full" />
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
        <div className="rounded-2xl border border-line bg-surface">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="space-y-2 border-b border-line px-5 py-4 last:border-0">
              <Skeleton className="h-2.5 w-24" />
              <Skeleton className="h-3.5 w-2/3" />
              <Skeleton className="h-2.5 w-32" />
            </div>
          ))}
        </div>
        <div className="hidden h-96 rounded-2xl border border-line bg-surface xl:block" />
      </div>
    </motion.div>
  )
}
