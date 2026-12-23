import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export function SpecCards({ specs, vehicleId, accentColor, selectedSpec, onSelectSpec }) {
  const containerRef = useRef(null)

  useEffect(() => {
    if (!selectedSpec) return
    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onSelectSpec(null)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [selectedSpec, onSelectSpec])

  const activeSpecObj = specs.find((s) => s.id === selectedSpec)

  return (
    <div
      ref={containerRef}
      className="relative z-20 mx-auto w-full max-w-[920px] px-4 sm:px-6"
    >
      {/* Subtle detail popover above the spec row when a card is clicked */}
      <AnimatePresence mode="wait">
        {activeSpecObj && (
          <motion.div
            key={activeSpecObj.id}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overlay-glass absolute right-4 bottom-full left-4 mb-3 rounded-2xl p-4 text-left sm:right-auto sm:left-1/2 sm:w-[420px] sm:-translate-x-1/2 sm:p-5"
            role="dialog"
            aria-label={activeSpecObj.detailTitle}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  className="text-[11px] font-medium tracking-[0.12em] uppercase"
                  style={{ color: accentColor || '#A8C4CE' }}
                >
                  {activeSpecObj.label} · {activeSpecObj.metric}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-white">
                  {activeSpecObj.detailTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onSelectSpec(null)}
                className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/75 transition hover:bg-white/20 hover:text-white"
                aria-label="Close specification details"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-2 text-[13px] leading-relaxed text-white/80">
              {activeSpecObj.detail}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Four Frosted Performance Metric Cards */}
      <AnimatePresence mode="wait">
        <motion.div
          key={vehicleId}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-4 lg:gap-5"
        >
          {specs.map((spec, index) => {
            const isSelected = selectedSpec === spec.id
            return (
              <motion.button
                key={spec.id}
                type="button"
                data-active={isSelected}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.08 + index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => onSelectSpec(isSelected ? null : spec.id)}
                aria-expanded={isSelected}
                className="spec-glass-card group cursor-pointer rounded-[12px] px-4 py-3 text-center transition-all duration-250 hover:-translate-y-0.5 sm:px-6 sm:py-3.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10151A]/40"
              >
                <span className="block text-[11px] font-normal tracking-[0.01em] text-[#4E5962] sm:text-[12.5px]">
                  {spec.label}
                </span>
                <span className="mt-0.5 block font-display text-[19px] font-semibold tracking-[-0.02em] text-[#10151A] sm:mt-1 sm:text-[23px]">
                  {spec.value}
                </span>
              </motion.button>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
