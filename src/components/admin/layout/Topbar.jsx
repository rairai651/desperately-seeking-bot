import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Menu } from 'lucide-react'
import SearchField from './SearchField'
import ThemeToggle from './ThemeToggle'
import NotificationsMenu from './NotificationsMenu'

export default function Topbar({ section, search, onSearch, theme, onToggleTheme, notifications, onOpenNav }) {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onOpenNav}
          className="-ml-1 rounded-lg p-2 text-ink-2 hover:bg-surface-2 hover:text-ink lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="size-5" />
        </button>

        <nav aria-label="Breadcrumb" className="hidden items-center gap-1.5 text-sm sm:flex">
          <span className="text-ink-3">Admin</span>
          <ChevronRight className="size-3.5 text-ink-3" aria-hidden />
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={section.label}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="font-semibold text-ink"
            >
              {section.label}
            </motion.span>
          </AnimatePresence>
        </nav>

        <div className="ml-auto flex flex-1 items-center justify-end gap-1.5 sm:flex-none">
          <AnimatePresence initial={false}>
            {section.search && (
              <motion.div
                key="search"
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="flex min-w-0 flex-1 justify-end overflow-hidden p-0.5 sm:flex-none"
              >
                <SearchField
                  value={search}
                  onChange={onSearch}
                  placeholder={section.search}
                  className="w-full max-w-xs sm:w-72"
                />
              </motion.div>
            )}
          </AnimatePresence>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <NotificationsMenu items={notifications} />
        </div>
      </div>
    </header>
  )
}
