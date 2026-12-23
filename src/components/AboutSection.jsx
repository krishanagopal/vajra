import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Compass,
  Gauge,
  Layers,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react'
import { Navbar } from './Navbar'
import { VEHICLES, SHARED_UI } from '../data/vehicleData'

const SMOOTH_EASE = [0.16, 1, 0.3, 1]

const ABOUT_PILLARS = [
  {
    icon: Zap,
    title: 'Bespoke Engineering',
    subtitle: 'Electric & twin-turbocharged commissions.',
  },
  {
    icon: Gauge,
    title: 'Track-Bred Poise',
    subtitle: '0–100 km/h in as little as 3.6s.',
  },
  {
    icon: Layers,
    title: 'Atelier Craft',
    subtitle: 'Hand-finished coachwork. Milled alloy.',
  },
  {
    icon: ShieldCheck,
    title: 'Curated Provenance',
    subtitle: 'Authenticated heritage. Concierge care.',
  },
]

const PHILOSOPHY_VALUES = [
  { icon: Award, label: 'Concours Provenance' },
  { icon: Compass, label: 'Driver-First Balance' },
  { icon: Sparkles, label: 'Timeless Coachwork' },
]

const ATELIER_METRICS = [
  { value: '3.6s', label: '0–100 km/h' },
  { value: '760 km', label: 'Grand Touring Range' },
  { value: '540 hp', label: 'Peak Output' },
  { value: '4 Icons', label: 'Curated Commissions' },
]

