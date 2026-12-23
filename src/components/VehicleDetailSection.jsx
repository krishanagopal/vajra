import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Gauge,
  Info,
  Link2,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
  Cog,
  Compass,
} from 'lucide-react'

const SMOOTH_EASE = [0.16, 1, 0.3, 1]

function getCategoryIcon(categoryId) {
  switch (categoryId) {
    case 'performance':
      return Zap
    case 'design':
      return Sparkles
    case 'safety':
      return ShieldCheck
    case 'luxury':
      return Compass
    default:
      return Gauge
  }
}

export function VehicleDetailSection({
  activeVehicle,
  onBack,
  onOpenSell,
}) {
  const showcase = activeVehicle.showcase
  const [activeCategoryId, setActiveCategoryId] = useState('design')
  const [activeHotspotId, setActiveHotspotId] = useState(null)
  const [selectedColorIndex, setSelectedColorIndex] = useState(0)
  const [showInfoNote, setShowInfoNote] = useState(false)
  const railRef = useRef(null)

  // Reset interactive state smoothly when switching vehicles
  useEffect(() => {
    setActiveCategoryId('design')
    setActiveHotspotId(null)
    const defaultIdx = activeVehicle.id === 'nova' ? 3 : 0
    setSelectedColorIndex(defaultIdx)
    setShowInfoNote(false)
  }, [activeVehicle.id])

  const selectedColor =
    showcase.colors[selectedColorIndex] || showcase.colors[0]
  const activeCategory =
    showcase.categories.find((c) => c.id === activeCategoryId) ||
    showcase.categories[0]
  const activeHotspot = activeHotspotId
    ? showcase.hotspots.find((h) => h.id === activeHotspotId)
    : null

  const calloutTitle = activeHotspot ? activeHotspot.title : activeCategory.title
  const calloutBody = activeHotspot ? activeHotspot.body : activeCategory.body
  const CalloutIcon = getCategoryIcon(
    activeHotspot ? activeHotspot.category : activeCategory.id
  )

  const handleCategoryClick = (categoryId) => {
    setActiveCategoryId(categoryId)
    setActiveHotspotId(null)
  }

  const handleHotspotClick = (hotspot) => {
    setActiveHotspotId((prev) => (prev === hotspot.id ? null : hotspot.id))
    setActiveCategoryId(hotspot.category)
  }

  const scrollRail = (delta) => {
    if (!railRef.current) return
    railRef.current.scrollBy({ left: delta * 300, behavior: 'smooth' })
  }

  return (
    <motion.section
      id="vehicle-details"
      role="dialog"
      aria-modal="true"
      aria-label={`${activeVehicle.name} Feature Showcase`}
      initial={{ x: '-100%', opacity: 0.92 }}
      animate={{ x: '0%', opacity: 1 }}
      exit={{ x: '-100%', opacity: 0.92 }}
      transition={{ duration: 0.72, ease: SMOOTH_EASE }}
      className="fixed inset-0 z-40 h-dvh w-full overflow-x-hidden overflow-y-auto overscroll-contain bg-[#F7F8FA] text-[#10151A] shadow-[24px_0_70px_-20px_rgba(16,21,26,0.35)] will-change-transform"
    >
      {/* Subtle studio top radial highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_65%_60%_at_50%_40%,rgba(255,255,255,0.98)_0%,rgba(240,243,246,0.35)_60%,transparent_100%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-[1440px] flex-col justify-between px-5 pt-7 pb-10 sm:px-8 sm:pt-9 sm:pb-12 lg:px-14 lg:pt-10 lg:pb-14">
        {/* Top Header Row: Back Button + Single-Car Title */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="relative">
            {/* Back arrow button — sole way back to the landing page */}
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to landing page"
              className="group mb-4 inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-[12.5px] font-medium text-[#10151A] shadow-[0_6px_18px_-10px_rgba(16,21,26,0.16)] transition-all duration-200 hover:-translate-x-0.5 hover:border-[#10151A] hover:bg-[#10151A] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#10151A]/40"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
                strokeWidth={2}
              />
              <span>Back</span>
            </button>

            <div className="flex items-center gap-3">
              <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-bold tracking-[-0.03em] text-[#10151A] leading-none">
                {activeVehicle.name}
              </h2>
              <button
                type="button"
                onClick={() => setShowInfoNote((prev) => !prev)}
                aria-label={`About ${activeVehicle.name}`}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#5B6670] shadow-xs transition hover:border-black/25 hover:text-[#10151A]"
              >
                <Info className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </div>
            <p className="mt-2 text-[13px] font-normal tracking-[0.01em] text-[#66727D] sm:text-[14px]">
              {showcase.subtitleMeta}
            </p>

            <AnimatePresence>
              {showInfoNote && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: 0.22 }}
                  className="absolute top-full left-0 z-30 mt-3 w-[290px] rounded-2xl border border-black/10 bg-white p-4 text-[12.5px] leading-relaxed text-[#48535D] shadow-[0_18px_40px_-14px_rgba(16,21,26,0.18)]"
                >
                  {activeVehicle.summary}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-black/8 bg-white px-4 py-2 text-[12px] font-medium text-[#4E5963] shadow-[0_4px_14px_-8px_rgba(16,21,26,0.1)]">
            <span
              className="h-2.5 w-2.5 rounded-full ring-1 ring-black/15"
              style={{ backgroundColor: activeVehicle.swatch }}
              aria-hidden="true"
            />
            {activeVehicle.allocation}
          </span>
        </div>

        {/* Main Interactive Stage: Category Pills | Car + Hotspots | Callout Card */}
        <div className="relative my-8 grid grid-cols-1 items-center gap-6 lg:my-10 lg:grid-cols-[152px_1fr_270px] lg:gap-6">
          {/* Left: Vertical Category Pills */}
          <div
            role="tablist"
            aria-label="Vehicle feature categories"
            className="flex flex-row gap-2 overflow-x-auto pb-1 no-scrollbar lg:flex-col lg:gap-3 lg:overflow-visible lg:pb-0"
          >
            {showcase.categories.map((cat) => {
              const isActive = cat.id === activeCategoryId
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`relative shrink-0 cursor-pointer rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors ${
                    isActive
                      ? 'text-white shadow-[0_10px_24px_-10px_rgba(16,21,26,0.45)]'
                      : 'border border-black/8 bg-white text-[#4E5963] shadow-[0_4px_14px_-8px_rgba(16,21,26,0.08)] hover:border-black/20 hover:text-[#10151A]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="detailCategoryPill"
                      transition={{
                        type: 'spring',
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#10151A]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              )
            })}
          </div>

          {/* Center: Car Stage with Subtle Watermark, Warranty Bubble & Hotspot Pins */}
          <div className="relative flex min-h-[260px] w-full items-center justify-center sm:min-h-[360px] lg:min-h-[420px]">
            {/* Giant ultra-subtle background watermark */}
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
              aria-hidden="true"
            >
              <span className="font-display text-[clamp(6rem,18vw,16rem)] font-bold tracking-[0.06em] text-[#10151A]/[0.035] uppercase">
                {activeVehicle.shortName}
              </span>
            </div>

            {/* Subtle floating warranty note bubble above rear panel (desktop) */}
            <motion.div
              key={`${activeVehicle.id}-note`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: SMOOTH_EASE }}
              className="pointer-events-none absolute top-0 left-[6%] z-20 hidden max-w-[235px] rounded-2xl border border-black/6 bg-white/90 px-4 py-3 text-[11.5px] leading-[1.45] text-[#5B6670] shadow-[0_14px_34px_-16px_rgba(16,21,26,0.16)] backdrop-blur-md xl:block"
            >
              {showcase.warrantyNote}
            </motion.div>

            {/* Car Side Profile Image + Hotspot Overlay */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeVehicle.id}
                initial={{ opacity: 0, scale: 0.96, x: 24 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.98, x: -24 }}
                transition={{ duration: 0.65, ease: SMOOTH_EASE }}
                className="relative z-10 w-full max-w-[820px] overflow-hidden rounded-[28px]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[28px] bg-[#EEF1F4] shadow-[0_24px_60px_-28px_rgba(16,21,26,0.22)]">
                  <img
                    src={activeVehicle.studioImage || activeVehicle.heroImage}
                    alt={`${activeVehicle.name} side profile`}
                    style={{ filter: selectedColor.filter }}
                    className="h-full w-full object-cover object-[50%_72%] transition-[filter] duration-500 ease-out"
                    draggable="false"
                  />

                  {/* Soft feathered edge frame to harmonize into the bright gallery canvas */}
                  <div
                    className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-black/6"
                    aria-hidden="true"
                  />

                  {/* Interactive Hotspot Pins */}
                  {showcase.hotspots.map((hotspot, index) => {
                    const isSelected = activeHotspotId === hotspot.id
                    const isCategoryMatch =
                      !activeHotspotId && hotspot.category === activeCategoryId
                    const isHighlighted = isSelected || isCategoryMatch
                    return (
                      <motion.button
                        key={hotspot.id}
                        type="button"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.2 + index * 0.08,
                          ease: SMOOTH_EASE,
                        }}
                        onClick={() => handleHotspotClick(hotspot)}
                        style={{
                          left: `${hotspot.x}%`,
                          top: `${hotspot.y}%`,
                        }}
                        className={`group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none ${
                          hotspot.side === 'left'
                            ? 'flex flex-row-reverse items-center gap-2'
                            : 'flex flex-row items-center gap-2'
                        }`}
                        aria-label={`Inspect ${hotspot.label}`}
                        aria-pressed={isSelected}
                      >
                        {/* Pulsing pin dot */}
                        <span
                          className={`relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 ${
                            isHighlighted
                              ? 'scale-110 bg-white/85 shadow-[0_0_0_6px_rgba(255,255,255,0.3)]'
                              : 'bg-white/55 group-hover:scale-105 group-hover:bg-white/80'
                          }`}
                        >
                          <span
                            className={`h-2.5 w-2.5 rounded-full transition-colors ${
                              isHighlighted
                                ? 'bg-[#10151A]'
                                : 'bg-[#10151A]/75 group-hover:bg-[#10151A]'
                            }`}
                          />
                        </span>

                        {/* Pill label */}
                        <span
                          className={`hidden whitespace-nowrap rounded-full px-3 py-1.5 text-[11.5px] font-medium backdrop-blur-md transition-all duration-300 sm:inline-block ${
                            isHighlighted
                              ? 'bg-[#10151A]/85 text-white shadow-md'
                              : 'bg-black/45 text-white/95 group-hover:bg-[#10151A]/75'
                          }`}
                        >
                          {hotspot.label}
                        </span>
                      </motion.button>
                    )
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Floating Callout Stack (Dark Header + Description Card + Atelier Badge) */}
          <div className="flex flex-col gap-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeVehicle.id}-${activeHotspotId || activeCategoryId}`}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.36, ease: SMOOTH_EASE }}
                className="flex flex-col gap-2.5"
              >
                {/* Dark Pill Title Card */}
                <div className="flex items-center gap-3 rounded-2xl bg-[#10151A] px-4 py-3.5 text-white shadow-[0_18px_36px_-18px_rgba(16,21,26,0.55)]">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/12 text-white">
                    <CalloutIcon className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-display text-[13.5px] font-semibold tracking-[-0.01em]">
                      {calloutTitle}
                    </p>
                    {activeHotspot && (
                      <p className="truncate text-[11px] text-white/65">
                        {activeHotspot.metric}
                      </p>
                    )}
                  </div>
                </div>

                {/* Light Description Card */}
                <div className="rounded-2xl border border-black/8 bg-white p-4 text-[12.5px] leading-[1.55] text-[#4E5963] shadow-[0_16px_38px_-18px_rgba(16,21,26,0.12)]">
                  {calloutBody}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Subtle Atelier / Commission Pill */}
            <button
              type="button"
              onClick={onOpenSell}
              className="inline-flex w-fit cursor-pointer items-center gap-2.5 rounded-full border border-black/8 bg-white px-4 py-2 text-[12px] font-medium text-[#2A333B] shadow-[0_8px_20px_-12px_rgba(16,21,26,0.15)] transition hover:border-black/25 hover:bg-[#10151A] hover:text-white"
            >
              <Link2 className="h-3.5 w-3.5 opacity-75" strokeWidth={1.8} />
              <span>{showcase.atelierBadge}</span>
            </button>
          </div>
        </div>

        {/* Bottom: Feature Highlights Heading + Color Swatches + Card Rail */}
        <div className="mt-2 border-t border-black/6 pt-6 sm:pt-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <h3 className="font-display text-[18px] font-semibold tracking-[-0.02em] text-[#10151A] sm:text-[21px]">
                Feature Highlights
              </h3>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-black/10 bg-white text-[#66727D]">
                <Info className="h-3.5 w-3.5" strokeWidth={1.8} />
              </span>
            </div>

            {/* Interactive Color Swatches */}
            <div className="flex items-center gap-3">
              <span className="text-[13px] font-medium text-[#10151A]">
                Colors
              </span>
              <div className="flex items-center gap-2">
                {showcase.colors.map((color, idx) => {
                  const isSelected = idx === selectedColorIndex
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIndex(idx)}
                      title={color.name}
                      aria-label={`Select color ${color.name}`}
                      aria-pressed={isSelected}
                      style={{ backgroundColor: color.hex }}
                      className={`h-5 w-5 cursor-pointer rounded-full transition-transform duration-200 hover:scale-110 focus:outline-none ${
                        isSelected
                          ? 'scale-110 ring-2 ring-[#10151A] ring-offset-2 ring-offset-[#F7F8FA]'
                          : 'ring-1 ring-black/15'
                      }`}
                    />
                  )
                })}
              </div>
              <span className="hidden text-[11.5px] text-[#66727D] sm:inline">
                {selectedColor.name}
              </span>
            </div>
          </div>

          {/* Horizontal Highlight Cards Row with Arrow Buttons */}
          <div className="relative mt-5 flex items-center gap-3">
            {/* Prev/Next Controls (desktop) */}
            <div className="hidden shrink-0 flex-col gap-2 sm:flex">
              <button
                type="button"
                onClick={() => scrollRail(1)}
                aria-label="Scroll highlights right"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#10151A] shadow-xs transition hover:bg-[#10151A] hover:text-white"
              >
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
              <button
                type="button"
                onClick={() => scrollRail(-1)}
                aria-label="Scroll highlights left"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-black/10 bg-white text-[#10151A] shadow-xs transition hover:bg-[#10151A] hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.8} />
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeVehicle.id}
                ref={railRef}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.42, ease: SMOOTH_EASE }}
                className="grid w-full auto-cols-[minmax(220px,1fr)] grid-flow-col gap-3.5 overflow-x-auto pb-1 no-scrollbar sm:gap-4"
              >
                {showcase.highlights.map((card, index) => {
                  if (card.kind === 'seating') {
                    return (
                      <div
                        key={`${activeVehicle.id}-${card.kind}-${index}`}
                        className="flex min-h-[126px] items-stretch justify-between overflow-hidden rounded-[22px] border border-black/8 bg-white p-4 shadow-[0_10px_28px_-18px_rgba(16,21,26,0.12)]"
                      >
                        <div className="flex flex-col justify-between">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F3F5] text-[#4E5963]">
                            <Users className="h-4 w-4" strokeWidth={1.7} />
                          </span>
                          <div>
                            <p className="text-[11.5px] text-[#6A7580]">
                              {card.label}
                            </p>
                            <p className="font-display text-[17px] font-semibold tracking-[-0.02em] text-[#10151A]">
                              {card.value}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col items-center justify-center rounded-2xl bg-[#EEF1F4] px-5 py-2">
                          <span className="font-display text-[30px] font-bold leading-none text-[#10151A]">
                            {card.number}
                          </span>
                          <span className="mt-1 text-[10px] font-medium tracking-[0.04em] text-[#66727D] uppercase">
                            {card.meta}
                          </span>
                        </div>
                      </div>
                    )
                  }

                  if (card.kind === 'engine') {
                    return (
                      <div
                        key={`${activeVehicle.id}-${card.kind}-${index}`}
                        className="flex min-h-[126px] flex-col justify-between rounded-[22px] border border-black/8 bg-white p-4 shadow-[0_10px_28px_-18px_rgba(16,21,26,0.12)]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F3F5] text-[#4E5963]">
                            <Cog className="h-4 w-4" strokeWidth={1.7} />
                          </span>
                          <span className="text-[12px] font-medium text-[#7B8691]">
                            {card.tag}
                          </span>
                        </div>
                        <div>
                          <p className="text-[11.5px] text-[#6A7580]">
                            {card.kicker}
                          </p>
                          <p className="mt-0.5 font-display text-[15px] font-semibold tracking-[-0.015em] text-[#10151A]">
                            {card.value}
                          </p>
                        </div>
                      </div>
                    )
                  }

                  if (card.kind === 'power') {
                    return (
                      <div
                        key={`${activeVehicle.id}-${card.kind}-${index}`}
                        className="flex min-h-[126px] flex-col justify-between rounded-[22px] border border-black/8 bg-white p-4 shadow-[0_10px_28px_-18px_rgba(16,21,26,0.12)]"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1F3F5] text-[#4E5963]">
                            <Zap className="h-4 w-4" strokeWidth={1.7} />
                          </span>
                          <div className="flex items-baseline gap-1">
                            <span className="font-display text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#10151A]">
                              {card.number}
                            </span>
                            <span className="text-[13px] font-medium text-[#5B6670]">
                              {card.unit}
                            </span>
                          </div>
                        </div>
                        <div>
                          <p className="text-[11.5px] text-[#6A7580]">
                            {card.tag}
                          </p>
                          <p className="mt-0.5 font-display text-[13.5px] font-semibold text-[#10151A]">
                            {card.meta}
                          </p>
                        </div>
                      </div>
                    )
                  }

                  if (card.kind === 'transmission') {
                    return (
                      <div
                        key={`${activeVehicle.id}-${card.kind}-${index}`}
                        className="flex min-h-[126px] flex-col justify-between rounded-[22px] border border-black/8 bg-white p-4 shadow-[0_10px_28px_-18px_rgba(16,21,26,0.12)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1F3F5] text-[#4E5963]">
                            <Gauge className="h-4 w-4" strokeWidth={1.7} />
                          </span>
                          <span className="text-right text-[11px] leading-tight font-medium text-[#7B8691]">
                            {card.tag}
                          </span>
                        </div>
                        <div className="rounded-xl bg-[#10151A] px-3.5 py-2.5 text-white">
                          <p className="font-display text-[15px] font-bold tracking-[0.04em] leading-none">
                            {card.badgeTitle}
                          </p>
                          <p className="mt-1 text-[10.5px] text-white/70">
                            {card.badgeSub}
                          </p>
                        </div>
                      </div>
                    )
                  }

                  return (
                    <div
                      key={`${activeVehicle.id}-${card.kind}-${index}`}
                      className="flex min-h-[126px] flex-col justify-between rounded-[22px] border border-black/8 bg-white p-4 shadow-[0_10px_28px_-18px_rgba(16,21,26,0.12)]"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1F3F5] text-[#4E5963]">
                          <Gauge className="h-4 w-4" strokeWidth={1.7} />
                        </span>
                        <span className="text-[12px] font-medium text-[#7B8691]">
                          {card.tag}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-1">
                          <span className="font-display text-[28px] font-semibold leading-none tracking-[-0.03em] text-[#10151A]">
                            {card.number}
                          </span>
                          {card.unit && (
                            <span className="text-[13px] font-medium text-[#5B6670]">
                              {card.unit}
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-medium text-[#6A7580]">
                          {card.meta}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
