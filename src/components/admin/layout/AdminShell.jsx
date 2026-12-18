import { useState } from 'react'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

/** Sidebar + sticky top bar + scrollable main area. */
export default function AdminShell({ section, counts, health, topbar, children }) {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <div className="min-h-screen">
      <Sidebar open={navOpen} onClose={() => setNavOpen(false)} counts={counts} health={health} />
      <div className="lg:pl-64">
        <Topbar section={section} onOpenNav={() => setNavOpen(true)} {...topbar} />
        <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  )
}