export function AboutSection({
  activeVehicle,
  activeNav,
  onSelectNav,
  onOpenSell,
  onOpenCollections,
  onClose,
}) {
  const accent = activeVehicle?.accent || '#A8C4CE'
  const skyBase = activeVehicle?.skyBase || '#556066'
  const showcaseCar = activeVehicle || VEHICLES[0]
  const philosophyCar =
    VEHICLES.find((v) => v.id !== showcaseCar.id && v.id === 'nova') ||
    VEHICLES[2]

  const midSlate = '#4D575E'

  return (
    <motion.section
      id="about-vajra"
      role="dialog"
      aria-modal="true"
      aria-label="About Vajra"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: SMOOTH_EASE }}
      style={{
        background: `linear-gradient(180deg, ${skyBase} 0%, ${midSlate} 48%, #475158 100%)`,
      }}
      className="fixed inset-0 z-40 h-dvh w-full overflow-x-hidden overflow-y-auto overscroll-contain text-white"
    >
      {/* 1. FULL-BLEED HERO BAND — car melts seamlessly into the page background just like Explore */}
      <div className="relative w-full overflow-hidden">
        {/* Full-bleed studio car layer */}
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: SMOOTH_EASE }}
          className="pointer-events-none absolute inset-0 z-0 select-none"
          aria-hidden="true"
        >
          <img
            src={showcaseCar.heroImage}
            alt=""
            className="h-full w-full object-cover object-[68%_78%] md:object-[58%_76%]"
            draggable="false"
          />
          {/* Left-to-right sky feather so left text sits cleanly on studio slate */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(90deg, ${skyBase} 0%, ${skyBase}F2 30%, ${skyBase}A6 50%, ${skyBase}22 72%, transparent 90%)`,
            }}
          />
          {/* Top vignette for floating navbar contrast */}
          <div className="absolute inset-x-0 top-0 h-[30vh] bg-gradient-to-b from-[#1A2026]/42 via-[#23292F]/14 to-transparent" />
          {/* Bottom feather dissolving the studio floor into the continuous About canvas */}
          <div
            className="absolute inset-x-0 bottom-0 h-36"
            style={{
              background: `linear-gradient(to top, ${midSlate} 0%, ${midSlate}D9 28%, transparent 100%)`,
            }}
          />
        </motion.div>

        {/* Floating Navbar */}
        <Navbar
          activeNav={activeNav}
          onSelectNav={onSelectNav}
          onOpenSell={onOpenSell}
        />

        {/* Hero Copy positioned over the left sky zone */}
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
                About Vajra
              </span>
              <span className="h-px w-16 bg-white/30" aria-hidden="true" />
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.2rem,3.8vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white drop-shadow-[0_2px_18px_rgba(18,22,26,0.22)]">
              Redefining Heritage.
              <span className="block" style={{ color: accent }}>
                Engineering Tomorrow.
              </span>
            </h1>

            <p className="mt-5 max-w-[460px] text-[14px] leading-[1.7] font-light text-white/90 drop-shadow-[0_1px_10px_rgba(18,22,26,0.2)]">
              Vajra is more than an automotive atelier — it is a dialogue
              between golden-era coachbuilding and modern mechanical precision.
              Every commission is sculpted for collectors who revere classic
              proportion yet refuse to compromise on poise.
            </p>

            <p className="mt-3.5 max-w-[460px] text-[14px] leading-[1.7] font-light text-white/82 drop-shadow-[0_1px_10px_rgba(18,22,26,0.2)]">
              From silent dual-motor grand tourers to twin-turbocharged flat-six
              and handcrafted biturbo V8 icons, each Vajra is built to stir the
              senses on every coastal pass and circuit apex.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onOpenCollections}
                className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/45 bg-white/12 px-6 py-2.5 text-[13px] font-medium text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white hover:text-[#171C20]"
              >
                <span>Our Vision</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 2. FOUR-PILLAR FEATURE STRIP */}
      <div className="relative z-10 mx-auto w-full max-w-[1340px] px-6 sm:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: SMOOTH_EASE }}
          className="grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 py-7 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {ABOUT_PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="flex flex-col items-center px-5 py-4 text-center lg:py-1"
              >
                <Icon
                  className="h-5 w-5"
                  style={{ color: accent }}
                  strokeWidth={1.6}
                />
                <h2 className="mt-3 font-display text-[15px] font-semibold tracking-[-0.01em] text-white">
                  {pillar.title}
                </h2>
                <p className="mt-1 text-[12.5px] font-light text-white/75">
                  {pillar.subtitle}
                </p>
              </div>
            )
          })}
        </motion.div>
      </div>

      {/* 3. FULL-BLEED PHILOSOPHY BAND — second car melts seamlessly on the left */}
      <div className="relative mt-6 w-full overflow-hidden py-16 lg:py-24">
        {/* Full-bleed background car layer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: SMOOTH_EASE }}
          className="pointer-events-none absolute inset-0 z-0 select-none"
          aria-hidden="true"
        >
          <img
            src={philosophyCar.heroImage}
            alt=""
            className="h-full w-full object-cover object-[28%_72%] lg:object-[25%_72%]"
            draggable="false"
          />
          {/* Right-to-left slate fade so right-side Philosophy copy sits on clean studio slate */}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(270deg, ${midSlate} 0%, ${midSlate}F2 36%, ${midSlate}AE 56%, ${midSlate}33 78%, transparent 94%)`,
            }}
          />
          {/* Top & bottom vertical feathers so zero horizontal edges exist */}
          <div
            className="absolute inset-x-0 top-0 h-28"
            style={{
              background: `linear-gradient(to bottom, ${midSlate} 0%, transparent 100%)`,
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28"
            style={{
              background: `linear-gradient(to top, #4A545B 0%, transparent 100%)`,
            }}
          />
        </motion.div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1340px] justify-end px-6 sm:px-10 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: SMOOTH_EASE }}
            className="w-full max-w-[540px]"
          >
            <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[10.5px] font-medium tracking-[0.18em] text-white/95 uppercase backdrop-blur-md">
              Our Philosophy
            </span>

            <h2 className="mt-4 font-display text-[clamp(1.75rem,2.9vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white drop-shadow-[0_2px_14px_rgba(18,22,26,0.2)]">
              Performance with a{' '}
              <span style={{ color: accent }}>Purpose</span>
            </h2>

            <p className="mt-4 text-[13.5px] leading-[1.7] font-light text-white/90">
              At Vajra, we believe collector automobiles deserve to be driven,
              not hidden behind velvet ropes. Every chassis is calibrated for
              tactile steering feedback, composed grand-touring comfort, and
              unmistakable visual restraint.
            </p>
            <p className="mt-3 text-[13.5px] leading-[1.7] font-light text-white/80">
              Our goal is to preserve automotive soul while elevating reliability,
              safety, and finish quality to contemporary flagship standards.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/15 pt-5">
              {PHILOSOPHY_VALUES.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-2.5 text-[12.5px] text-white/90"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0"
                      style={{ color: accent }}
                      strokeWidth={1.7}
                    />
                    <span>{item.label}</span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* 4. FOUR-STAT OPEN ROW & CLOSING CTA */}
      <div className="relative z-10 mx-auto w-full max-w-[1340px] px-6 pb-20 sm:px-10 lg:px-12 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: SMOOTH_EASE }}
          className="grid grid-cols-2 divide-y divide-white/15 border-y border-white/15 py-6 sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          {ATELIER_METRICS.map((stat) => (
            <div key={stat.label} className="px-6 py-4 text-center">
              <p className="font-display text-[clamp(1.7rem,2.5vw,2.2rem)] font-bold tracking-[-0.025em] text-white">
                {stat.value}
              </p>
              <p className="mt-1 text-[12px] font-light text-white/75">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: SMOOTH_EASE }}
          className="mt-14 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center"
        >
          <div>
            <h3 className="font-display text-[clamp(1.35rem,2.2vw,1.8rem)] font-bold tracking-[-0.02em] text-white">
              Be a part of the Vajra legacy.
            </h3>
            <p className="mt-1 text-[13.5px] font-light text-white/80">
              Reserve a private commission or consign your classic with our
              atelier.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenSell}
            className="group inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full bg-white px-7 py-3 text-[13px] font-semibold text-[#171C20] shadow-[0_10px_28px_-10px_rgba(0,0,0,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F3F6F8]"
          >
            <span>{SHARED_UI.headerCta}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={1.8}
            />
          </button>
        </motion.div>
      </div>
    </motion.section>
  )
}
