import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const FOLDERS = [
  {
    id: 'submit',
    title: 'Submit',
    meta: 'Step 01 · 3 items',
    actionTo: '/submit',
    actionLabel: 'Go to Submit Problem',
    actionIcon: 'plus',
    frontClipId: 'vellum-front-flat',
    rimPath: 'M 1 86.5 Q 1 70 21 70 L 259 70 Q 279 70 279 86.5',
    backBg:
      'linear-gradient(155deg, #5e4478 0%, #2a3656 50%, #0d232b 100%)',
    glassBg:
      'linear-gradient(162deg, rgba(196, 181, 253, 0.28) 0%, rgba(118, 136, 178, 0.18) 42%, rgba(8, 22, 30, 0.78) 100%)',
    peekGlow:
      'radial-gradient(ellipse 74% 52% at 26% 36%, rgba(167, 139, 250, 0.36), transparent 72%), radial-gradient(ellipse 58% 42% at 78% 30%, rgba(45, 212, 191, 0.24), transparent 72%)',
    floorGlow:
      'radial-gradient(ellipse at center, rgba(167, 139, 250, 0.42) 0%, rgba(45, 212, 191, 0.18) 50%, transparent 74%)',
    rimStroke: 'rgba(221, 214, 254, 0.58)',
    metaClass: 'text-violet-100/70',
    btnClass:
      'bg-violet-300/15 border-violet-200/30 text-violet-50 hover:bg-violet-300/28 hover:border-violet-200/55 shadow-[0_0_16px_-4px_rgba(167,139,250,0.45)]',
    fanBias: 14,
    cards: [
      {
        tag: 'NEXT',
        meta: 'Auto Route',
        title: 'Instant Redirect',
        body: 'Triggers automatic AI analysis and redirects directly to your result page.',
        barBg: 'linear-gradient(135deg, #7c3aed 0%, #a855f7 52%, #f472b6 100%)',
        cardBg: 'linear-gradient(180deg, #1f1a33 0%, #0e131e 100%)',
        accent: '#c4b5fd',
      },
      {
        tag: 'FIELDS',
        meta: 'Case Intake',
        title: 'Category & Details',
        body: 'Include your name, email, category, and a detailed description of the issue.',
        barBg: 'linear-gradient(135deg, #ea580c 0%, #f59e0b 55%, #fde68a 100%)',
        cardBg: 'linear-gradient(180deg, #281d18 0%, #10141c 100%)',
        accent: '#fcd34d',
      },
      {
        tag: 'STEP 01',
        meta: 'Validated Form',
        title: 'Submit Your Problem',
        body: 'Share category, context, and details through a validated form.',
        barBg: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #c084fc 100%)',
        cardBg: 'linear-gradient(180deg, #181b32 0%, #0c161e 100%)',
        accent: '#a5b4fc',
      },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Chat',
    meta: 'Steps 02–03 · 3 items',
    actionTo: '/result',
    actionLabel: 'Go to Result & AI Chat',
    actionIcon: 'chat',
    frontClipId: 'vellum-front-scoop',
    rimPath:
      'M 1 96.8 Q 1 80.3 21 80.3 L 120.4 80.3 Q 142.8 80.3 156.8 71.1 Q 170.8 61.8 193.2 61.8 L 259 61.8 Q 279 61.8 279 78.3',
    backBg:
      'linear-gradient(155deg, #176c75 0%, #0e3d49 52%, #071f24 100%)',
    glassBg:
      'linear-gradient(162deg, rgba(153, 246, 228, 0.28) 0%, rgba(45, 212, 191, 0.16) 44%, rgba(5, 22, 28, 0.78) 100%)',
    peekGlow:
      'radial-gradient(ellipse 72% 52% at 32% 38%, rgba(45, 212, 191, 0.42), transparent 72%), radial-gradient(ellipse 58% 42% at 74% 28%, rgba(103, 232, 249, 0.3), transparent 72%)',
    floorGlow:
      'radial-gradient(ellipse at center, rgba(45, 212, 191, 0.5) 0%, rgba(34, 211, 238, 0.2) 50%, transparent 74%)',
    rimStroke: 'rgba(165, 243, 252, 0.66)',
    metaClass: 'text-teal-100/72',
    btnClass:
      'bg-cyan-300/16 border-cyan-200/34 text-cyan-50 hover:bg-cyan-300/28 hover:border-cyan-200/58 shadow-[0_0_16px_-4px_rgba(34,211,238,0.48)]',
    fanBias: 0,
    cards: [
      {
        tag: 'POLICY',
        meta: 'Review Notice',
        title: 'Not a Final Verdict',
        body: 'AI outputs are initial analyses only and do not constitute final verdicts.',
        barBg: 'linear-gradient(135deg, #0f766e 0%, #06b6d4 60%, #67e8f9 100%)',
        cardBg: 'linear-gradient(180deg, #0e282d 0%, #07161a 100%)',
        accent: '#67e8f9',
      },
      {
        tag: 'STEP 03',
        meta: 'Live Queue',
        title: 'Interactive Discussion',
        body: 'Ask follow-up questions in the AI chat while your case is queued.',
        barBg: 'linear-gradient(135deg, #0284c7 0%, #14b8a6 62%, #99f6e4 100%)',
        cardBg: 'linear-gradient(180deg, #0c2630 0%, #07161b 100%)',
        accent: '#5eead4',
      },
      {
        tag: 'STEP 02',
        meta: 'Initial Draft',
        title: 'AI Analysis',
        body: 'Receive an immediate initial breakdown—never treated as final.',
        barBg: 'linear-gradient(135deg, #166534 0%, #10b981 52%, #6ee7b7 100%)',
        cardBg: 'linear-gradient(180deg, #0d2a22 0%, #071717 100%)',
        accent: '#6ee7b7',
      },
    ],
  },
  {
    id: 'review',
    title: 'Human Review',
    meta: 'Step 04 · 3 items',
    actionTo: '/profile',
    actionLabel: 'Go to My Profile',
    actionIcon: 'shield',
    frontClipId: 'vellum-front-obsidian',
    rimPath:
      'M 1 94.8 Q 1 78.3 21 78.3 L 106.4 78.3 Q 131.6 78.3 148.4 69.0 Q 165.2 59.7 190.4 59.7 L 259 59.7 Q 279 59.7 279 76.2',
    backBg:
      'linear-gradient(155deg, #8b4a23 0%, #312035 48%, #0a181e 100%)',
    glassBg:
      'linear-gradient(162deg, rgba(253, 186, 116, 0.2) 0%, rgba(28, 34, 42, 0.56) 44%, rgba(6, 14, 18, 0.86) 100%)',
    peekGlow:
      'radial-gradient(ellipse 68% 48% at 28% 36%, rgba(251, 146, 60, 0.36), transparent 72%), radial-gradient(ellipse 58% 42% at 76% 32%, rgba(45, 212, 191, 0.28), transparent 72%)',
    floorGlow:
      'radial-gradient(ellipse at center, rgba(251, 146, 60, 0.34) 0%, rgba(45, 212, 191, 0.22) 52%, transparent 76%)',
    rimStroke: 'rgba(254, 215, 170, 0.44)',
    metaClass: 'text-amber-100/68',
    btnClass:
      'bg-teal-300/12 border-teal-200/28 text-teal-100 hover:bg-teal-300/25 hover:border-teal-200/52 shadow-[0_0_16px_-4px_rgba(45,212,191,0.38)]',
    fanBias: -14,
    cards: [
      {
        tag: 'ARCHIVES',
        meta: 'Public Repo',
        title: 'Resolved Cases',
        body: 'Browse previously resolved solutions with personal details hidden.',
        barBg: 'linear-gradient(135deg, #0e7490 0%, #14b8a6 58%, #5eead4 100%)',
        cardBg: 'linear-gradient(180deg, #13252a 0%, #0b171b 100%)',
        accent: '#5eead4',
      },
      {
        tag: 'PROFILE',
        meta: 'Status Updates',
        title: 'Final Verdict',
        body: 'View saved submissions, status updates, and team decisions in one place.',
        barBg: 'linear-gradient(135deg, #c2410c 0%, #f59e0b 58%, #fde047 100%)',
        cardBg: 'linear-gradient(180deg, #251916 0%, #120f12 100%)',
        accent: '#fdba74',
      },
      {
        tag: 'STEP 04',
        meta: 'Manual Check',
        title: 'Human Review',
        body: 'Our team verifies manually and posts the final decision.',
        barBg: 'linear-gradient(135deg, #be185d 0%, #f97316 58%, #2dd4bf 100%)',
        cardBg: 'linear-gradient(180deg, #1d1a24 0%, #0d1418 100%)',
        accent: '#67e8f9',
      },
    ],
  },
]

// Rest = deeply tucked inside glass pocket; Hover = gentle ~20px top peek; Open = 100% visible above lip
function getCardVars(idx, fanBias) {
  const presets = [
    {
      cx: -4, cy: -6, cr: -0.9, cs: 0.94,
      hx: -10, hy: -26, hr: -2.2, hs: 0.95,
      ox: -108 + fanBias, oy: -194, or: -13, os: 1.0,
      tdOpen: '0ms', tdHover: '0ms', tdClose: '50ms',
    },
    {
      cx: 4, cy: 0, cr: 0.8, cs: 0.97,
      hx: 10, hy: -18, hr: 1.8, hs: 0.98,
      ox: 108 + fanBias, oy: -194, or: 13, os: 1.0,
      tdOpen: '45ms', tdHover: '25ms', tdClose: '25ms',
    },
    {
      cx: 0, cy: 6, cr: 0, cs: 1.0,
      hx: 0, hy: -12, hr: 0, hs: 1.0,
      ox: 0 + fanBias * 0.25, oy: -212, or: 0, os: 1.02,
      tdOpen: '90ms', tdHover: '45ms', tdClose: '0ms',
    },
  ]
  const c = presets[idx] ?? presets[2]
  return {
    '--cx': `${c.cx}px`,
    '--cy': `${c.cy}px`,
    '--cr': `${c.cr}deg`,
    '--cs': c.cs,
    '--hx': `${c.hx}px`,
    '--hy': `${c.hy}px`,
    '--hr': `${c.hr}deg`,
    '--hs': c.hs,
    '--ox': `${c.ox}px`,
    '--oy': `${c.oy}px`,
    '--or': `${c.or}deg`,
    '--os': c.os,
    '--td-open': c.tdOpen,
    '--td-hover': c.tdHover,
    '--td-close': c.tdClose,
  }
}

function ActionIcon({ type }) {
  if (type === 'plus') {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
        <path d="M12 5v14M5 12h14" />
      </svg>
    )
  }
  if (type === 'chat') {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    )
  }
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function VellumFolder({ folder, isOpen, onToggle }) {
  const rigRef = useRef(null)
  const [focusedCard, setFocusedCard] = useState(null)
  const isOpenRef = useRef(isOpen)
  isOpenRef.current = isOpen

  const motionRef = useRef({
    tx: 0, ty: 0, tLift: 0, tGlareO: 0, tGx: 50, tGy: 20,
    rx: 0, ry: 0, lift: 0, glareO: 0, gx: 50, gy: 20,
    rafId: null,
    hovered: false,
    reduced: false,
  })

  const runFrame = useCallback(() => {
    const el = rigRef.current
    const s = motionRef.current
    if (!el) {
      s.rafId = null
      return
    }
    const k = 0.115
    const kg = 0.14
    s.rx += (s.tx - s.rx) * k
    s.ry += (s.ty - s.ry) * k
    s.lift += (s.tLift - s.lift) * k
    s.gx += (s.tGx - s.gx) * kg
    s.gy += (s.tGy - s.gy) * kg
    s.glareO += (s.tGlareO - s.glareO) * kg

    el.style.transform = `perspective(1100px) translate3d(0, ${s.lift.toFixed(2)}px, 0) rotateX(${s.rx.toFixed(3)}deg) rotateY(${s.ry.toFixed(3)}deg) translateZ(0)`
    el.style.setProperty('--gx', `${s.gx.toFixed(1)}%`)
    el.style.setProperty('--gy', `${s.gy.toFixed(1)}%`)
    el.style.setProperty('--glare-o', s.glareO.toFixed(3))

    const stillMoving =
      Math.abs(s.tx - s.rx) > 0.015 ||
      Math.abs(s.ty - s.ry) > 0.015 ||
      Math.abs(s.tLift - s.lift) > 0.02 ||
      Math.abs(s.tGx - s.gx) > 0.05 ||
      Math.abs(s.tGy - s.gy) > 0.05 ||
      Math.abs(s.tGlareO - s.glareO) > 0.005

    if (stillMoving) {
      s.rafId = requestAnimationFrame(runFrame)
    } else {
      s.rx = s.tx
      s.ry = s.ty
      s.lift = s.tLift
      s.gx = s.tGx
      s.gy = s.tGy
      s.glareO = s.tGlareO
      el.style.transform = `perspective(1100px) translate3d(0, ${s.lift.toFixed(2)}px, 0) rotateX(${s.rx.toFixed(3)}deg) rotateY(${s.ry.toFixed(3)}deg) translateZ(0)`
      el.style.setProperty('--glare-o', s.glareO.toFixed(3))
      s.rafId = null
    }
  }, [])

  const kickLoop = useCallback(() => {
    const s = motionRef.current
    if (s.reduced || s.rafId !== null) return
    s.rafId = requestAnimationFrame(runFrame)
  }, [runFrame])

  useEffect(() => {
    const s = motionRef.current
    s.reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    return () => {
      if (s.rafId !== null) {
        cancelAnimationFrame(s.rafId)
        s.rafId = null
      }
    }
  }, [])

  useEffect(() => {
    if (!isOpen) setFocusedCard(null)
    const s = motionRef.current
    s.tLift = isOpen ? -2 : s.hovered ? -6 : 0
    if (isOpen) {
      s.tx *= 0.25
      s.ty *= 0.25
      s.tGlareO = 0.55
    } else if (!s.hovered) {
      s.tx = 0
      s.ty = 0
      s.tGlareO = 0
    }
    kickLoop()
  }, [isOpen, kickLoop])

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'touch') return
    const s = motionRef.current
    s.hovered = true
    s.tLift = isOpenRef.current ? -2 : -6
    s.tGlareO = 1
    kickLoop()
  }

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch') return
    const el = rigRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height))
    const factor = isOpenRef.current ? 0.26 : 1.0
    const s = motionRef.current
    s.hovered = true
    s.ty = (px - 0.5) * 15 * factor
    s.tx = (0.5 - py) * 11 * factor
    s.tGx = px * 100
    s.tGy = py * 100
    s.tGlareO = 1
    s.tLift = isOpenRef.current ? -2 : -6
    kickLoop()
  }

  const handlePointerLeave = () => {
    const s = motionRef.current
    s.hovered = false
    s.tx = 0
    s.ty = 0
    s.tLift = isOpenRef.current ? -2 : 0
    s.tGx = 50
    s.tGy = 20
    s.tGlareO = isOpenRef.current ? 0.45 : 0
    kickLoop()
  }

  return (
    <div
      className={`vellum-folder-slot flex flex-col items-center ${
        isOpen ? 'mt-52 sm:mt-56 lg:mt-0 z-40' : 'mt-0 z-10'
      }`}
    >
      <div
        ref={rigRef}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={`vellum-folder-rig select-none ${isOpen ? 'is-open' : ''}`}
      >
        <div
          className="vellum-folder-floor-glow"
          style={{ background: folder.floorGlow }}
          aria-hidden="true"
        />
        <div className="vellum-folder-shadow" aria-hidden="true" />

        <div
          className="vellum-back-plate"
          style={{ background: folder.backBg }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.22)_0%,transparent_28%,rgba(0,0,0,0.28)_100%)]" />
        </div>

        <div className={`vellum-cards-clip ${isOpen && focusedCard !== null ? 'has-focus' : ''}`}>
          {folder.cards.map((card, idx) => {
            const isFocused = isOpen && focusedCard === idx
            return (
              <div
                key={card.title}
                role={isOpen ? 'button' : undefined}
                tabIndex={isOpen ? 0 : -1}
                onClick={(e) => {
                  if (!isOpen) return
                  e.stopPropagation()
                  setFocusedCard((prev) => (prev === idx ? null : idx))
                }}
                onKeyDown={(e) => {
                  if (!isOpen) return
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    e.stopPropagation()
                    setFocusedCard((prev) => (prev === idx ? null : idx))
                  }
                }}
                style={{
                  ...getCardVars(idx, folder.fanBias),
                  background: card.cardBg,
                  zIndex: isFocused ? 30 : idx + 1,
                }}
                className={`vellum-card overflow-hidden border border-white/18 text-slate-100 ${
                  isOpen ? 'cursor-pointer' : ''
                } ${isFocused ? 'is-focused' : ''}`}
              >
                <div
                  className="h-[32px] px-3 flex items-center justify-between text-[9.5px] font-semibold tracking-wide text-white"
                  style={{ background: card.barBg }}
                >
                  <span className="font-mono-tech uppercase tracking-[0.12em] drop-shadow-sm">
                    {card.tag}
                  </span>
                  <span className="opacity-90 drop-shadow-sm">{card.meta}</span>
                </div>
                <div className="p-3 space-y-1.5">
                  <h4 className="font-display text-[13.5px] font-bold leading-snug tracking-[-0.015em] text-white">
                    {card.title}
                  </h4>
                  <p className="text-[11px] leading-[1.46] text-slate-300/90">
                    {card.body}
                  </p>
                </div>
                <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between text-[9.5px] font-mono-tech uppercase tracking-[0.1em] text-white/45">
                  <span style={{ color: card.accent }} className="font-semibold">
                    {isFocused ? 'Selected' : 'Read note'}
                  </span>
                  <span>0{idx + 1}/03</span>
                </div>
              </div>
            )
          })}
        </div>

        <div className="vellum-front-pivot">
          <div
            className="vellum-front-glass"
            style={{
              clipPath: `url(#${folder.frontClipId})`,
              WebkitClipPath: `url(#${folder.frontClipId})`,
              background: folder.glassBg,
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: folder.peekGlow }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.08)_0%,rgba(4,19,22,0.18)_48%,rgba(4,19,22,0.68)_100%)]"
            />
            <div aria-hidden="true" className="vellum-front-glare" />

            <button
              type="button"
              onClick={() => onToggle(folder.id)}
              aria-expanded={isOpen}
              aria-label={`${isOpen ? 'Close' : 'Open'} ${folder.title} folder`}
              className="absolute inset-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-inset"
            />

            <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
              <div>
                <p className="font-display text-[15.5px] font-semibold tracking-[-0.02em] leading-tight text-white/95 drop-shadow-sm">
                  {folder.title}
                </p>
                <p className={`font-mono-tech text-[10.5px] mt-1 tracking-[0.04em] ${folder.metaClass}`}>
                  {isOpen ? 'Click to close' : folder.meta}
                </p>
              </div>

              <Link
                to={folder.actionTo}
                title={folder.actionLabel}
                aria-label={folder.actionLabel}
                onClick={(e) => e.stopPropagation()}
                className={`vellum-folder-btn pointer-events-auto relative z-20 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${folder.btnClass}`}
              >
                <ActionIcon type={folder.actionIcon} />
              </Link>
            </div>
          </div>

          <svg
            aria-hidden="true"
            viewBox="0 0 280 206"
            className="pointer-events-none absolute inset-0 w-full h-full"
            fill="none"
          >
            <path d={folder.rimPath} stroke={folder.rimStroke} strokeWidth="1.25" />
          </svg>
        </div>
      </div>
    </div>
  )
}

