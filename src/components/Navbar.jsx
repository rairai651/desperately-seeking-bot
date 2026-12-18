import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Submit Problem', to: '/submit' },
  { label: 'Result & Chat', to: '/result' },
  { label: 'Archives', to: '/archives' },
  { label: 'Profile', to: '/profile' },
  { label: 'Admin', to: '/admin' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-slate-900 text-base sm:text-lg">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white text-sm">
            DS
          </span>
          <span>Desperately Seeking Bot</span>
        </Link>

        <nav className="hidden md:flex items-center gap-5 text-sm font-medium">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive
                  ? 'text-indigo-600'
                  : 'text-slate-600 hover:text-slate-900 transition-colors'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/auth"
            className="text-sm font-medium text-slate-700 hover:text-slate-900 px-3 py-2"
          >
            Sign In
          </Link>
          <Link
            to="/submit"
            className="text-sm font-medium bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Submit a Problem
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-2 flex gap-2">
            <Link
              to="/auth"
              onClick={() => setOpen(false)}
              className="flex-1 text-center text-sm font-medium border border-slate-300 rounded-lg py-2 text-slate-700"
            >
              Sign In
            </Link>
            <Link
              to="/submit"
              onClick={() => setOpen(false)}
              className="flex-1 text-center text-sm font-medium bg-indigo-600 text-white rounded-lg py-2"
            >
              Submit Problem
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
