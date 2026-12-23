import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { VajraLogo } from './VajraLogo'
import { NAV_ITEMS, SHARED_UI } from '../data/vehicleData'

export function Navbar({ activeNav, onSelectNav, onOpenSell }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (id) => {
    onSelectNav(id)
    setMobileOpen(false)
  }

  return (
    <header className="relative z-30 w-full shrink-0 px-5 pt-4 sm:px-8 sm:pt-5 lg:px-10 lg:pt-5">
      <div className="mx-auto flex w-full items-center justify-between gap-4">
        {/* Left: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('explore')}
          className="flex shrink-0 cursor-pointer items-center text-white transition-opacity duration-200 hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
          aria-label="VAJRA home"
        >
          <VajraLogo className="h-[13px] w-auto sm:h-[15px]" />
        </button>

        {/* Center: Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex lg:gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-normal tracking-[0.01em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                  isActive
                    ? 'text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="nav-pill-active absolute inset-0 rounded-full"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {isActive && (
                    <span
                      className="h-1 w-1 rounded-full bg-white/90"
                      aria-hidden="true"
                    />
                  )}
                  {item.label}
                </span>
              </button>
            )
          })}
        </nav>

        {/* Right: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSell}
            className="hidden cursor-pointer rounded-full bg-white px-5 py-2.5 text-[12.5px] font-semibold tracking-[0.005em] text-[#171C20] shadow-[0_6px_20px_-8px_rgba(0,0,0,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F3F6F8] active:translate-y-0 sm:inline-flex sm:px-6 sm:text-[13px] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#556066]"
          >
            {SHARED_UI.headerCta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20 md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer — frosted slate glass matching site aesthetic */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full right-5 left-5 mt-3 rounded-3xl border border-white/25 bg-[#3A434B]/65 p-4 shadow-[0_24px_60px_-18px_rgba(16,21,26,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-2xl md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex cursor-pointer items-center gap-2.5 rounded-full px-4 py-2.5 text-left text-[13.5px] tracking-[0.01em] transition-all duration-200 ${
                      isActive
                        ? 'border border-white/20 bg-white/16 font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'
                        : 'border border-transparent text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isActive ? 'bg-white' : 'bg-white/35'
                      }`}
                      aria-hidden="true"
                    />
                    {item.label}
                  </button>
                )
              })}
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                onOpenSell()
              }}
              className="mt-3.5 w-full cursor-pointer rounded-full bg-white px-5 py-2.5 text-center text-[13px] font-semibold tracking-[0.005em] text-[#171C20] shadow-[0_8px_22px_-8px_rgba(0,0,0,0.28)] transition hover:bg-[#F3F6F8] sm:hidden"
            >
              {SHARED_UI.headerCta}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
