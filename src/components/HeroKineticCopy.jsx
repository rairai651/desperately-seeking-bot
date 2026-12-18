import { useCallback, useEffect, useRef, useState } from 'react'

const BADGE_TEXT = 'INTELLIGENT INTAKE · HUMAN VERIFICATION'
const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+'

export function AwardBadge() {
  const [displayText, setDisplayText] = useState(BADGE_TEXT)
  const rafRef = useRef(null)
  const lastStepRef = useRef(0)
  const cooldownRef = useRef(0)

  const runDecode = useCallback((isHover = false) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setDisplayText(BADGE_TEXT)
      return
    }
    const now = performance.now()
    if (isHover && now - cooldownRef.current < 900) return
    cooldownRef.current = now

    if (rafRef.current) cancelAnimationFrame(rafRef.current)

    const start = performance.now()
    const duration = isHover ? 820 : 1120
    const len = BADGE_TEXT.length
    lastStepRef.current = 0

    const tick = (t) => {
      const elapsed = t - start
      const progress = Math.min(1, elapsed / duration)

      if (t - lastStepRef.current >= 32 || progress >= 1) {
        lastStepRef.current = t
        const revealed = Math.floor(progress * len)
        let out = ''
        for (let i = 0; i < len; i++) {
          const ch = BADGE_TEXT[i]
          if (ch === ' ' || ch === '·' || i < revealed) {
            out += ch
          } else if (i < revealed + 7) {
            out += SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)]
          } else {
            out += isHover
              ? ch
              : SCRAMBLE_GLYPHS[(i * 7 + Math.floor(elapsed / 45)) % SCRAMBLE_GLYPHS.length]
          }
        }
        setDisplayText(out)
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setDisplayText(BADGE_TEXT)
        rafRef.current = null
      }
    }

    rafRef.current = requestAnimationFrame(tick)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => runDecode(false), 120)
    return () => {
      clearTimeout(timer)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [runDecode])

  return (
    <div
      className="award-badge-shell group cursor-default select-none"
      onMouseEnter={() => runDecode(true)}
      aria-label={BADGE_TEXT}
    >
      <span aria-hidden="true" className="award-badge-beam" />
      <div className="award-badge-inner relative z-10 inline-flex items-center gap-2.5 px-3.5 py-[7px] rounded-full overflow-hidden">
        <span aria-hidden="true" className="award-badge-glint" />

        <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0 items-center justify-center">
          <span className="award-badge-ping absolute inline-flex h-full w-full rounded-full bg-teal-300" />
          <span className="relative inline-flex h-[7px] w-[7px] rounded-full bg-teal-300 shadow-[0_0_10px_rgba(94,234,212,0.95)]" />
        </span>

        <span
          aria-hidden="true"
          className="award-badge-text font-mono-tech text-[10px] sm:text-[10.5px] font-medium uppercase tracking-[0.18em] whitespace-nowrap"
        >
          {displayText}
        </span>
        <span className="sr-only">{BADGE_TEXT}</span>
      </div>
    </div>
  )
}

const LEAD_FIRST = ['AI', 'reads', 'the', 'noise', 'in', 'seconds.']
const LEAD_MID = ['Our', 'experts', 'refine', 'it', 'into', 'a']
const LEAD_KEY = ['clear', 'verdict', 'you', 'can', 'actually', 'trust.']

export function RefinedVerdictLead() {
  const [pulse, setPulse] = useState(false)
  const pulseTimer = useRef(null)

  const triggerPulse = () => {
    if (pulseTimer.current) clearTimeout(pulseTimer.current)
    setPulse(false)
    requestAnimationFrame(() => {
      setPulse(true)
      pulseTimer.current = setTimeout(() => setPulse(false), 1100)
    })
  }

  useEffect(() => {
    return () => {
      if (pulseTimer.current) clearTimeout(pulseTimer.current)
    }
  }, [])

  return (
    <p
      onMouseEnter={triggerPulse}
      className={`verdict-lead text-[15px] sm:text-[16px] lg:text-[16.5px] leading-[1.68] text-teal-50/75 max-w-[46ch] ${
        pulse ? 'is-pulsing' : ''
      }`}
    >
      {LEAD_FIRST.map((word, i) => (
        <span key={`f-${i}`}>
          <span
            className="verdict-word"
            style={{ '--wd': `${320 + i * 48}ms` }}
          >
            {word}
          </span>{' '}
        </span>
      ))}
      {LEAD_MID.map((word, i) => (
        <span key={`m-${i}`}>
          <span
            className="verdict-word"
            style={{ '--wd': `${740 + i * 50}ms` }}
          >
            {word}
          </span>{' '}
        </span>
      ))}
      <span className="verdict-underline-phrase">
        {LEAD_KEY.map((word, i) => (
          <span key={`k-${i}`}>
            <span
              className="verdict-word verdict-word--key"
              style={{
                '--wd': `${1070 + i * 56}ms`,
                '--sd': `${2400 + i * 110}ms`,
              }}
            >
              {word}
            </span>
            {i < LEAD_KEY.length - 1 ? ' ' : ''}
          </span>
        ))}
      </span>
    </p>
  )
}
