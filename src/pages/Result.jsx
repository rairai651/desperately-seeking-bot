import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const categories = [
  'Technical Issue',
  'Account & Access',
  'Contest Related',
  'Content & Information',
  'Other',
]

const REVIEW_NOTICE =
  'Our team will review your submission manually and provide you with the final result. The AI-generated response is an initial analysis and should not be considered the final decision.'

function getSubmittedProblem(locationState) {
  const fromRoute =
    locationState?.problem ||
    locationState?.submission ||
    locationState?.formData ||
    locationState

  if (fromRoute && typeof fromRoute === 'object' && (fromRoute.title || fromRoute.description)) {
    return {
      name: fromRoute.name || fromRoute.userName || '',
      email: fromRoute.email || '',
      title: fromRoute.title || fromRoute.problemTitle || '',
      category: fromRoute.category || fromRoute.problemCategory || 'Other',
      description: fromRoute.description || fromRoute.problemDescription || '',
    }
  }

  // Supports a submission saved by another page without requiring changes here.
  for (const key of ['submittedProblem', 'problemSubmission', 'problemData']) {
    try {
      const saved = sessionStorage.getItem(key)
      if (!saved) continue
      const parsed = JSON.parse(saved)
      if (parsed && (parsed.title || parsed.description)) {
        return {
          name: parsed.name || parsed.userName || '',
          email: parsed.email || '',
          title: parsed.title || parsed.problemTitle || '',
          category: parsed.category || parsed.problemCategory || 'Other',
          description: parsed.description || parsed.problemDescription || '',
        }
      }
    } catch {
      // Ignore malformed optional session data and show the manual entry state.
    }
  }

  return null
}

function extractAIResponse(data) {
  if (typeof data === 'string') return data
  return (
    data?.analysis ||
    data?.initialAnalysis ||
    data?.response ||
    data?.answer ||
    data?.message ||
    data?.result?.analysis ||
    data?.result?.response ||
    data?.data?.analysis ||
    data?.data?.response ||
    data?.choices?.[0]?.message?.content ||
    data?.candidates?.[0]?.content?.parts?.map((part) => part.text).join('\n') ||
    ''
  )
}

function Field({ label, children }) {
  return (
    <label className="block min-w-0">
      <span className="mb-2 block text-[11px] font-semibold tracking-[0.16em] text-teal-100/70">{label}</span>
      {children}
    </label>
  )
}

const inputClass =
  'w-full rounded-xl border border-white/10 bg-[#0a2528] px-4 py-3 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-teal-300/60 focus:ring-2 focus:ring-teal-300/10'

