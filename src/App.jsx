import { useEffect, useState, useCallback } from 'react'
import { MotionConfig } from 'framer-motion'
import { HeroSection } from './components/HeroSection'
import { OverlayPanels } from './components/OverlayPanels'
import { VEHICLES } from './data/vehicleData'

export default function App() {
  const [activeVehicleIndex, setActiveVehicleIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [activeNav, setActiveNav] = useState('explore')
  const [activePanel, setActivePanel] = useState(null)
  const [selectedSpec, setSelectedSpec] = useState(null)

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
    setActiveNav('collections')
    setActivePanel('collections')
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (activePanel) {
          handleClosePanel()
        } else if (selectedSpec) {
          setSelectedSpec(null)
        }
        return
      }
      if (!activePanel && event.key === 'ArrowRight') {
        handleStepVehicle(1)
      } else if (!activePanel && event.key === 'ArrowLeft') {
        handleStepVehicle(-1)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activePanel, selectedSpec, handleClosePanel, handleStepVehicle])

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative h-dvh w-full overflow-hidden">
        <HeroSection
          activeIndex={activeVehicleIndex}
          direction={direction}
          onStepVehicle={handleStepVehicle}
          isPaused={Boolean(activePanel || selectedSpec)}
          activeNav={activeNav}
          onSelectNav={handleSelectNav}
          onOpenSell={handleOpenSell}
          onOpenCollections={handleOpenCollections}
          selectedSpec={selectedSpec}
          onSelectSpec={setSelectedSpec}
        />

        <OverlayPanels
          activePanel={activePanel}
          activeVehicle={activeVehicle}
          onClose={handleClosePanel}
        />
      </main>
    </MotionConfig>
  )
}
