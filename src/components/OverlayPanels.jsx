import { motion, AnimatePresence } from 'framer-motion'
import { X, Wrench } from 'lucide-react'

const PANEL_LABELS = {
  about: 'About',
  collections: 'Collections',
  story: 'Our Story',
  sell: 'Sell Your Classic',
}

export function OverlayPanels({ activePanel, activeVehicle, onClose }) {
  const sectionLabel = PANEL_LABELS[activePanel] || 'Section'

  return (
    <AnimatePresence>
      {activePanel && (
        <motion.div
          key="overlay-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14191F]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={sectionLabel}
        >
          <motion.div
            key={activePanel}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="overlay-glass relative w-full max-w-[400px] rounded-3xl px-7 py-9 text-center"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/8 text-white/75 transition hover:bg-white/18 hover:text-white"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/8"
              style={{ color: activeVehicle.accent }}
            >
              <Wrench className="h-5 w-5" strokeWidth={1.7} />
            </div>

            <p
              className="mt-4 text-[11px] font-medium tracking-[0.16em] uppercase"
              style={{ color: activeVehicle.accent }}
            >
              {sectionLabel}
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-white">
              Working on it
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-white/70">
              This section is currently under construction. Check back soon.
            </p>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 cursor-pointer rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#171C20] transition hover:bg-[#EBF0F3]"
            >
              Back to Showcase
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