export default function VellumFolders() {
  const containerRef = useRef(null)
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    const onPointerDown = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpenId(null)
      }
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenId(null)
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <div ref={containerRef} className="relative">
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: 'absolute', overflow: 'hidden', pointerEvents: 'none' }}
      >
        <defs>
          <clipPath id="vellum-back-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0 0.10 Q 0 0 0.08 0 L 0.30 0 Q 0.37 0 0.41 0.055 Q 0.45 0.11 0.52 0.11 L 0.92 0.11 Q 1 0.11 1 0.21 L 1 0.90 Q 1 1 0.92 1 L 0.08 1 Q 0 1 0 0.90 Z" />
          </clipPath>
          <clipPath id="vellum-front-flat" clipPathUnits="objectBoundingBox">
            <path d="M 0 0.42 Q 0 0.34 0.075 0.34 L 0.925 0.34 Q 1 0.34 1 0.42 L 1 0.90 Q 1 1 0.92 1 L 0.08 1 Q 0 1 0 0.90 Z" />
          </clipPath>
          <clipPath id="vellum-front-scoop" clipPathUnits="objectBoundingBox">
            <path d="M 0 0.47 Q 0 0.39 0.075 0.39 L 0.43 0.39 Q 0.51 0.39 0.56 0.345 Q 0.61 0.30 0.69 0.30 L 0.925 0.30 Q 1 0.30 1 0.38 L 1 0.90 Q 1 1 0.92 1 L 0.08 1 Q 0 1 0 0.90 Z" />
          </clipPath>
          <clipPath id="vellum-front-obsidian" clipPathUnits="objectBoundingBox">
            <path d="M 0 0.46 Q 0 0.38 0.075 0.38 L 0.38 0.38 Q 0.47 0.38 0.53 0.335 Q 0.59 0.29 0.68 0.29 L 0.925 0.29 Q 1 0.29 1 0.37 L 1 0.90 Q 1 1 0.92 1 L 0.08 1 Q 0 1 0 0.90 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="relative pt-36 sm:pt-40 lg:pt-44 pb-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-10 sm:-inset-x-24 -inset-y-12"
        >
          <div className="vellum-stage-grid absolute inset-0" />
          <div className="absolute left-[18%] top-[52%] h-[280px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.14)_0%,transparent_70%)]" />
          <div className="absolute left-1/2 top-[56%] h-[320px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.16)_0%,transparent_70%)]" />
          <div className="absolute right-[18%] top-[52%] h-[280px] w-[360px] translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(251,146,60,0.11)_0%,transparent_70%)]" />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-end justify-items-center">
          {FOLDERS.map((folder) => (
            <VellumFolder
              key={folder.id}
              folder={folder}
              isOpen={openId === folder.id}
              onToggle={handleToggle}
            />
          ))}
        </div>

        <p className="relative z-10 mt-12 text-center font-mono-tech text-[10.5px] uppercase tracking-[0.2em] text-teal-200/50">
          Hover to peek · Click a folder to fan out cards
        </p>
      </div>
    </div>
  )
}
