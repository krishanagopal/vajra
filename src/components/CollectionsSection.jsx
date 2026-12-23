import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Navbar } from './Navbar'
import { VEHICLES, SHARED_UI } from '../data/vehicleData'

const SMOOTH_EASE = [0.16, 1, 0.3, 1]

const COLLECTION_METRICS = [
  { value: '4 Icons', label: 'Curated Commissions' },
  { value: '3.6s', label: 'Fastest 0–100 km/h' },
  { value: '760 km', label: 'Max Touring Range' },
  { value: '360 km/h', label: 'Peak Velocity' },
]

export function CollectionsSection({
  activeVehicle,
  activeNav,
  onSelectNav,
  onOpenSell,
  onOpenVehicleDetail,
}) {
  const skyBase = activeVehicle?.skyBase || '#556066'
  const midSlate = '#4D575E'

  return (
    <motion.section
      id="vajra-collections"
      role="dialog"
      aria-modal="true"
      aria-label="Vajra Collections"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: SMOOTH_EASE }}
      style={{
        background: `linear-gradient(180deg, ${skyBase} 0%, ${midSlate} 34%, #475158 100%)`,
      }}
      className="fixed inset-0 z-40 h-dvh w-full overflow-x-hidden overflow-y-auto overscroll-contain text-white"
    >
      {/* 1. FIRST SCREEN (100dvh): Full-Bleed Lineup Banner (responsive for mobile & desktop) */}
      <div
        className="relative flex min-h-[78dvh] w-full flex-col justify-between overflow-hidden md:min-h-dvh"
        style={{
          background: `linear-gradient(180deg, #3E6D96 0%, #5B8BB2 32%, #90B7D3 52%, #6895B7 74%, ${midSlate} 100%)`,
        }}
      >
        {/* Desktop full-bleed edge-to-edge background image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: SMOOTH_EASE }}
          className="pointer-events-none absolute inset-x-0 top-[64px] bottom-0 z-0 hidden select-none md:block"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, black 10%, black 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, black 10%, black 100%)',
          }}
        >
          <img
            src="/images/vajra-lineup-banner.jpg"
            alt="Vajra: The World's Leading Vehicle Manufacturer — Aero, Volt, Apex, Nova"
            className="h-full w-full object-cover object-top"
            draggable="false"
          />
        </motion.div>

        {/* Subtle top vignette for crisp floating navbar contrast */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[20vh] bg-gradient-to-b from-[#1A2026]/38 via-[#23292F]/12 to-transparent"
          aria-hidden="true"
        />

        {/* Floating Navbar */}
        <Navbar
          activeNav={activeNav}
          onSelectNav={onSelectNav}
          onOpenSell={onOpenSell}
        />

        {/* Mobile-only uncropped full-width banner seamlessly feathered into the matching sky-ice gradient */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: SMOOTH_EASE }}
          className="relative z-10 my-auto w-full py-6 md:hidden"
        >
          <div
            className="relative w-full overflow-hidden"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
              maskImage:
                'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
            }}
          >
            <img
              src="/images/vajra-lineup-banner.jpg"
              alt="Vajra: The World's Leading Vehicle Manufacturer — Aero, Volt, Apex, Nova"
              className="block h-auto w-full object-contain"
              draggable="false"
            />
            <a
              href="#collections-overview"
              aria-label="Explore Vajra Collections below"
              className="absolute bottom-[4%] left-1/2 h-[15%] w-[30%] -translate-x-1/2 cursor-pointer"
            />
          </div>
        </motion.div>

        {/* Desktop interactive click target over the banner's EXPLORE MORE area */}
        <a
          href="#collections-overview"
          aria-label="Explore Vajra Collections below"
          className="relative z-10 mx-auto mb-[4vh] hidden h-14 w-56 cursor-pointer rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 md:block"
        />

        {/* Bottom feather melting seamlessly into the #4D575E editorial canvas below */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 md:h-28"
          style={{
            background: `linear-gradient(to top, ${midSlate} 0%, ${midSlate}D9 30%, transparent 100%)`,
          }}
          aria-hidden="true"
        />
      </div>

      {/* 2. FOUR-COLUMN COLLECTION LINEUP STRIP */}
      <div
        id="collections-overview"
        className="relative z-10 mx-auto w-full max-w-[1340px] px-6 pt-10 sm:px-10 lg:px-12"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: SMOOTH_EASE }}
          className="grid grid-cols-1 divide-y divide-white/15 border-y border-white/15 py-6 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {VEHICLES.map((car, idx) => (
            <button
              key={car.id}
              type="button"
              onClick={() => onOpenVehicleDetail(idx)}
              className="group flex cursor-pointer flex-col items-center px-5 py-4 text-center transition hover:bg-white/[0.04] lg:py-2"
            >
              <span
                className="text-[11px] font-medium tracking-[0.16em] uppercase"
                style={{ color: car.accent }}
              >
                {car.year}
              </span>
              <h2 className="mt-1.5 font-display text-[17px] font-semibold tracking-[-0.01em] text-white">
                {car.name}
              </h2>
              <p className="mt-1 text-[12px] font-light text-white/75">
                {car.finish} · {car.allocation}
              </p>
            </button>
          ))}
        </motion.div>
      </div>

      {/* 3. ALTERNATING FULL-BLEED SHOWCASES FOR ALL 4 CARS (zero card borders) */}
      <div className="mt-4">
        {VEHICLES.map((car, idx) => {
          const isCarOnLeft = idx % 2 === 0
          return (
            <div
              key={car.id}
              className="relative w-full overflow-hidden py-16 lg:py-24"
            >
              {/* Full-bleed seamless car layer */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: SMOOTH_EASE }}
                className="pointer-events-none absolute inset-0 z-0 select-none"
                aria-hidden="true"
              >
                <img
                  src={car.heroImage}
                  alt=""
                  className={`h-full w-full object-cover ${
                    isCarOnLeft
                      ? 'object-[26%_74%] lg:object-[24%_74%]'
                      : 'object-[72%_74%] lg:object-[74%_74%]'
                  }`}
                  draggable="false"
                />
                {/* Directional slate fade keeping copy crisp & car borderless */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: isCarOnLeft
                      ? `linear-gradient(270deg, ${midSlate} 0%, ${midSlate}F2 36%, ${midSlate}AD 56%, ${midSlate}33 78%, transparent 94%)`
                      : `linear-gradient(90deg, ${midSlate} 0%, ${midSlate}F2 36%, ${midSlate}AD 56%, ${midSlate}33 78%, transparent 94%)`,
                  }}
                />
                {/* Top & bottom vertical feathers */}
                <div
                  className="absolute inset-x-0 top-0 h-28"
                  style={{
                    background: `linear-gradient(to bottom, ${midSlate} 0%, transparent 100%)`,
                  }}
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28"
                  style={{
                    background: `linear-gradient(to top, ${
                      idx === VEHICLES.length - 1 ? '#475158' : midSlate
                    } 0%, transparent 100%)`,
                  }}
                />
              </motion.div>

              <div
                className={`relative z-10 mx-auto flex w-full max-w-[1340px] px-6 sm:px-10 lg:px-12 ${
                  isCarOnLeft ? 'justify-end' : 'justify-start'
                }`}
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7, ease: SMOOTH_EASE }}
                  className="w-full max-w-[540px]"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-[10.5px] font-medium tracking-[0.16em] text-white/95 uppercase backdrop-blur-md">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: car.swatch }}
                        aria-hidden="true"
                      />
                      {car.year} · {car.finish}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-[clamp(1.85rem,3vw,2.7rem)] font-bold leading-[1.08] tracking-[-0.025em] text-white drop-shadow-[0_2px_14px_rgba(18,22,26,0.2)]">
                    {car.name}
                    <span
                      className="mt-1 block text-[clamp(1rem,1.5vw,1.25rem)] font-medium tracking-[0.02em]"
                      style={{ color: car.accent }}
                    >
                      {car.allocation}
                    </span>
                  </h2>

                  <p className="mt-4 text-[13.5px] leading-[1.7] font-light text-white/90">
                    {car.summary}
                  </p>

                  {/* 4 Key Specs directly on the background */}
                  <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-white/15 py-4 sm:grid-cols-4">
                    {car.specs.map((spec) => (
                      <div key={spec.id}>
                        <p className="text-[11px] font-light text-white/70">
                          {spec.label}
                        </p>
                        <p className="mt-0.5 font-display text-[17px] font-semibold tracking-[-0.02em] text-white">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onOpenVehicleDetail(idx)}
                      className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-white/45 bg-white/12 px-6 py-2.5 text-[12.5px] font-medium text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white hover:text-[#171C20]"
                    >
                      <span>Inspect {car.shortName}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        strokeWidth={1.8}
                      />
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>
          )
        })}
      </div>

      {/* 4. FOUR-STAT SUMMARY ROW & CLOSING CTA */}
      <div className="relative z-10 mx-auto w-full max-w-[1340px] px-6 pt-6 pb-20 sm:px-10 lg:px-12 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: SMOOTH_EASE }}
          className="grid grid-cols-2 divide-y divide-white/15 border-y border-white/15 py-6 sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          {COLLECTION_METRICS.map((stat) => (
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
              Ready to commission your Vajra?
            </h3>
            <p className="mt-1 text-[13.5px] font-light text-white/80">
              Speak with our atelier specialists for private build slots or
              classic consignment.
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
