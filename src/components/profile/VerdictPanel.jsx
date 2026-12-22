import ProfileIcon from './ProfileIcon'
import { StatusChip } from './SubmissionsPanel'
import { formatDay } from '../../data/profile'

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

// Opens a print-ready copy of the verdict; the browser's print dialog can "Save as PDF".
function printVerdict(item) {
  const w = window.open('', '_blank')
  if (!w) return
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>Verdict ${esc(item.id)}</title>
<style>
body{font-family:Georgia,serif;max-width:680px;margin:48px auto;padding:0 24px;color:#111;line-height:1.6}
small{color:#555;font-family:monospace}h1{font-size:24px;margin:8px 0 4px}h2{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:#0f766e;margin-top:28px}
.box{border:1px solid #ccc;border-radius:10px;padding:14px 16px}
</style></head><body>
<small>Desperately Seeking Bot · #${esc(item.id)}</small>
<h1>${esc(item.title)}</h1>
<small>${esc(item.category)} · Submitted ${esc(formatDay(item.submitted, true))}</small>
<h2>AI initial analysis</h2><div class="box">${esc(item.aiAnalysis ?? 'Not available')}</div>
<h2>Final verdict from our team</h2><div class="box">${esc(item.verdict)}</div>
<p><small>${esc(item.reviewer.name)} · ${esc(item.reviewer.role)} · ${esc(item.reviewer.when)}</small></p>
<p><small>AI-assisted intake with human review. AI output is an initial analysis only.</small></p>
</body></html>`)
  w.document.close()
  w.focus()
  w.print()
}

const WAITING_COPY = {
  pending: {
    title: 'Queued for review',
    body: 'Your submission is in the queue. A team member will pick it up soon and you will be notified here.',
  },
  review: {
    title: 'Under team review',
    body: 'The AI has produced an initial analysis. Our team is checking it and will publish a final verdict.',
  },
  ai_failed: {
    title: 'Team reviewing manually',
    body: 'The AI could not analyse this problem, so our team is reviewing it manually. You will be notified once a verdict is ready.',
  },
}

export default function VerdictPanel({ item, feedback, onFeedback }) {
  if (!item) {
    return (
      <aside className="dsp-glass rounded-[22px] p-6 text-[13px] text-teal-50/60">
        Select a submission to see its analysis and verdict.
      </aside>
    )
  }

  const resolved = item.status === 'resolved'
  const waiting = WAITING_COPY[item.status]

  return (
    <aside aria-live="polite" className="dsp-glass rounded-[22px] p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono-tech text-[11px] tracking-wide text-teal-300/90">#{item.id}</span>
        <StatusChip status={item.status} />
      </div>

      <h3 className="mt-4 text-[17px] font-semibold leading-snug tracking-tight text-white">{item.title}</h3>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="dsp-tag">
          <ProfileIcon name="shield" className="h-3 w-3 opacity-70" />
          {item.category}
        </span>
        <span className="dsp-tag">
          <ProfileIcon name="calendar" className="h-3 w-3 opacity-70" />
          Submitted {formatDay(item.submitted)}
        </span>
      </div>

      <div className="dsp-divider my-5" />

      {item.aiAnalysis ? (
        <div className="dsp-box dsp-box--ai">
          <p className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-teal-300/90">
            <ProfileIcon name="sparkle" className="h-3 w-3" />
            AI initial analysis
          </p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-teal-50/75">{item.aiAnalysis}</p>
        </div>
      ) : (
        <div className="dsp-box dsp-box--warn">
          <p className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-amber-200/90">
            <ProfileIcon name="alert" className="h-3 w-3" />
            AI initial analysis
          </p>
          <p className="mt-2 text-[12.5px] leading-relaxed text-teal-50/70">
            {item.status === 'ai_failed'
              ? 'The AI service was unavailable for this problem.'
              : 'AI analysis has not started yet for this problem.'}
          </p>
        </div>
      )}

      {resolved ? (
        <>
          <div className="dsp-box dsp-box--verdict mt-3.5">
            <p className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-teal-50/70">
              <ProfileIcon name="shield" className="h-3.5 w-3.5" />
              Final verdict from our team
            </p>
            <p className="mt-3 text-[13px] leading-relaxed text-[#e6efe9]">{item.verdict}</p>
            <div className="mt-4 flex items-center gap-2.5">
              <span className="dsp-reviewer">{item.reviewer.initials}</span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold text-white">{item.reviewer.name}</p>
                <p className="text-[10.5px] text-teal-50/55">
                  {item.reviewer.role} · {item.reviewer.when}
                </p>
              </div>
            </div>
          </div>

          {item.aiCorrection && (
            <p className="dsp-box dsp-box--note mt-3.5 flex items-start gap-2 text-[11.5px] leading-relaxed text-teal-50/70">
              <ProfileIcon name="check" className="mt-px h-3.5 w-3.5 text-amber-300/90" />
              {item.aiCorrection}
            </p>
          )}

          <div className="dsp-divider my-5" />

          <p className="text-[12.5px] text-teal-50/75">Did this solve your problem?</p>
          <div className="mt-3 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onFeedback(item.id, 'solved')}
              className={`dsp-btn dsp-btn--cream dsp-btn--sm ${feedback === 'solved' ? 'is-done' : ''}`}
              aria-pressed={feedback === 'solved'}
            >
              <span>{feedback === 'solved' ? 'Marked as solved' : 'Yes, solved'}</span>
              <span className="dsp-btn__arrow">
                <ProfileIcon name={feedback === 'solved' ? 'check' : 'arrow'} className="h-3 w-3" strokeWidth={2.2} />
              </span>
            </button>
            <button
              type="button"
              onClick={() => onFeedback(item.id, 'need_help')}
              className={`dsp-btn dsp-btn--ghost dsp-btn--sm ${feedback === 'need_help' ? 'is-done' : ''}`}
              aria-pressed={feedback === 'need_help'}
            >
              Still need help
            </button>
          </div>

          {feedback === 'need_help' && (
            <p className="mt-3 text-[11.5px] leading-relaxed text-teal-50/60">
              Thanks for letting us know — your team will take another look at this case.
            </p>
          )}

          <button
            type="button"
            onClick={() => printVerdict(item)}
            className="mt-5 inline-flex items-center gap-1.5 text-[12px] text-teal-300 transition-colors hover:text-teal-100"
          >
            Download verdict (PDF)
            <ProfileIcon name="arrow" className="h-3.5 w-3.5" />
          </button>
        </>
      ) : (
        <div className="dsp-box dsp-box--verdict mt-3.5">
          <p className="flex items-center gap-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-teal-50/70">
            <ProfileIcon name="clock" className="h-3.5 w-3.5" />
            {waiting.title}
          </p>
          <p className="mt-3 text-[12.5px] leading-relaxed text-teal-50/70">{waiting.body}</p>
          <p className="mt-3 text-[11px] text-teal-50/45">
            AI output is an initial analysis only and is not the final decision.
          </p>
        </div>
      )}
    </aside>
  )
}
