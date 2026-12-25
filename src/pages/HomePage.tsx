import { useEffect } from 'react'
import { AboutExperienceSection } from '../components/AboutExperienceSection'
import { CapabilitiesSection } from '../components/CapabilitiesSection'
import { ContactFooter } from '../components/ContactFooter'
import { HeroSection } from '../components/HeroSection'
import { MarqueeTicker } from '../components/MarqueeTicker'
import { Navbar } from '../components/Navbar'
import { SelectedWorkSection } from '../components/SelectedWorkSection'
import { PROFILE } from '../data/projects'

export function HomePage() {
  useEffect(() => {
    document.title = `${PROFILE.name} — ${PROFILE.title}`
  }, [])

  return (
    <div className="min-h-screen bg-[#110D1D] text-[#F7F4FA]">
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeTicker />
        <SelectedWorkSection />
        <CapabilitiesSection />
        <AboutExperienceSection />
      </main>
      <ContactFooter />
    </div>
  )
}
