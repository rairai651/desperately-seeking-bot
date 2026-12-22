import { useMemo, useState } from 'react'
import ProfileIcon from './ProfileIcon'
import { STATUS_META, formatDay } from '../../data/profile'

const PAGE_SIZE = 6

const CHIP_BY_STATUS = {
  pending: 'dsp-chip--amber',
  review: 'dsp-chip--blue',
  ai_failed: 'dsp-chip--red',
  resolved: 'dsp-chip--green',
}

const ICON_TONE = {
  cpu: 'blue',
  lock: 'green',
  wifi: 'green',
  cap: 'amber',
  card: 'red',
  printer: 'green',
}

export function StatusChip({ status, className = '' }) {
  return (
    <span className={`dsp-chip ${CHIP_BY_STATUS[status]} ${className}`}>
      <span className="dsp-chip__dot" />
      {STATUS_META[status].label}
    </span>
  )
}

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'review', label: 'In review' },
  { key: 'resolved', label: 'Resolved' },
]

export default function SubmissionsPanel({ items, selectedId, onSelect }) {
  const [tab, setTab] = useState('all')
  const [query, setQuery] = useState('')
  const [newestFirst, setNewestFirst] = useState(true)
  const [page, setPage] = useState(1)

  const counts = useMemo(() => {
    const c = { all: items.length, pending: 0, review: 0, resolved: 0 }
    items.forEach((i) => {
      c[STATUS_META[i.status].group] += 1
    })
    return c
  }, [items])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = items.filter((i) => {
      const inTab = tab === 'all' || STATUS_META[i.status].group === tab
      const inQuery = !q || i.title.toLowerCase().includes(q) || i.id.toLowerCase().includes(q)
      return inTab && inQuery
    })
    list.sort((a, b) => (newestFirst ? b.submitted.localeCompare(a.submitted) : a.submitted.localeCompare(b.submitted)))
    return list
  }, [items, tab, query, newestFirst])

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const safePage = Math.min(page, pageCount)
  const start = (safePage - 1) * PAGE_SIZE
  const visible = filtered.slice(start, start + PAGE_SIZE)

  return (
    <section aria-labelledby="dsp-submissions-title" className="min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <h2 id="dsp-submissions-title" className="font-editorial-accent italic text-[30px] leading-none text-[#e8efe3]">
            My submissions
          </h2>
          <span className="text-[11.5px] text-teal-50/50">{items.length} problems</span>
        </div>

        <label className="dsp-search">
          <ProfileIcon name="search" className="h-3.5 w-3.5 opacity-60" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setPage(1)
            }}
            placeholder="Search by title or ID…"
            aria-label="Search submissions"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Filter by status" className="dsp-tabs">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={tab === t.key}
              onClick={() => {
                setTab(t.key)
                setPage(1)
              }}
              className={`dsp-tab ${tab === t.key ? 'dsp-tab--active' : ''}`}
            >
              {t.label}
              <span className="dsp-tab__count">{counts[t.key]}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setNewestFirst((v) => !v)
            setPage(1)
          }}
          className="inline-flex items-center gap-1.5 text-[11.5px] text-teal-50/70 transition-colors hover:text-white"
        >
          <ProfileIcon name="filter" className="h-3.5 w-3.5" />
          {newestFirst ? 'Newest first' : 'Oldest first'}
        </button>
      </div>

      <ul className="mt-4 space-y-3">
        {visible.length === 0 && (
          <li className="dsp-glass rounded-2xl px-5 py-10 text-center text-[13px] text-teal-50/60">
            No submissions match your filters.
          </li>
        )}

        {visible.map((item) => {
          const active = item.id === selectedId
          const tone = ICON_TONE[item.icon] ?? 'teal'
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                aria-pressed={active}
                className={`dsp-row ${active ? 'dsp-row--active' : ''}`}
              >
                <span className={`dsp-row__icon dsp-icon-${tone}`}>
                  <ProfileIcon name={item.icon} className="h-[18px] w-[18px]" />
                </span>

                <span className="min-w-0 flex-1 text-left">
                  <span className="font-mono-tech block text-[10px] tracking-wide text-teal-50/45">
                    #{item.id} · {formatDay(item.submitted, true)}
                  </span>
                  <span className="mt-1 block truncate text-[13.5px] font-medium text-white">{item.title}</span>
                  <span className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="dsp-tag">{item.category}</span>
                    <span
                      className={`text-[10.5px] ${item.status === 'ai_failed' ? 'text-red-300/80' : 'text-teal-50/50'}`}
                    >
                      {item.note}
                    </span>
                  </span>
                </span>

                <span className="flex shrink-0 items-center gap-3">
                  <StatusChip status={item.status} className="hidden sm:inline-flex" />
                  <span className="dsp-row__go">
                    <ProfileIcon name="chevR" className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11.5px] text-teal-50/50">
          {filtered.length === 0
            ? 'Showing 0 of 0'
            : `Showing ${start + 1}–${start + visible.length} of ${filtered.length}`}
        </p>

        <nav aria-label="Pagination" className="flex items-center gap-1.5">
          <button
            type="button"
            className="dsp-page-btn"
            onClick={() => setPage(Math.max(1, safePage - 1))}
            disabled={safePage === 1}
            aria-label="Previous page"
          >
            <ProfileIcon name="chevL" className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              className={`dsp-page-btn ${n === safePage ? 'dsp-page-btn--active' : ''}`}
              onClick={() => setPage(n)}
              aria-current={n === safePage ? 'page' : undefined}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            className="dsp-page-btn"
            onClick={() => setPage(Math.min(pageCount, safePage + 1))}
            disabled={safePage === pageCount}
            aria-label="Next page"
          >
            <ProfileIcon name="chevR" className="h-3.5 w-3.5" strokeWidth={2} />
          </button>
        </nav>
      </div>
    </section>
  )
}
