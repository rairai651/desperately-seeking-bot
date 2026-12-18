import { Link } from 'react-router-dom'

const steps = [
  {
    number: '01',
    title: 'Submit Your Problem',
    description:
      'Share your problem title, category, and detailed description using our validated submission form.',
  },
  {
    number: '02',
    title: 'Get Initial AI Analysis',
    description:
      'Our AI chatbot analyzes your actual submission and provides structured suggestions—treated as an initial guide, not the final decision.',
  },
  {
    number: '03',
    title: 'Manual Team Review',
    description:
      'Our team reviews your submission manually and publishes status updates and the final verdict to your profile.',
  },
]

export default function Home() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-100">
              AI-Assisted Intake + Human Review
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Desperately Seeking Bot
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Submit your problems online, receive an immediate AI-powered initial
              analysis and interactive guidance, and stay informed while our team
              completes a manual review for the final result.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/submit"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold text-sm sm:text-base hover:bg-indigo-700 transition-colors"
              >
                Submit a Problem
              </Link>
              <Link
                to="/result"
                className="inline-flex items-center justify-center px-5 py-3 rounded-xl border border-slate-300 bg-white text-slate-800 font-semibold text-sm sm:text-base hover:bg-slate-50 transition-colors"
              >
                View Result &amp; Chat
              </Link>
              <Link
                to="/archives"
                className="inline-flex items-center justify-center px-4 py-3 rounded-xl text-slate-600 font-medium text-sm hover:text-slate-900"
              >
                Browse Archives →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-slate-900 text-slate-100 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Workflow Preview</span>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-medium">
                  Initial AI Draft
                </span>
              </div>
              <div className="space-y-3 text-sm">
                <div className="rounded-xl bg-slate-800/90 p-3.5 border border-slate-700">
                  <p className="text-slate-400 text-xs mb-1">1. Submission</p>
                  <p className="font-medium">Form validation + instant analysis request</p>
                </div>
                <div className="rounded-xl bg-slate-800/90 p-3.5 border border-slate-700">
                  <p className="text-slate-400 text-xs mb-1">2. AI Chatbot</p>
                  <p className="font-medium">Dynamic suggestions &amp; follow-up chat</p>
                </div>
                <div className="rounded-xl bg-amber-950/60 p-3.5 border border-amber-500/40">
                  <p className="text-amber-300 text-xs font-semibold mb-1">
                    3. Manual Review Notice
                  </p>
                  <p className="text-amber-100/90 text-xs leading-relaxed">
                    Final decisions are verified manually by our team and shown in
                    your profile.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="max-w-2xl mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            How It Works
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Designed for fast initial triage without replacing human accountability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3"
            >
              <span className="text-xs font-bold tracking-wider text-indigo-600">
                STEP {step.number}
              </span>
              <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="rounded-2xl bg-indigo-600 text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-1.5 max-w-xl">
            <h2 className="text-2xl font-bold">Have an issue that needs analysis?</h2>
            <p className="text-indigo-100 text-sm sm:text-base">
              Start with an AI-generated initial breakdown and let our review team
              follow up with the final decision.
            </p>
          </div>
          <Link
            to="/submit"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-indigo-700 font-semibold text-sm hover:bg-indigo-50 transition-colors shrink-0"
          >
            Go to Submission Form
          </Link>
        </div>
      </section>
    </div>
  )
}
