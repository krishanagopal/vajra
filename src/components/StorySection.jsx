import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Navbar } from './Navbar'
import { STORY_MILESTONES, VEHICLES, SHARED_UI } from '../data/vehicleData'

const SMOOTH_EASE = [0.16, 1, 0.3, 1]

export function StorySection({
  activeVehicle,
  activeNav,
  onSelectNav,
  onOpenSell,
  onOpenCollections,
  onClose,
}) {
  const accent = activeVehicle?.accent || '#A8C4CE'
  const skyBase = activeVehicle?.skyBase || '#556066'
  const heritageCar = VEHICLES[3] || activeVehicle || VEHICLES[0]
  const midSlate = '#4D575E'

  return (
    <motion.section
      id="our-story"
      role="dialog"
      aria-modal="true"
      aria-label="Our Story"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: SMOOTH_EASE }}
      style={{
        background: `linear-gradient(180deg, ${skyBase} 0%, ${midSlate} 52%, #475158 100%)`,
      }}
      className="fixed inset-0 z-40 h-dvh w-full overflow-x-hidden overflow-y-auto overscroll-contain text-white"
    >
      {/* 1. MINIMALIST FULL-BLEED HERO BAND */}
      <div className="relative w-full overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: SMOOTH_EASE }}
          className="pointer-events-none absolute inset-0 z-0 select-none"
          aria-hidden="true"
        >
          <img
            src={heritageCar.heroImage}
            alt=""
            className="h-full w-full object-cover object-[68%_76%] md:object-[60%_74%]"
            draggable="false"
          />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(90deg, ${skyBase} 0%, ${skyBase}F2 30%, ${skyBase}A6 52%, ${skyBase}26 76%, transparent 94%)`,
            }}
          />
          <div className="absolute inset-x-0 top-0 h-[28vh] bg-gradient-to-b from-[#1A2026]/42 via-[#23292F]/14 to-transparent" />
          <div
            className="absolute inset-x-0 bottom-0 h-36"
            style={{
              background: `linear-gradient(to top, ${midSlate} 0%, ${midSlate}D9 30%, transparent 100%)`,
            }}
          />
        </motion.div>

        {/* Floating Navbar */}
        <Navbar
          activeNav={activeNav}
          onSelectNav={onSelectNav}
          onOpenSell={onOpenSell}
        />

        <div className="relative z-10 mx-auto w-full max-w-[1340px] px-6 pt-8 pb-24 sm:px-10 lg:px-12 lg:pt-12 lg:pb-32">
          <button
            type="button"
            onClick={onClose}
            className="group mb-6 inline-flex cursor-pointer items-center gap-2 text-[12px] font-medium tracking-[0.04em] text-white/80 transition hover:text-white"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth={1.8}
            />
            <span>Back to Showcase</span>
          </button>

          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="max-w-[520px]"
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[10.5px] font-medium tracking-[0.18em] text-white/95 uppercase backdrop-blur-md">
                Our Story
              </span>
              <span className="h-px w-16 bg-white/30" aria-hidden="true" />
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.2rem,3.8vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white drop-shadow-[0_2px_18px_rgba(18,22,26,0.22)]">
              A Heritage of Motion.
              <span className="block" style={{ color: accent }}>
                Built Without Compromise.
              </span>
            </h1>

            <p className="mt-5 max-w-[460px] text-[14px] leading-[1.7] font-light text-white/90 drop-shadow-[0_1px_10px_rgba(18,22,26,0.2)]">
              Born from an obsession with pre-war streamlining and golden-era
              European grand tourers, Vajra exists to preserve timeless
              automotive silhouette while re-engineering every mile beneath the
              skin.
            </p>
          </motion.div>
        </div>
      </div>

      {/* 2. MINIMALIST THREE-ERA TIMELINE (borderless on slate canvas) */}
      <div className="relative z-10 mx-auto w-full max-w-[1340px] px-6 pb-20 sm:px-10 lg:px-12 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: SMOOTH_EASE }}
          className="grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 py-4 md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {STORY_MILESTONES.map((milestone) => (
            <div
              key={milestone.year}
              className="px-2 py-6 md:px-8 md:py-6 first:md:pl-0 last:md:pr-0"
            >
              <span
                className="font-display text-[13px] font-semibold tracking-[0.14em] uppercase"
                style={{ color: accent }}
              >
                {milestone.year}
              </span>
              <h2 className="mt-2 font-display text-[20px] font-bold tracking-[-0.02em] text-white">
                {milestone.title}
              </h2>
              <p className="mt-2.5 text-[13.5px] leading-[1.7] font-light text-white/80">
                {milestone.copy}
              </p>
            </div>
          ))}
        </motion.div>

        {/* 3. MINIMALIST CLOSING STATEMENT & ACTIONS */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: SMOOTH_EASE }}
          className="mt-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"
        >
          <div>
            <h3 className="font-display text-[clamp(1.35rem,2.2vw,1.8rem)] font-bold tracking-[-0.02em] text-white">
              Every commission carries the road ahead.
            </h3>
            <p className="mt-1 text-[13.5px] font-light text-white/80">
              Explore our four icons or inquire about a private build slot.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenCollections}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/45 bg-white/12 px-6 py-2.5 text-[13px] font-medium text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white hover:text-[#171C20]"
            >
              <span>{SHARED_UI.ctaText}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </button>

            <button
              type="button"
              onClick={onOpenSell}
              className="inline-flex cursor-pointer items-center rounded-full bg-white px-6 py-2.5 text-[13px] font-semibold text-[#171C20] shadow-[0_10px_28px_-10px_rgba(0,0,0,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F3F6F8]"
            >
              {SHARED_UI.headerCta}
            </button>
          </div>
        </motion.div>
      </div>
    </motion.section>
  )
}
