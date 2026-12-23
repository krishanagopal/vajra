import { useEffect, useState, useCallback } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { HeroSection } from './components/HeroSection'
import { MobileLandingPage } from './components/MobileLandingPage'
import { VehicleDetailSection } from './components/VehicleDetailSection'
import { AboutSection } from './components/AboutSection'
import { CollectionsSection } from './components/CollectionsSection'
import { StorySection } from './components/StorySection'
import { OverlayPanels } from './components/OverlayPanels'
import { VEHICLES } from './data/vehicleData'

export default function App() {
  const [activeVehicleIndex, setActiveVehicleIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [activeNav, setActiveNav] = useState('explore')
  const [activePanel, setActivePanel] = useState(null)
  const [selectedSpec, setSelectedSpec] = useState(null)
  const [showDetailPage, setShowDetailPage] = useState(false)
  const [showAboutPage, setShowAboutPage] = useState(false)
  const [showCollectionsPage, setShowCollectionsPage] = useState(false)
  const [showStoryPage, setShowStoryPage] = useState(false)

  const activeVehicle = VEHICLES[activeVehicleIndex] || VEHICLES[0]

  const handleStepVehicle = useCallback((delta) => {
    setDirection(delta >= 0 ? 1 : -1)
    setSelectedSpec(null)
    setActiveVehicleIndex(
      (prev) => (prev + delta + VEHICLES.length) % VEHICLES.length
    )
  }, [])

  const handleClosePanel = useCallback(() => {
    setActivePanel(null)
    setActiveNav('explore')
  }, [])

  const handleSelectNav = useCallback((id) => {
    setSelectedSpec(null)
    if (id === 'explore') {
      setActiveNav('explore')
      setActivePanel(null)
      setShowAboutPage(false)
      setShowCollectionsPage(false)
      setShowStoryPage(false)
      return
    }
    if (id === 'about') {
      setActiveNav('about')
      setActivePanel(null)
      setShowDetailPage(false)
      setShowCollectionsPage(false)
      setShowStoryPage(false)
      setShowAboutPage(true)
      return
    }
    if (id === 'collections') {
      setActiveNav('collections')
      setActivePanel(null)
      setShowDetailPage(false)
      setShowAboutPage(false)
      setShowStoryPage(false)
      setShowCollectionsPage(true)
      return
    }
    if (id === 'story') {
      setActiveNav('story')
      setActivePanel(null)
      setShowDetailPage(false)
      setShowAboutPage(false)
      setShowCollectionsPage(false)
      setShowStoryPage(true)
      return
    }
    setActiveNav(id)
    setActivePanel(id)
  }, [])

  const handleOpenSell = useCallback(() => {
    setSelectedSpec(null)
    setActivePanel('sell')
  }, [])

  const handleOpenCollections = useCallback(() => {
    setSelectedSpec(null)
    setActivePanel(null)
    setShowAboutPage(false)
    setShowCollectionsPage(false)
    setShowStoryPage(false)
    setActiveNav('explore')
    setShowDetailPage(true)
  }, [])

  const handleSelectVehicleIndex = useCallback(
    (nextIndex) => {
      if (nextIndex === activeVehicleIndex) return
      setDirection(nextIndex > activeVehicleIndex ? 1 : -1)
      setSelectedSpec(null)
      setActiveVehicleIndex(nextIndex)
    },
    [activeVehicleIndex]
  )

  const handleOpenVehicleDetail = useCallback(
    (idx) => {
      if (idx !== activeVehicleIndex) {
        setDirection(idx > activeVehicleIndex ? 1 : -1)
        setActiveVehicleIndex(idx)
      }
      setSelectedSpec(null)
      setActivePanel(null)
      setShowCollectionsPage(false)
      setShowAboutPage(false)
      setShowStoryPage(false)
      setActiveNav('explore')
      setShowDetailPage(true)
    },
    [activeVehicleIndex]
  )

  const handleCloseDetailPage = useCallback(() => {
    setShowDetailPage(false)
  }, [])

  const handleCloseAboutPage = useCallback(() => {
    setShowAboutPage(false)
    setActiveNav('explore')
  }, [])

  const handleCloseCollectionsPage = useCallback(() => {
    setShowCollectionsPage(false)
    setActiveNav('explore')
  }, [])

  const handleCloseStoryPage = useCallback(() => {
    setShowStoryPage(false)
    setActiveNav('explore')
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (activePanel) {
          handleClosePanel()
        } else if (showDetailPage) {
          handleCloseDetailPage()
        } else if (showAboutPage) {
          handleCloseAboutPage()
        } else if (showCollectionsPage) {
          handleCloseCollectionsPage()
        } else if (showStoryPage) {
          handleCloseStoryPage()
        } else if (selectedSpec) {
          setSelectedSpec(null)
        }
        return
      }
      if (
        !activePanel &&
        !showDetailPage &&
        !showAboutPage &&
        !showCollectionsPage &&
        !showStoryPage &&
        event.key === 'ArrowRight'
      ) {
        handleStepVehicle(1)
      } else if (
        !activePanel &&
        !showDetailPage &&
        !showAboutPage &&
        !showCollectionsPage &&
        !showStoryPage &&
        event.key === 'ArrowLeft'
      ) {
        handleStepVehicle(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [
    activePanel,
    showDetailPage,
    showAboutPage,
    showCollectionsPage,
    showStoryPage,
    selectedSpec,
    handleClosePanel,
    handleCloseDetailPage,
    handleCloseAboutPage,
    handleCloseCollectionsPage,
    handleCloseStoryPage,
    handleStepVehicle,
  ])

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-dvh w-full overflow-x-hidden md:h-dvh md:overflow-hidden">
        {/* Desktop & Tablet Landing Page (unchanged) */}
        <div className="hidden md:block">
          <HeroSection
            activeIndex={activeVehicleIndex}
            direction={direction}
            onStepVehicle={handleStepVehicle}
            isPaused={Boolean(
              activePanel ||
                selectedSpec ||
                showDetailPage ||
                showAboutPage ||
                showCollectionsPage ||
                showStoryPage
            )}
            activeNav={activeNav}
            onSelectNav={handleSelectNav}
            onOpenSell={handleOpenSell}
            onOpenCollections={handleOpenCollections}
            selectedSpec={selectedSpec}
            onSelectSpec={setSelectedSpec}
          />
        </div>

        {/* Mobile-Only Midnight Blue Scrollable Landing Page */}
        <MobileLandingPage
          activeIndex={activeVehicleIndex}
          direction={direction}
          onStepVehicle={handleStepVehicle}
          onSelectVehicleIndex={handleSelectVehicleIndex}
          activeNav={activeNav}
          onSelectNav={handleSelectNav}
          onOpenSell={handleOpenSell}
          onOpenCollections={handleOpenCollections}
          onOpenVehicleDetail={handleOpenVehicleDetail}
        />

        <AnimatePresence>
          {showAboutPage && (
            <AboutSection
              key="about-page"
              activeVehicle={activeVehicle}
              activeNav={activeNav}
              onSelectNav={handleSelectNav}
              onOpenSell={handleOpenSell}
              onOpenCollections={handleOpenCollections}
              onClose={handleCloseAboutPage}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showCollectionsPage && (
            <CollectionsSection
              key="collections-page"
              activeVehicle={activeVehicle}
              activeNav={activeNav}
              onSelectNav={handleSelectNav}
              onOpenSell={handleOpenSell}
              onOpenVehicleDetail={handleOpenVehicleDetail}
              onClose={handleCloseCollectionsPage}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showStoryPage && (
            <StorySection
              key="story-page"
              activeVehicle={activeVehicle}
              activeNav={activeNav}
              onSelectNav={handleSelectNav}
              onOpenSell={handleOpenSell}
              onOpenCollections={handleOpenCollections}
              onClose={handleCloseStoryPage}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showDetailPage && (
            <VehicleDetailSection
              key={activeVehicle.id}
              activeVehicle={activeVehicle}
              onBack={handleCloseDetailPage}
              onOpenSell={handleOpenSell}
            />
          )}
        </AnimatePresence>

        <OverlayPanels
          activePanel={activePanel}
          activeVehicle={activeVehicle}
          onClose={handleClosePanel}
        />
      </main>
    </MotionConfig>
  )
}
