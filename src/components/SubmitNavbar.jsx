
import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

export default function SubmitNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navItems = [
    { label: 'Dashboard', to: '/' },
    { label: 'My Submissions', to: '/result' },
  ]

  const closeMenu = () => setMenuOpen(false)

  const navClass = ({ isActive }) =>
    `relative py-2 text-[13px] font-medium tracking-wide transition-colors duration-300 ${
      isActive ? 'text-[#65d9c9]' : 'text-[#b3c5bf] hover:text-[#f1f0e6]'
    }`

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] border-b border-[#315354]/50 bg-[#0c292b]/95 shadow-[0_4px_20px_rgba(0,0,0,0.12)] backdrop-blur-xl">
        <nav className="mx-auto flex min-h-[76px] max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dce8ce]/70 bg-[#e5ebd8] font-serif text-lg font-bold italic text-[#102d31] shadow-[0_3px_12px_rgba(0,0,0,0.12)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:rotate-[-5deg]">
              DS
            </span>

            <span className="font-serif text-sm italic tracking-wide text-[#e7eee5] transition-colors duration-300 group-hover:text-[#65d9c9] sm:text-base">
              Desperately Seeking Bot
            </span>
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={navClass}
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-px bg-[#65d9c9] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}

            <NavLink
              to="/submit"
              className="group relative overflow-hidden rounded-full bg-[#e5ebd8] px-6 py-3 text-[12px] font-semibold tracking-wide text-[#102d31] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#65d9c9] hover:shadow-[0_8px_24px_rgba(101,217,201,0.15)] active:translate-y-0"
            >
              <span className="relative z-10 flex items-center gap-2">
                Submit Problem
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </NavLink>

            {/* Temporary generic profile avatar */}
            <NavLink
              to="/auth"
              aria-label="Account"
              title="Account"
              className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-[#65d9c9]/40 bg-gradient-to-br from-[#f0f0df] to-[#b7d6c6] text-[#102d31] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:rotate-6 hover:shadow-[0_5px_20px_rgba(101,217,201,0.2)]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
              </svg>

              <span className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-[#0c292b] bg-[#65d9c9]" />
            </NavLink>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#65d9c9]/20 text-[#e7eee5] transition-all duration-300 hover:border-[#65d9c9]/60 hover:bg-[#65d9c9]/10 md:hidden"
          >
            <span className="text-xl leading-none">
              {menuOpen ? '×' : '☰'}
            </span>
          </button>
        </nav>

        <div
          className={`grid overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
            menuOpen
              ? 'grid-rows-[1fr] border-t border-[#315354]/60 opacity-100'
              : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 py-5 sm:px-8">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm transition-all duration-200 ${
                      isActive
                        ? 'bg-[#65d9c9]/10 text-[#65d9c9]'
                        : 'text-[#b3c5bf] hover:bg-[#65d9c9]/5 hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <NavLink
                to="/submit"
                onClick={closeMenu}
                className="mt-2 rounded-full bg-[#e5ebd8] px-5 py-3.5 text-center text-sm font-semibold text-[#102d31] transition-all duration-300 hover:bg-[#65d9c9]"
              >
                Submit Problem →
              </NavLink>

              <NavLink
                to="/auth"
                onClick={closeMenu}
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-[#b3c5bf] transition-colors hover:bg-[#65d9c9]/5 hover:text-white"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e5ebd8] text-[#102d31]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                  </svg>
                </span>
                Account
              </NavLink>
            </div>
          </div>
        </div>
      </header>

      {/* Keeps page content below the fixed navbar */}
      <div className="h-[76px]" aria-hidden="true" />
    </>
  )
}