export default function Result() {
  const location = useLocation()
  const routeProblem = useMemo(() => getSubmittedProblem(location.state), [location.state])
  const [problem, setProblem] = useState(routeProblem)
  const [draft, setDraft] = useState({ title: '', category: '', description: '' })
  const [analysis, setAnalysis] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [hasAnalyzed, setHasAnalyzed] = useState(false)

  useEffect(() => {
    if (routeProblem) {
      setProblem(routeProblem)
      setAnalysis('')
      setError('')
      setHasAnalyzed(false)
    }
  }, [routeProblem])

  const canAnalyze = Boolean(problem?.title?.trim() && problem?.description?.trim())

  const analyzeProblem = useCallback(async (submittedProblem) => {
    if (!submittedProblem?.title?.trim() || !submittedProblem?.description?.trim()) {
      setError('A problem title and detailed description are required before analysis.')
      return
    }

    const endpoint = import.meta.env.VITE_AI_ENDPOINT_URL
    if (!endpoint) {
      setError('AI analysis is not configured yet. Add your backend endpoint to VITE_AI_ENDPOINT_URL in the local .env file, then restart the development server.')
      return
    }

    setLoading(true)
    setError('')
    setAnalysis('')
    setHasAnalyzed(false)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          problem: {
            name: submittedProblem.name || '',
            email: submittedProblem.email || '',
            title: submittedProblem.title.trim(),
            category: submittedProblem.category || 'Other',
            description: submittedProblem.description.trim(),
          },
          task: 'Analyze this exact user-submitted problem. Explain the likely cause and provide practical, relevant next steps. Do not invent missing facts. Clearly label this as an initial AI analysis, not a final decision.',
        }),
      })

      const contentType = response.headers.get('content-type') || ''
      const data = contentType.includes('application/json')
        ? await response.json()
        : await response.text()

      if (!response.ok) {
        const message = typeof data === 'object' ? data?.message || data?.error : data
        throw new Error(message || `The analysis service returned an error (${response.status}).`)
      }

      const generatedText = extractAIResponse(data)
      if (!generatedText.trim()) {
        throw new Error('The AI service responded, but no analysis text was found. Please check the backend response format.')
      }

      setAnalysis(generatedText)
      setHasAnalyzed(true)
    } catch (err) {
      setError(err?.message || 'We could not analyze your problem. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    if (routeProblem && !hasAnalyzed && !loading && !analysis && !error) {
      analyzeProblem(routeProblem)
    }
  }, [routeProblem, hasAnalyzed, loading, analysis, error, analyzeProblem])

  const handleDraftSubmit = (event) => {
    event.preventDefault()
    const nextProblem = {
      name: '',
      email: '',
      title: draft.title,
      category: draft.category,
      description: draft.description,
    }
    setProblem(nextProblem)
    analyzeProblem(nextProblem)
  }

  const startNewAnalysis = () => {
    setProblem(null)
    setDraft({ title: '', category: '', description: '' })
    setAnalysis('')
    setError('')
    setHasAnalyzed(false)
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#041316] px-4 pb-20 pt-28 text-slate-100 sm:px-6 lg:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-teal-400/10 blur-[120px]" />
        <div className="absolute -left-40 top-[42rem] h-80 w-80 rounded-full bg-cyan-500/10 blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(rgba(94,234,212,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(94,234,212,0.12)_1px,transparent_1px)] [background-size:54px_54px] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      </div>

      <div className="relative mx-auto max-w-4xl">
        <header className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-teal-200/15 bg-teal-200/[0.06] px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-teal-100/80">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-300" />
            PROBLEM ANALYSIS CENTER
          </div>
          <h1 className="font-editorial text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Your problem, <span className="font-editorial-accent italic text-teal-200">understood.</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Review the details and get an AI-generated initial analysis with practical next steps.
          </p>
        </header>

        {!problem ? (
          <section className="rounded-3xl border border-white/10 bg-[#0a2023]/90 p-5 shadow-2xl shadow-black/20 backdrop-blur sm:p-8">
            <div className="mb-6 flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-teal-200/15 bg-teal-200/10 text-xl text-teal-200">✳</div>
              <div>
                <h2 className="text-lg font-semibold text-white">Start a problem analysis</h2>
                <p className="mt-1 text-sm leading-6 text-slate-400">No submitted problem was passed to this page. Enter the problem below to request an analysis.</p>
              </div>
            </div>

            <form onSubmit={handleDraftSubmit} className="space-y-5">
              <Field label="PROBLEM TITLE *">
                <input className={inputClass} value={draft.title} onChange={(e) => setDraft((old) => ({ ...old, title: e.target.value }))} placeholder="Briefly describe the issue" minLength={5} maxLength={100} required />
              </Field>
              <Field label="PROBLEM CATEGORY *">
                <select className={inputClass} value={draft.category} onChange={(e) => setDraft((old) => ({ ...old, category: e.target.value }))} required>
                  <option value="">Choose a category</option>
                  {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                </select>
              </Field>
              <Field label="DETAILED DESCRIPTION *">
                <textarea className={`${inputClass} min-h-36 resize-y`} value={draft.description} onChange={(e) => setDraft((old) => ({ ...old, description: e.target.value }))} placeholder="Explain what happened, what you expected, and what went wrong..." minLength={20} maxLength={1000} required />
                <span className="mt-1 block text-right text-xs text-slate-500">{draft.description.length}/1000</span>
              </Field>
              <button type="submit" disabled={loading} className="btn-primary-sheen flex w-full items-center justify-center gap-2 rounded-xl bg-teal-300 px-5 py-3.5 text-sm font-bold text-[#062326] disabled:cursor-not-allowed disabled:opacity-60">
                Analyze this problem <span aria-hidden="true">↗</span>
              </button>
            </form>
          </section>
        ) : (
          <div className="space-y-5">
            <section className="rounded-3xl border border-white/10 bg-[#0a2023]/90 p-5 shadow-xl shadow-black/10 backdrop-blur sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] text-teal-100/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-300" /> SUBMITTED PROBLEM
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] text-slate-400">{problem.category || 'Other'}</span>
              </div>
              <h2 className="text-2xl font-semibold leading-tight text-white">{problem.title}</h2>
              <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-slate-300">{problem.description}</p>
              {(problem.name || problem.email) && (
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-xs text-slate-500">
                  {problem.name && <span>Submitted by: <strong className="font-medium text-slate-300">{problem.name}</strong></span>}
                  {problem.email && <span>Email: <strong className="font-medium text-slate-300">{problem.email}</strong></span>}
                </div>
              )}
            </section>

            <section className="overflow-hidden rounded-3xl border border-teal-200/20 bg-[#0a2023]/95 shadow-xl shadow-black/10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-200/10 text-lg text-teal-200">✧</div>
                  <div>
                    <h2 className="font-semibold text-white">AI initial analysis</h2>
                    <p className="mt-0.5 text-xs text-slate-500">Generated from the problem details above</p>
                  </div>
                </div>
                <span className="rounded-full border border-amber-200/20 bg-amber-200/[0.06] px-3 py-1 text-[10px] font-semibold tracking-wider text-amber-100">NOT A FINAL DECISION</span>
              </div>

              <div className="p-5 sm:p-7" aria-live="polite" aria-busy={loading}>
                {loading ? (
                  <div className="flex min-h-36 flex-col items-center justify-center gap-4 text-center">
                    <div className="h-9 w-9 animate-spin rounded-full border-2 border-teal-100/20 border-t-teal-200" />
                    <div>
                      <p className="font-medium text-white">Analyzing your problem...</p>
                      <p className="mt-1 text-sm text-slate-400">The AI is reviewing the details and preparing suggestions.</p>
                    </div>
                  </div>
                ) : error ? (
                  <div role="alert" className="rounded-2xl border border-rose-300/20 bg-rose-300/[0.06] p-4 sm:p-5">
                    <div className="flex items-start gap-3">
                      <span className="text-lg text-rose-200">!</span>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-rose-100">Analysis could not be completed</h3>
                        <p className="mt-1 break-words text-sm leading-6 text-rose-100/75">{error}</p>
                        <button type="button" onClick={() => analyzeProblem(problem)} className="mt-4 rounded-lg border border-rose-100/20 px-4 py-2 text-xs font-semibold text-rose-50 transition hover:bg-rose-100/10">Try again</button>
                      </div>
                    </div>
                  </div>
                ) : analysis ? (
                  <div className="whitespace-pre-wrap break-words text-sm leading-8 text-slate-200">{analysis}</div>
                ) : (
                  <p className="text-sm text-slate-400">Your AI analysis will appear here.</p>
                )}
              </div>
            </section>

            {hasAnalyzed && analysis && (
              <section className="rounded-2xl border border-amber-200/20 bg-amber-100/[0.06] p-5 sm:p-6" aria-label="Manual review notice">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-xl text-amber-200">ⓘ</span>
                  <div>
                    <h2 className="font-semibold text-amber-50">What happens next?</h2>
                    <p className="mt-2 text-sm leading-7 text-amber-50/80">{REVIEW_NOTICE}</p>
                  </div>
                </div>
              </section>
            )}

            <div className="flex flex-col-reverse justify-between gap-3 pt-1 sm:flex-row sm:items-center">
              <Link to="/submit" className="rounded-xl border border-white/10 px-5 py-3 text-center text-sm font-medium text-slate-300 transition hover:border-teal-200/30 hover:text-white">Back to problem submission</Link>
              <button type="button" onClick={startNewAnalysis} className="rounded-xl bg-teal-300 px-5 py-3 text-sm font-bold text-[#062326] transition hover:bg-teal-200">Analyze another problem <span aria-hidden="true">↗</span></button>
            </div>
          </div>
        )}

        <p className="mt-8 text-center text-xs leading-6 text-slate-500">
          AI suggestions are provided for initial guidance only. The review team is responsible for the final outcome.
        </p>
      </div>
    </main>
  )
}
