import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

const ARCHIVE_ITEMS = [
  {
    id: 'DSB-1042',
    title: 'Suspicious viral claim',
    summary:
      'A widely shared post was checked against reliable sources before a verdict was shared.',
    category: 'Misinformation',
    status: 'Verified',
    dateLabel: 'Nov 2026',
    aiDraft:
      'Initial AI scan flagged missing primary citations and recycled screenshots from an earlier campaign.',
    manualNote:
      'Our team will review your submission manually and provide you with the final result. The AI-generated response is an initial analysis and should not be considered the final decision.',
  },
  {
    id: 'DSB-1038',
    title: 'Account-access issue',
    summary:
      'A locked-out user was guided through safe recovery steps and regained access.',
    category: 'Account & Access',
    status: 'Resolved',
    dateLabel: 'Nov 2026',
    aiDraft:
      'Likely caused by repeated failed MFA prompts or cached session tokens.',
    manualNote:
      'Our team will review your submission manually and provide you with the final result. The AI-generated response is an initial analysis and should not be considered the final decision.',
  },
  {
    id: 'DSB-1033',
    title: 'Campus service problem',
    summary:
      'A recurring campus service fault was documented and passed to the responsible team.',
    category: 'Campus Services',
    status: 'Under Review',
    dateLabel: 'Nov 2026',
    aiDraft:
      'Pattern suggests peak-hour queue bottlenecks; verified desk logs are needed before closing.',
    manualNote:
      'Our team will review your submission manually and provide you with the final result. The AI-generated response is an initial analysis and should not be considered the final decision.',
  },
  {
    id: 'DSB-1027',
    title: 'Fake exam postponement notice',
    summary:
      'A screenshot of a notice was checked against official announcements before a verdict was shared.',
    category: 'Misinformation',
    status: 'Verified',
    dateLabel: 'Oct 2026',
    aiDraft:
      'Typography mismatch and absence of an official registrar reference code detected.',
    manualNote:
      'Our team will review your submission manually and provide you with the final result. The AI-generated response is an initial analysis and should not be considered the final decision.',
  },
  {
    id: 'DSB-1024',
    title: 'Health remedy claim in group chat',
    summary:
      'A circulating remedy claim was reviewed against reliable health guidance.',
    category: 'Health Claims',
    status: 'Under Review',
    dateLabel: 'Oct 2026',
    aiDraft:
      'No peer-reviewed evidence supports the dosage claim; marked for specialist verification.',
    manualNote:
      'Our team will review your submission manually and provide you with the final result. The AI-generated response is an initial analysis and should not be considered the final decision.',
  },
  {
    id: 'DSB-1019',
    title: 'Scholarship circular authenticity',
    summary:
      'A shared circular was checked for source, dates, and application details.',
    category: 'Community',
    status: 'Verified',
    dateLabel: 'Sep 2026',
    aiDraft:
      'Domain link differs from the official portal; awaiting final confirmation from coordinators.',
    manualNote:
      'Our team will review your submission manually and provide you with the final result. The AI-generated response is an initial analysis and should not be considered the final decision.',
  },
  {
    id: 'DSB-1015',
    title: 'Campus Wi-Fi outage complaint',
    summary:
      'Repeated connection drops were documented and passed to the network team.',
    category: 'Technical Support',
    status: 'Resolved',
    dateLabel: 'Sep 2026',
    aiDraft:
      'DHCP lease drops during evening hours indicate access-point saturation.',
    manualNote:
      'Our team will review your submission manually and provide you with the final result. The AI-generated response is an initial analysis and should not be considered the final decision.',
  },
  {
    id: 'DSB-1011',
    title: 'App login error after update',
    summary:
      'Users unable to sign in after an update were given a verified workaround.',
    category: 'Technical Support',
    status: 'Resolved',
    dateLabel: 'Sep 2026',
    aiDraft:
      'Stale auth cookie after version bump; clearing app storage restores sign-in.',
    manualNote:
      'Our team will review your submission manually and provide you with the final result. The AI-generated response is an initial analysis and should not be considered the final decision.',
  },
  {
    id: 'DSB-1006',
    title: 'Edited photo claim',
    summary:
      'An edited image shared as evidence was compared with the original source.',
    category: 'Misinformation',
    status: 'Verified',
    dateLabel: 'Aug 2026',
    aiDraft:
      'Cropping and lighting adjustments detected around the timestamp region.',
    manualNote:
      'Our team will review your submission manually and provide you with the final result. The AI-generated response is an initial analysis and should not be considered the final decision.',
  },
]

