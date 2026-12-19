import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { HeroMascotScene } from '../components/mascot/HeroMascotScene'
import VellumFolders from '../components/VellumFolders'
import { AwardBadge } from '../components/HeroKineticCopy'

const AUTH_FLAG = 'dsb_just_authed'

const strips = [
  'AI Problem Analysis',
  'Smart Problem Tracking',
  'Human-Led Review',
  'Clear Verdict Updates',
]

export default function Home() {
  const heroSectionRef = useRef(null)
  const heroStageRef = useRef(null)
  const replayTimerRef = useRef(null)
  const [playKey, setPlayKey] = useState(0)
  const [isReplaying, setIsReplaying] = useState(false)

  useEffect(() => {
    if (sessionStorage.getItem(AUTH_FLAG) === '1') {
      sessionStorage.removeItem(AUTH_FLAG)
    }
    return () => {
      if (replayTimerRef.current) clearTimeout(replayTimerRef.current)
    }
  }, [])

  const triggerDrop = () => {
    setPlayKey((k) => k + 1)
    setIsReplaying(true)
    if (replayTimerRef.current) clearTimeout(replayTimerRef.current)
    replayTimerRef.current = setTimeout(() => setIsReplaying(false), 750)
  }

  const handleHeroPointerMove = (e) => {
    const el = heroSectionRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    el.style.setProperty('--mx', `${x.toFixed(1)}%`)
    el.style.setProperty('--my', `${y.toFixed(1)}%`)
  }

  return (
    <div className="bg-[#041316] text-slate-100 overflow-x-clip">
      <section
        ref={heroSectionRef}
        onPointerMove={handleHeroPointerMove}
        style={{ '--mx': '72%', '--my': '48%' }}
        className="relative overflow-x-clip overflow-y-visible border-b border-teal-400/15 bg-[linear-gradient(180deg,#061e23_0%,#041316_100%)]"
      >
        <div className="pointer-events-none absolute inset-0 hero-grid-bg" />
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(520px circle at var(--mx) var(--my), rgba(45, 212, 191, 0.14), transparent 60%)',
          }}
        />
        <div className="pointer-events-none absolute right-[8%] top-[10%] h-[420px] w-[420px] rounded-full bg-teal-400/[0.16] blur-[95px] aurora-drift" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-[96px] pb-10 lg:pt-[108px] lg:pb-12 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-6 space-y-6 relative z-30">
              <div className="hero-reveal inline-flex items-center gap-2.5 rounded-full border border-teal-300/25 bg-teal-400/[0.07] px-3.5 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-teal-300 live-pulse" />
                <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-teal-200/95">
                  Intelligent Intake · Human Verification
                </span>
              </div>

              <h1 className="text-[3.8rem] sm:text-[5.25rem] lg:text-[5rem] xl:text-[6.25rem] leading-[0.96] text-white hero-brand-reveal">
                <span className="block font-brand-award font-medium tracking-[-0.032em] text-pearl-luxury pr-2 pb-1 lg:whitespace-nowrap">
                  Desperately
                </span>
                <span className="block font-editorial-accent font-normal italic text-shimmer pr-3 pb-1.5 text-[1.12em] leading-[0.98] tracking-[-0.015em] lg:whitespace-nowrap -mt-1">
                  Seeking Bot.
                </span>
              </h1>

              <div
                aria-hidden="true"
                className="hero-tagline-rule mt-5 sm:mt-6 h-px w-20 bg-gradient-to-r from-teal-300/85 via-cyan-200/45 to-transparent"
              />

              <p className="hero-tagline-reveal font-tagline-serif mt-4 text-[1.55rem] sm:text-[1.85rem] lg:text-[1.85rem] xl:text-[2.15rem] leading-[1.2] tracking-[-0.008em] text-teal-50/90">
                <span className="block font-medium text-teal-50/92 pb-0.5 sm:whitespace-nowrap">
                  Bring the Problem.
                </span>
                <span className="block italic font-medium tagline-clarity-accent pr-2 pb-1 sm:whitespace-nowrap">
                  Leave With Clarity.
                </span>
              </p>

            </div>

            <div className="lg:col-span-6 relative z-10">
              <div
                ref={heroStageRef}
                className="relative h-[390px] sm:h-[460px] lg:h-[510px] w-full"
              />
            </div>
          </div>

          <div className="mt-4 flex justify-center lg:mt-0 lg:absolute lg:bottom-6 lg:right-6 relative z-30 hero-reveal delay-4">
            <button
              type="button"
              onClick={triggerDrop}
              aria-label="Replay mascot drop animation"
              title="Replay mascot drop"
              className="mascot-replay-fab group inline-flex items-center gap-2.5 rounded-full border border-cyan-300/30 bg-[#061f25]/80 pl-1.5 pr-4 py-1.5 text-cyan-100/95 hover:bg-[#082c34]/90 cursor-pointer"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cyan-300/35 bg-cyan-300/15 text-cyan-200 transition-colors duration-300 group-hover:bg-cyan-300/25 group-hover:text-white">
                <svg
                  className={`h-3.5 w-3.5 transition-transform duration-700 ease-out ${
                    isReplaying ? '-rotate-[360deg]' : 'group-hover:-rotate-180'
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </span>
              <span className="font-mono-tech text-[10.5px] font-medium uppercase tracking-[0.16em]">
                Replay Drop
              </span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_8px_rgba(103,232,249,0.95)]"
              />
            </button>
          </div>
        </div>

        <HeroMascotScene targetRef={heroStageRef} playKey={playKey} />
      </section>

      <section
        aria-label="Key Platform Features"
        className="feature-marquee relative z-20 -mt-px w-full overflow-hidden border-y border-cyan-300/15 bg-gradient-to-r from-[#041418]/80 via-[#07242a]/70 to-[#041418]/80 backdrop-blur-md shadow-[inset_0_1px_0_rgba(103,232,249,0.08),inset_0_-1px_0_rgba(45,212,191,0.08),0_0_40px_-14px_rgba(34,211,238,0.22)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_160%_at_50%_50%,rgba(34,211,238,0.12),transparent_70%)]"
        />
        <div className="feature-marquee-mask relative flex min-h-[68px] sm:min-h-[82px] lg:min-h-[94px] w-full items-center py-4">
          <div className="feature-marquee-track">
            {[0, 1].map((groupIndex) => (
              <div
                key={groupIndex}
                aria-hidden={groupIndex === 1 ? 'true' : undefined}
                className={`feature-marquee-group flex shrink-0 items-center gap-10 pr-10 sm:gap-12 sm:pr-12 lg:gap-14 lg:pr-14 ${
                  groupIndex === 1 ? 'feature-marquee-dup' : ''
                }`}
              >
                {[0, 1].map((copyIndex) =>
                  strips.map((item) => {
                    const isDup = groupIndex === 1 || copyIndex === 1
                    return (
                      <div
                        key={`${groupIndex}-${copyIndex}-${item}`}
                        aria-hidden={isDup ? 'true' : undefined}
                        className={`flex shrink-0 items-center gap-3 sm:gap-3.5 lg:gap-4 whitespace-nowrap cursor-default group ${
                          copyIndex === 1 ? 'feature-marquee-dup' : ''
                        }`}
                      >
                        <span aria-hidden="true" className="feature-marquee-dot">
                          <span className="absolute h-4 w-4 sm:h-5 sm:w-5 rounded-full bg-cyan-300/20 blur-[4px] transition-opacity duration-300 group-hover:bg-cyan-300/35" />
                          <span className="relative h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,0.95),0_0_22px_rgba(34,211,238,0.55)]" />
                        </span>
                        <span className="font-display text-[16px] sm:text-[20px] lg:text-[24px] font-bold italic leading-normal tracking-[0.005em] pr-1.5 text-teal-50/95 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_0_16px_rgba(103,232,249,0.45)]">
                          {item}
                        </span>
                      </div>
                    )
                  })
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        className="relative w-full overflow-x-clip scroll-mt-24 pt-16 sm:pt-20 lg:pt-24 pb-12 sm:pb-16 bg-gradient-to-b from-transparent via-[#04161a]/55 to-[#041316]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_62%_58%_at_50%_20%,rgba(45,212,191,0.11),transparent_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#041316]"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-2 sm:mb-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-400/[0.06] px-3.5 py-1 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-300/90 shadow-[0_0_8px_rgba(94,234,212,0.8)]" />
              <span className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-teal-200/90">
                How It Works
              </span>
            </div>

            <h2 className="font-display text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] font-semibold tracking-[-0.032em] leading-[1.04] text-white mt-4">
              From Problem to{' '}
              <span className="inline-block font-editorial-accent font-normal italic text-shimmer pr-2 text-[1.12em]">
                Possibility.
              </span>
            </h2>

            <div
              aria-hidden="true"
              className="mx-auto mt-5 h-px w-16 bg-gradient-to-r from-transparent via-teal-300/75 to-transparent"
            />

            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-teal-100/70 max-w-lg mx-auto">
              Open each folder below to trace how an unverified problem becomes a structured, human-checked verdict.
            </p>
          </div>

          <VellumFolders />

          <div className="mt-10 sm:mt-14 relative overflow-hidden rounded-2xl border border-teal-300/15 bg-gradient-to-r from-[#061e23]/80 via-[#082930]/70 to-[#061e23]/80 backdrop-blur-md px-6 py-7 sm:px-9 sm:py-8 shadow-[inset_0_1px_0_rgba(103,232,249,0.09),0_24px_60px_-28px_rgba(20,184,166,0.3)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full bg-teal-300/10 blur-3xl"
            />
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-teal-300/80">
                  Ready When You Are
                </p>
                <p className="font-display text-[1.35rem] sm:text-[1.6rem] font-medium tracking-[-0.02em] text-white mt-1.5">
                  Bring the problem.{' '}
                  <span className="font-editorial-accent font-normal italic text-teal-300 text-[1.08em] pr-1">
                    Leave with clarity.
                  </span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  to="/submit"
                  className="inline-flex items-center gap-2 rounded-full bg-teal-300 px-5 py-2.5 text-[13.5px] font-semibold text-[#04161a] shadow-[0_0_24px_-6px_rgba(94,234,212,0.75)] transition-all duration-200 hover:bg-teal-200 hover:-translate-y-px"
                >
                  Submit a Problem
                  <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </Link>
                <Link
                  to="/archives"
                  className="inline-flex items-center rounded-full border border-teal-300/25 bg-teal-400/[0.06] px-5 py-2.5 text-[13.5px] font-medium text-teal-100/95 backdrop-blur-sm transition-all duration-200 hover:bg-teal-400/[0.12] hover:border-teal-200/40"
                >
                  Explore Archives
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
