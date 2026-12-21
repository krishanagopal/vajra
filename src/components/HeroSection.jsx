import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { Navbar } from './Navbar'
import { SpecCards } from './SpecCards'
import { VEHICLES, SHARED_UI } from '../data/vehicleData'

const AUTO_ADVANCE_MS = 4000

export function HeroSection({
  activeIndex,
  direction,
  onStepVehicle,
  isPaused,
  activeNav,
  onSelectNav,
  onOpenSell,
  onOpenCollections,
  selectedSpec,
  onSelectSpec,
}) {
  const [heroHovered, setHeroHovered] = useState(false)
  const touchStartXRef = useRef(null)

  const vehicle = VEHICLES[activeIndex] || VEHICLES[0]

  // Preload all four hero scenes so automatic & arrow transitions stay instant
  useEffect(() => {
    VEHICLES.forEach((item) => {
      const img = new Image()
      img.src = item.heroImage
    })
  }, [])

  // Continuous 4-second auto-slide timer (resets on manual slide; pauses only when an overlay/popover is open)
  useEffect(() => {
    if (isPaused) return
    const timer = window.setInterval(() => {
      onStepVehicle(1)
    }, AUTO_ADVANCE_MS)
    return () => window.clearInterval(timer)
  }, [isPaused, onStepVehicle, activeIndex])

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartXRef.current
    touchStartXRef.current = null
    if (Math.abs(delta) > 44) {
      onStepVehicle(delta < 0 ? 1 : -1)
    }
  }

  const textVariants = {
    enter: (dir) => ({ opacity: 0, x: dir >= 0 ? 22 : -22 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => ({ opacity: 0, x: dir >= 0 ? -18 : 18 }),
  }

  return (
    <section
      aria-label={`${vehicle.name} Showcase Carousel`}
      onMouseEnter={() => setHeroHovered(true)}
      onMouseLeave={() => setHeroHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{ background: vehicle.gradientBg }}
      className="relative flex h-dvh w-full flex-col justify-between overflow-hidden transition-[background] duration-700"
    >
      {/* Full-bleed cross-fading studio scenes (tablet/desktop) */}
      <div className="pointer-events-none absolute inset-0 z-0 hidden select-none md:block">
        <AnimatePresence mode="sync" initial={false}>
          <motion.img
            key={vehicle.id}
            src={vehicle.heroImage}
            alt={`${vehicle.name} studio side profile`}
            initial={{ opacity: 0, scale: 1.03, x: direction >= 0 ? 20 : -20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 h-full w-full object-cover object-[50%_74%]"
            draggable="false"
          />
        </AnimatePresence>

        {/* Subtle top vignette for crisp navigation & headline contrast across every car theme */}
        <div
          className="absolute inset-x-0 top-0 h-[36vh] bg-gradient-to-b from-[#1A2026]/42 via-[#23292F]/14 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Hover Carousel Arrows — shifted downward into the clear side margin well below all headline text */}
      <button
        type="button"
        onClick={() => onStepVehicle(-1)}
        aria-label="Previous vehicle"
        className={`absolute top-[68%] left-3 z-30 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-[#171D22]/45 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-white/70 hover:bg-[#171D22]/75 sm:left-5 sm:h-11 sm:w-11 lg:left-7 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white/70 ${
          heroHovered ? 'opacity-95' : 'opacity-45 md:opacity-30'
        }`}
      >
        <ChevronLeft className="h-5 w-5" strokeWidth={1.7} />
      </button>

      <button
        type="button"
        onClick={() => onStepVehicle(1)}
        aria-label="Next vehicle"
        className={`absolute top-[68%] right-3 z-30 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-[#171D22]/45 text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-white/70 hover:bg-[#171D22]/75 sm:right-5 sm:h-11 sm:w-11 lg:right-7 focus:outline-none focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-white/70 ${
          heroHovered ? 'opacity-95' : 'opacity-45 md:opacity-30'
        }`}
      >
        <ChevronRight className="h-5 w-5" strokeWidth={1.7} />
      </button>

      {/* Top Navigation */}
      <Navbar
        activeNav={activeNav}
        onSelectNav={onSelectNav}
        onOpenSell={onOpenSell}
      />

      {/* Main Content Layout — strictly sized to fit 100dvh without overlapping any car silhouette */}
      <div className="relative z-10 mx-auto flex min-h-0 w-full flex-1 flex-col justify-between px-5 pt-14 pb-4 sm:px-8 sm:pt-16 sm:pb-5 lg:px-10 lg:pt-[70px] lg:pb-6">
        {/* Top Split Hero Copy kept cleanly within the upper sky zone */}
        <div className="flex shrink-0 flex-col gap-4 md:flex-row md:items-start md:justify-between md:gap-8">
          {/* Left: Height-aware 3-line Headline + Subtitle (never dips into the car roof/wing) */}
          <div className="max-w-[780px]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={vehicle.id}
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1 className="font-display text-[clamp(2rem,min(4.1vw,6.2vh),4.1rem)] font-bold leading-[1.02] tracking-[-0.03em] text-white uppercase drop-shadow-[0_2px_16px_rgba(18,22,26,0.2)]">
                  {vehicle.headlineLines.map((line) => (
                    <span key={line} className="block whitespace-nowrap">
                      {line}
                    </span>
                  ))}
                </h1>
                <p className="mt-3 font-display text-[clamp(0.95rem,min(1.5vw,2.3vh),1.35rem)] font-medium tracking-[0.04em] text-white/95 uppercase sm:mt-3.5">
                  {vehicle.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Editorial Description + Underlined Action Link */}
          <div className="flex flex-col items-start md:items-end md:pt-0.5">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.p
                key={vehicle.id}
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[300px] text-left text-[clamp(0.78rem,min(1.05vw,1.8vh),0.9rem)] leading-[1.5] font-light text-white/90 sm:max-w-[320px] md:text-right"
              >
                {vehicle.description}
              </motion.p>
            </AnimatePresence>

            <button
              type="button"
              onClick={onOpenCollections}
              className="group mt-6 flex w-[180px] cursor-pointer items-center justify-between border-b border-white/65 pb-2.5 text-[13px] font-normal tracking-[0.01em] text-white/95 transition-colors duration-200 hover:border-white hover:text-white md:mt-14 lg:mt-16 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            >
              <span>{SHARED_UI.ctaText}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </button>
          </div>
        </div>

        {/* Mobile-only centered car band sized responsively to fit inside 100dvh with zero clipping or scroll */}
        <div className="relative -mx-5 flex min-h-0 flex-1 items-center justify-center overflow-hidden sm:-mx-8 md:hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={vehicle.id}
              src={vehicle.heroImage}
              alt={`${vehicle.name} studio side profile`}
              initial={{ opacity: 0, x: direction >= 0 ? 28 : -28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction >= 0 ? -24 : 24 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="max-h-full w-full scale-[1.05] object-contain"
              draggable="false"
            />
          </AnimatePresence>
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-10 transition-colors duration-500"
            style={{
              background: `linear-gradient(to bottom, ${vehicle.skyBase}, transparent)`,
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8 transition-colors duration-500"
            style={{
              background: `linear-gradient(to top, ${vehicle.floorBase}, transparent)`,
            }}
            aria-hidden="true"
          />
        </div>

        {/* Desktop flexible breathing room over the centered car silhouette */}
        <div className="hidden min-h-0 md:block md:flex-1" />

        {/* Bottom 4 Frosted Performance Metric Cards (model-name panel removed as requested) */}
        <div className="shrink-0 pt-2">
          <SpecCards
            specs={vehicle.specs}
            vehicleId={vehicle.id}
            accentColor={vehicle.accent}
            selectedSpec={selectedSpec}
            onSelectSpec={onSelectSpec}
          />
        </div>
      </div>
    </section>
  )
}