const CATEGORIES = [
  'All',
  'Misinformation',
  'Account & Access',
  'Campus Services',
  'Technical Support',
  'Health Claims',
  'Community',
]

const STATUSES = ['All Statuses', 'Verified', 'Resolved', 'Under Review']

const STATUS_BADGE = {
  Verified: 'bg-emerald-400/15 text-emerald-200 border-emerald-300/30',
  Resolved: 'bg-teal-400/15 text-teal-200 border-teal-300/30',
  'Under Review': 'bg-amber-400/15 text-amber-200 border-amber-300/30',
}

export default function ProblemArchives() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [status, setStatus] = useState('All Statuses')
  const [sortOrder, setSortOrder] = useState('newest')
  const [visibleCount, setVisibleCount] = useState(6)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 350)
    return () => clearTimeout(timer)
  }, [])

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()

    const list = ARCHIVE_ITEMS.filter((item) => {
      const matchesCategory = category === 'All' || item.category === category
      const matchesStatus = status === 'All Statuses' || item.status === status
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)

      return matchesCategory && matchesStatus && matchesQuery
    })

    return sortOrder === 'oldest' ? [...list].reverse() : list
  }, [query, category, status, sortOrder])

  const shownItems = filteredItems.slice(0, visibleCount)
  const hasMore = visibleCount < filteredItems.length

  const resetFilters = () => {
    setQuery('')
    setCategory('All')
    setStatus('All Statuses')
    setSortOrder('newest')
    setVisibleCount(6)
    setHasError(false)
  }

  return (
    <div className="min-h-screen bg-[#041316] text-slate-100 pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        {/* Hero */}
        <section className="rounded-3xl border border-teal-300/15 bg-gradient-to-br from-[#0e2d33] via-[#092025] to-[#051518] p-6 sm:p-10 shadow-2xl">
          <p className="text-xs uppercase tracking-[0.2em] text-teal-300/80 mb-3">
            Problem Archives
          </p>
          <h1 className="font-editorial-accent italic text-4xl sm:text-6xl text-[#eef5f3] leading-tight">
            Explore Previous Problems.
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300/85 leading-relaxed">
            Anonymised past submissions with AI analysis and human-reviewed outcomes. Personal
            details are always hidden.
          </p>

          {/* Search & Filters */}
          <div className="mt-7 space-y-4">
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setVisibleCount(6)
              }}
              placeholder="Search problems, categories or keywords..."
              aria-label="Search problems"
              className="w-full rounded-xl border border-teal-200/20 bg-[#041518]/80 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-400 focus:border-teal-300/60 focus:outline-none"
            />

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = category === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setCategory(cat)
                      setVisibleCount(6)
                    }}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition ${
                      active
                        ? 'bg-teal-300 text-[#05181b] border-teal-200'
                        : 'bg-white/5 text-slate-200 border-white/15 hover:border-teal-300/40'
                    }`}
                  >
                    {cat}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-2">
                {STATUSES.map((st) => {
                  const active = status === st
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        setStatus(st)
                        setVisibleCount(6)
                      }}
                      className={`rounded-lg px-3 py-1.5 text-xs border transition ${
                        active
                          ? 'bg-teal-400/20 text-teal-200 border-teal-300/50'
                          : 'bg-transparent text-slate-300 border-white/15 hover:border-white/30'
                      }`}
                    >
                      {st}
                    </button>
                  )
                })}
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-300">
                <span>Sort:</span>
                <select
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="rounded-lg border border-white/15 bg-[#061b1f] px-3 py-1.5 text-xs text-slate-100 focus:border-teal-300/50 focus:outline-none"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </label>
            </div>
          </div>
        </section>

        {/* States & Grid */}
        {hasError ? (
          <div className="rounded-2xl border border-rose-400/30 bg-rose-950/30 p-8 text-center space-y-3">
            <p className="text-base font-medium text-rose-200">
              Could not load archived problems right now.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full bg-teal-300 px-5 py-2 text-xs font-semibold text-[#05181b]"
            >
              Retry
            </button>
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-52 rounded-2xl border border-white/10 bg-white/[0.04] animate-pulse p-5"
              />
            ))}
          </div>
        ) : shownItems.length === 0 ? (
          <div className="rounded-2xl border border-white/15 bg-white/[0.04] p-10 text-center space-y-4">
            <p className="text-base text-slate-200">
              No archived problems match your current search or filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-full border border-teal-300/40 px-5 py-2 text-xs font-medium text-teal-200 hover:bg-teal-400/10"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {shownItems.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-teal-200/15 bg-white/[0.04] backdrop-blur-md p-5 flex flex-col justify-between gap-4 hover:border-teal-300/40 transition"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-xs text-teal-200/80">
                      Ref {item.id}
                    </span>
                    <span
                      className={`text-[11px] px-2.5 py-0.5 rounded-full border ${
                        STATUS_BADGE[item.status] || 'bg-white/10 text-slate-200 border-white/15'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                  <p className="text-sm text-slate-300/85 leading-relaxed">{item.summary}</p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span>
                    {item.category} · {item.dateLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="font-medium text-teal-200 hover:text-teal-100"
                  >
                    View details →
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}

        {!isLoading && !hasError && hasMore && (
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setVisibleCount((prev) => prev + 3)}
              className="rounded-full bg-[#e6efe9] text-[#071d20] px-6 py-2.5 text-sm font-semibold hover:bg-teal-200 transition"
            >
              Load More Problems
            </button>
          </div>
        )}

        {/* Manual Review Trust Banner */}
        <section className="rounded-2xl border border-amber-300/25 bg-amber-500/[0.06] p-6 space-y-1.5">
          <p className="text-xs uppercase tracking-[0.18em] text-amber-200/90">
            Manual Review & Trust
          </p>
          <h3 className="font-editorial-accent italic text-2xl text-amber-50">
            Personal information is never shown in the archives.
          </h3>
          <p className="text-sm text-amber-100/85">
            AI analysis is preliminary — final outcomes are confirmed by manual review.
          </p>
        </section>

        {/* CTA */}
        <section className="rounded-3xl border border-teal-300/15 bg-white/[0.03] p-8 text-center space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-teal-300/80">Get Started</p>
          <h2 className="font-editorial-accent italic text-3xl sm:text-4xl text-white">
            Have a problem of your own?
          </h2>
          <Link
            to="/submit"
            className="inline-flex items-center gap-2 rounded-full bg-teal-300 px-6 py-3 text-sm font-semibold text-[#05181b] hover:bg-teal-200 transition"
          >
            Submit a Problem →
          </Link>
        </section>
      </div>

      {/* Details Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          <div className="w-full max-w-xl rounded-2xl border border-teal-300/25 bg-[#081f24] p-6 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono-tech text-xs text-teal-200/80">
                  Ref {selectedItem.id} · {selectedItem.category} · {selectedItem.dateLabel}
                </p>
                <h3 className="text-xl font-semibold text-white mt-1">{selectedItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-lg border border-white/15 px-3 py-1 text-xs text-slate-200 hover:bg-white/10"
              >
                Close
              </button>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed">{selectedItem.summary}</p>

            <div className="rounded-xl border border-teal-300/20 bg-teal-950/40 p-4 space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-200">
                AI Initial Analysis
              </p>
              <p className="text-sm text-slate-200">{selectedItem.aiDraft}</p>
            </div>

            <div className="rounded-xl border border-amber-300/30 bg-amber-500/10 p-4 space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-200">
                Manual Review Notice
              </p>
              <p className="text-sm text-amber-100">{selectedItem.manualNote}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}