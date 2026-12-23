import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Navbar } from './Navbar'
import { VajraLogo } from './VajraLogo'
import { VEHICLES, NAV_ITEMS, SHARED_UI } from '../data/vehicleData'

const SMOOTH_EASE = [0.16, 1, 0.3, 1]

export function MobileLandingPage({
  activeIndex,
  direction,
  onStepVehicle,
  onSelectVehicleIndex,
  activeNav,
  onSelectNav,
  onOpenSell,
  onOpenCollections,
  onOpenVehicleDetail,
}) {
  const vehicle = VEHICLES[activeIndex] || VEHICLES[0]

  // Single continuous seamless vertical canvas shared across the entire mobile page — zero section seams
  const unifiedBg = `linear-gradient(180deg, ${vehicle.skyBase} 0%, ${vehicle.skyBase} 24%, ${vehicle.floorBase} 52%, ${vehicle.floorBase} 68%, ${vehicle.skyBase} 92%, ${vehicle.skyBase} 100%)`

  return (
    <div
      style={{ background: unifiedBg }}
      className="relative min-h-dvh w-full overflow-x-clip text-white transition-[background] duration-[1100ms] ease-out md:hidden"
    >
      {/* Top Navbar (transparent over unified canvas) */}
      <div className="relative z-20">
        <Navbar
          activeNav={activeNav}
          onSelectNav={onSelectNav}
          onOpenSell={onOpenSell}
        />
      </div>

      {/* Hero Headline & Subtitle */}
      <div className="relative z-10 mx-auto mt-8 flex max-w-[360px] flex-col items-center px-5 text-center sm:max-w-[460px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={vehicle.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: SMOOTH_EASE }}
            className="flex flex-col items-center"
          >
            <span className="mb-2.5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[10.5px] font-medium tracking-[0.14em] text-white/95 uppercase backdrop-blur-md">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: vehicle.accent }}
                aria-hidden="true"
              />
              {vehicle.subtitle}
            </span>

            <h1 className="font-display text-[clamp(2rem,8.8vw,2.9rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white uppercase drop-shadow-[0_2px_16px_rgba(16,20,24,0.22)]">
              {vehicle.headlineLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-3 max-w-[300px] text-[12.5px] leading-[1.55] font-light text-white/90">
              {vehicle.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Seamless Full-Bleed Car Stage — true alpha mask melts top & bottom edges into unified canvas */}
      <div className="relative mt-2 w-full">
        <div
          className="relative h-[260px] w-full overflow-hidden sm:h-[320px]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 14%, black 28%, black 76%, rgba(0,0,0,0.5) 90%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 14%, black 28%, black 76%, rgba(0,0,0,0.5) 90%, transparent 100%)',
          }}
        >
          <AnimatePresence mode="sync" initial={false} custom={direction}>
            <motion.img
              key={vehicle.id}
              src={vehicle.heroImage}
              alt={`${vehicle.name} studio profile`}
              custom={direction}
              initial={{
                opacity: 0,
                x: direction >= 0 ? '10%' : '-10%',
                scale: 1.05,
              }}
              animate={{ opacity: 1, x: '0%', scale: 1.02 }}
              exit={{ opacity: 0, x: direction >= 0 ? '-8%' : '8%' }}
              transition={{ duration: 0.95, ease: SMOOTH_EASE }}
              className="absolute inset-0 h-full w-full object-cover object-[50%_75%] will-change-transform"
              draggable="false"
            />
          </AnimatePresence>
        </div>

        {/* Left / Right carousel controls placed cleanly outside mask */}
        <button
          type="button"
          onClick={() => onStepVehicle(-1)}
          aria-label="Previous vehicle"
          className="absolute top-[56%] left-3 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-[#171D22]/40 text-white backdrop-blur-md transition active:scale-95"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
        </button>
        <button
          type="button"
          onClick={() => onStepVehicle(1)}
          aria-label="Next vehicle"
          className="absolute top-[56%] right-3 z-20 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-[#171D22]/40 text-white backdrop-blur-md transition active:scale-95"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
        </button>

        {/* Slide indicator dots */}
        <div className="relative z-20 -mt-3 flex items-center justify-center gap-2">
          {VEHICLES.map((item, idx) => {
            const isActive = idx === activeIndex
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectVehicleIndex(idx)}
                aria-label={`View ${item.name}`}
                className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-[#10151A]'
                    : 'w-2 bg-[#10151A]/30 hover:bg-[#10151A]/55'
                }`}
              />
            )
          })}
        </div>
      </div>

      {/* Frosted Glass 2x2 Specs + Primary CTA (no background band, flows directly on canvas) */}
      <div className="relative z-10 mx-auto mt-6 w-full max-w-[460px] px-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={vehicle.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: SMOOTH_EASE }}
            className="grid grid-cols-2 gap-2.5"
          >
            {vehicle.specs.map((spec) => (
              <div
                key={spec.id}
                className="spec-glass-card rounded-[14px] px-4 py-3 text-center"
              >
                <span className="block text-[11px] font-normal tracking-[0.01em] text-[#4E5962]">
                  {spec.label}
                </span>
                <span className="mt-0.5 block font-display text-[19px] font-semibold tracking-[-0.02em] text-[#10151A]">
                  {spec.value}
                </span>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={onOpenCollections}
          className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#10151A] px-6 py-3 text-[12.5px] font-semibold tracking-[0.06em] text-white uppercase shadow-[0_14px_30px_-14px_rgba(16,21,26,0.5)] transition active:scale-[0.99]"
        >
          <span>{SHARED_UI.ctaText}</span>
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
        </button>
      </div>

      {/* Full-Width Vajra 4-Car Lineup Banner (replaces horizontal 4-car slider) */}
      <div className="relative z-10 mt-10 w-full">
        <button
          type="button"
          onClick={() => onOpenVehicleDetail(activeIndex)}
          aria-label="Explore the Vajra lineup"
          className="group relative block w-full cursor-pointer overflow-hidden focus:outline-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 10%, black 22%, black 82%, rgba(0,0,0,0.75) 92%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 10%, black 22%, black 82%, rgba(0,0,0,0.75) 92%, transparent 100%)',
          }}
        >
          <img
            src="/images/vajra-lineup-banner.jpg"
            alt="Vajra lineup: Aero, Volt, Apex, and Nova"
            className="block h-auto w-full object-cover transition-transform duration-700 ease-out group-active:scale-[1.015]"
            draggable="false"
          />
        </button>
      </div>

      {/* Seamless Borderless Footer (flows directly on unified canvas) */}
      <footer className="relative z-10 px-5 pt-4 pb-10 text-white">
        <div className="mx-auto max-w-[460px]">
          <div className="flex items-center justify-between">
            <VajraLogo className="h-[13px] w-auto text-white" />
            <button
              type="button"
              onClick={onOpenSell}
              className="cursor-pointer rounded-full bg-white px-4 py-1.5 text-[11px] font-semibold text-[#10151A] transition hover:bg-white/90"
            >
              {SHARED_UI.headerCta}
            </button>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-white/80">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNav(item.id)}
                className="cursor-pointer transition hover:text-white"
              >
                {item.label}
              </button>
            ))}
          </div>

          <p className="mt-5 text-[11px] text-white/60">
            © 2026 Vajra Motors · Private Appointments Only
          </p>
        </div>
      </footer>
    </div>
  )
}
