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
              <Field label="PROBLEM TITLE *"></Field>
