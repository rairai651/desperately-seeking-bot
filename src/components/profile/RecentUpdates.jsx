export default function RecentUpdates({ updates, onMarkAllRead }) {
  const hasUnread = updates.some((u) => u.unread)

  return (
    <section aria-labelledby="dsp-updates-title" className="dsp-glass rounded-[22px] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 id="dsp-updates-title" className="text-[14px] font-semibold text-white">
          Recent updates
        </h3>
        <button
          type="button"
          onClick={onMarkAllRead}
          disabled={!hasUnread}
          className="text-[11px] text-teal-300 transition-colors hover:text-teal-100 disabled:cursor-default disabled:text-teal-50/35"
        >
          Mark all read
        </button>
      </div>

      <ul className="mt-4 divide-y divide-white/[0.07]">
        {updates.map((u) => (
          <li key={u.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
            <span
              aria-hidden="true"
              className={`dsp-dot dsp-dot-${u.tone} ${u.unread ? '' : 'dsp-dot--read'}`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <p className={`text-[12.5px] font-medium ${u.unread ? 'text-white' : 'text-teal-50/70'}`}>{u.title}</p>
                <span className="shrink-0 text-[10.5px] text-teal-50/45">{u.time}</span>
              </div>
              <p className="mt-0.5 text-[11px] text-teal-50/50">{u.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
