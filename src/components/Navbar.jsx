import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const centerLinks = [
  { label: 'Home', mobileLabel: 'Home', desc: 'Landing & overview', to: '/' },
  { label: 'Submit', mobileLabel: 'Submit Problem', desc: 'New case intake form', to: '/submit' },
  { label: 'Result & Chat', mobileLabel: 'Result & AI Chat', desc: 'AI analysis & discussion', to: '/result' },
  { label: 'Archives', mobileLabel: 'Problem Archives', desc: 'Resolved public cases', to: '/archives' },
  { label: 'Admin', mobileLabel: 'Admin Dashboard', desc: 'Team review & verdicts', to: '/admin' },
]

const rightLinks = [
  { label: 'My Profile', desc: 'Saved cases & final verdicts', to: '/profile' },
  { label: 'Login', mobileLabel: 'Login / Register', desc: 'Account access', to: '/auth' },
]

function NavIcon({ to }) {
  const cls = 'h-4 w-4 shrink-0'
  switch (to) {
    case '/':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
        </svg>
      )
    case '/submit':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 5v14M5 12h14" />
        </svg>
      )
    case '/result':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      )
    case '/archives':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="4" rx="1" />
          <path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
          <path d="M10 12h4" />
        </svg>
      )
    case '/admin':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="9" rx="1" />
          <rect x="14" y="3" width="7" height="5" rx="1" />
          <rect x="14" y="12" width="7" height="9" rx="1" />
          <rect x="3" y="16" width="7" height="5" rx="1" />
        </svg>
      )
    case '/profile':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M4 20a8 8 0 0 1 16 0" />
        </svg>
      )
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          <path d="m10 17 5-5-5-5M15 12H3" />
        </svg>
      )
  }
}

export default function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredTo, setHoveredTo] = useState(null)
  const [pillStyle, setPillStyle] = useState({ x: 0, width: 0, opacity: 0 })

  const itemRefs = useRef({})

  const activeCenter = centerLinks.find((l) => l.to === pathname)?.to ?? null
  const targetTo = hoveredTo ?? activeCenter

  const updatePill = useCallback(() => {
    const el = targetTo ? itemRefs.current[targetTo] : null
    if (!el) {
      setPillStyle((prev) => ({ ...prev, opacity: 0 }))
      return
    }
    setPillStyle({
      x: el.offsetLeft,
      width: el.offsetWidth,
      opacity: 1,
    })
  }, [targetTo])

  useLayoutEffect(() => {
    updatePill()
  }, [updatePill])

  useEffect(() => {
    const onResize = () => updatePill()
    window.addEventListener('resize', onResize)
    if (document.fonts?.ready) {
      document.fonts.ready.then(updatePill).catch(() => {})
    }
    return () => window.removeEventListener('resize', onResize)
  }, [updatePill])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-5 lg:px-6 pt-3 pointer-events-none">
        <div
          className={`liquid-glass-nav pointer-events-auto relative max-w-6xl mx-auto rounded-[22px] overflow-hidden ${
            scrolled ? 'liquid-glass-nav--scrolled' : ''
          }`}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px]">
            <div className="liquid-caustic-a absolute -left-16 -top-14 h-36 w-72 rounded-full blur-2xl" />
            <div className="liquid-caustic-b absolute -right-12 -bottom-16 h-40 w-80 rounded-full blur-2xl" />
            <div className="liquid-nav-sheen absolute inset-y-0 w-1/3" />
          </div>

          <div className="relative z-10 h-14 sm:h-[60px] px-3 sm:px-4 lg:px-5 flex items-center justify-between gap-3">
            <Link
              to="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 text-white font-semibold tracking-tight shrink-0 group"
            >
              <span className="liquid-orb relative h-8 w-8 sm:h-9 sm:w-9 rounded-full flex items-center justify-center text-teal-100 text-[11px] font-bold tracking-wider transition-transform duration-300 group-hover:scale-105">
                DS
              </span>
              <span className="text-[13.5px] sm:text-[14.5px] font-display font-semibold tracking-[-0.015em] whitespace-nowrap text-white/95 group-hover:text-white transition-colors">
                Desperately Seeking Bot
              </span>
            </Link>

            <nav
              aria-label="Primary navigation"
              onMouseLeave={() => setHoveredTo(null)}
              className="liquid-glass-track relative hidden lg:flex items-center rounded-full p-1"
            >
              <span
                aria-hidden="true"
                className="liquid-glass-droplet pointer-events-none absolute top-1 bottom-1 left-0 rounded-full"
                style={{
                  transform: `translate3d(${pillStyle.x}px, 0, 0)`,
                  width: `${pillStyle.width}px`,
                  opacity: pillStyle.opacity,
                }}
              />
              {centerLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  title={item.mobileLabel}
                  ref={(el) => {
                    if (el) itemRefs.current[item.to] = el
                    else delete itemRefs.current[item.to]
                  }}
                  onMouseEnter={() => setHoveredTo(item.to)}
                  onFocus={() => setHoveredTo(item.to)}
                  onBlur={() => setHoveredTo(null)}
                  className={({ isActive }) =>
                    `relative z-10 px-3 xl:px-3.5 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors duration-200 ${
                      isActive || hoveredTo === item.to
                        ? 'text-white'
                        : 'text-teal-50/75 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <Link
                to="/profile"
                title="My Profile"
                className={`liquid-glass-pill-ghost inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap ${
                  pathname === '/profile' ? 'text-white border-cyan-300/45' : 'text-teal-50/90'
                }`}
              >
                <svg className="h-3.5 w-3.5 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20a8 8 0 0 1 16 0" />
                </svg>
                <span>My Profile</span>
              </Link>
              <Link
                to="/auth"
                title="Login / Register"
                className="liquid-glass-pill-cta inline-flex items-center px-4 py-1.5 rounded-full text-[12px] font-semibold text-[#04181b] whitespace-nowrap"
              >
                Login
              </Link>
            </div>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              aria-controls="mobile-liquid-menu"
              className="liquid-glass-pill-ghost lg:hidden h-9 w-9 rounded-full flex items-center justify-center text-teal-50 cursor-pointer shrink-0"
            >
              {open ? (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {open && (
          <div
            id="mobile-liquid-menu"
            className="liquid-glass-drawer pointer-events-auto lg:hidden max-w-6xl mx-auto mt-2.5 rounded-[22px] p-3 space-y-1.5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {centerLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-colors ${
                      isActive
                        ? 'bg-cyan-300/18 border border-cyan-300/35 text-white'
                        : 'border border-transparent text-teal-50/85 hover:bg-white/[0.08] hover:text-white'
                    }`
                  }
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.06] border border-white/10 text-cyan-200">
                    <NavIcon to={item.to} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[13px] font-semibold leading-tight truncate">{item.mobileLabel}</p>
                    <p className="text-[11px] text-teal-100/55 truncate mt-0.5">{item.desc}</p>
                  </div>
                </NavLink>
              ))}
            </div>

            <div className="pt-2 mt-1 border-t border-white/10 flex flex-col sm:flex-row gap-2">
              <Link
                to={rightLinks[0].to}
                onClick={() => setOpen(false)}
                className="liquid-glass-pill-ghost flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-[13px] font-medium text-teal-50"
              >
                <NavIcon to={rightLinks[0].to} />
                <span>{rightLinks[0].label}</span>
              </Link>
              <Link
                to={rightLinks[1].to}
                onClick={() => setOpen(false)}
                className="liquid-glass-pill-cta flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-[13px] font-semibold text-[#04181b]"
              >
                <NavIcon to={rightLinks[1].to} />
                <span>{rightLinks[1].mobileLabel}</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {!isHome && <div className="h-[80px] shrink-0" aria-hidden="true" />}
    </>
  )
}
