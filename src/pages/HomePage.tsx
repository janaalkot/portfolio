import { useCallback, useEffect, useState } from 'react'
import { AboutExperienceSection } from '../components/AboutExperienceSection'
import { CapabilitiesSection } from '../components/CapabilitiesSection'
import { ContactFooter } from '../components/ContactFooter'
import { HeroSection } from '../components/HeroSection'
import { KnowledgeBaseModal } from '../components/KnowledgeBaseModal'
import { MarqueeTicker } from '../components/MarqueeTicker'
import { MultiTrackTimeline } from '../components/MultiTrackTimeline'
import { ResumeSelectorModal } from '../components/ResumeSelectorModal'
import { RightNowBento } from '../components/RightNowBento'
import { SelectedWorkSection } from '../components/SelectedWorkSection'
import { StudioSidebar } from '../components/StudioSidebar'
import {
  PROJECTS,
  PROFILE,
  TRACK_LENSES,
  TRACK_ORDER,
  type EngineeringProject,
  type TrackLensId,
} from '../data/projects'
import { playStudioClick, toggleStudioSound } from '../lib/audio'

export function HomePage() {
  const [activeTrack, setActiveTrack] = useState<TrackLensId>('all')
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(
    PROJECTS[0]?.id ?? null,
  )
  const [soundOn, setSoundOn] = useState<boolean>(false)
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [kbOpen, setKbOpen] = useState<boolean>(false)
  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false)

  useEffect(() => {
    const lens = TRACK_LENSES[activeTrack]
    document.title =
      activeTrack === 'all'
        ? `${PROFILE.name} — Software, AI & Motion`
        : `${PROFILE.name} — ${lens.shortLabel}`
  }, [activeTrack])

  // Sync theme attribute & active track pastel accent CSS custom property
  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    const cssVar = TRACK_LENSES[activeTrack].accentCssVar
    root.style.setProperty('--accent-active', `var(${cssVar})`)
  }, [activeTrack, theme])

  const handleSelectTrack = useCallback(
    (nextTrack: TrackLensId) => {
      playStudioClick(nextTrack === 'all' ? 490 : nextTrack === 'AI' ? 560 : nextTrack === 'Software' ? 620 : 450)
      setActiveTrack(nextTrack)
      const matching =
        nextTrack === 'all'
          ? PROJECTS
          : PROJECTS.filter((p) => p.tracks.includes(nextTrack))
      if (!matching.some((p) => p.id === expandedProjectId)) {
        setExpandedProjectId(matching[0]?.id ?? null)
      }
    },
    [expandedProjectId],
  )

  const handleSelectClip = useCallback((project: EngineeringProject) => {
    playStudioClick(610)
    setExpandedProjectId(project.id)
    window.setTimeout(() => {
      const target =
        document.getElementById(`project-card-${project.id}`) ??
        document.getElementById('work')
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 60)
  }, [])

  const handleJumpToProjectFromKB = useCallback((projectId: string, track: TrackLensId) => {
    playStudioClick(630)
    setActiveTrack(track)
    setExpandedProjectId(projectId)
    window.setTimeout(() => {
      const target =
        document.getElementById(`project-card-${projectId}`) ??
        document.getElementById('work')
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }, 90)
  }, [])

  const handleToggleProject = useCallback((id: string) => {
    playStudioClick(520)
    setExpandedProjectId((curr) => (curr === id ? null : id))
  }, [])

  const handleToggleSound = useCallback(() => {
    const next = toggleStudioSound()
    setSoundOn(next)
  }, [])

  const handleToggleTheme = useCallback(() => {
    playStudioClick(440)
    setTheme((curr) => (curr === 'dark' ? 'light' : 'dark'))
  }, [])

  // Studio keyboard shortcuts (← → tracks, ⌘K / Ctrl+K Knowledge Base, M audio, T theme, Esc close)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const isInput =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        playStudioClick(580)
        setKbOpen((prev) => !prev)
        return
      }

      if (e.key === 'Escape') {
        setKbOpen(false)
        setResumeModalOpen(false)
        return
      }

      if (isInput) return

      if (e.key === 'ArrowRight') {
        const idx = TRACK_ORDER.indexOf(activeTrack)
        handleSelectTrack(TRACK_ORDER[(idx + 1) % TRACK_ORDER.length])
      } else if (e.key === 'ArrowLeft') {
        const idx = TRACK_ORDER.indexOf(activeTrack)
        handleSelectTrack(TRACK_ORDER[(idx - 1 + TRACK_ORDER.length) % TRACK_ORDER.length])
      } else if (e.key.toLowerCase() === 'm') {
        handleToggleSound()
      } else if (e.key.toLowerCase() === 't') {
        handleToggleTheme()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [activeTrack, handleSelectTrack, handleToggleSound, handleToggleTheme])

  return (
    <div
      className="min-h-screen transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
    >
      {/* Architectural Two-Pane Swiss Grid (Left Studio Rail + Right Editorial Stream) */}
      <div className="mx-auto max-w-[1480px] lg:grid lg:grid-cols-[312px_minmax(0,1fr)]">
        <StudioSidebar
          activeTrack={activeTrack}
          soundOn={soundOn}
          theme={theme}
          onToggleSound={handleToggleSound}
          onToggleTheme={handleToggleTheme}
          onOpenKB={() => {
            playStudioClick(580)
            setKbOpen(true)
          }}
          onOpenResumeModal={() => {
            playStudioClick(540)
            setResumeModalOpen(true)
          }}
        />

        <div className="min-w-0">
          <main>
            <HeroSection
              activeTrack={activeTrack}
              onOpenKB={() => {
                playStudioClick(580)
                setKbOpen(true)
              }}
            />
            <MultiTrackTimeline
              activeTrack={activeTrack}
              selectedProjectId={expandedProjectId}
              onSelectTrack={handleSelectTrack}
              onSelectClip={handleSelectClip}
            />
            <MarqueeTicker />
            <SelectedWorkSection
              activeTrack={activeTrack}
              expandedId={expandedProjectId}
              onSelectTrack={handleSelectTrack}
              onToggleProject={handleToggleProject}
            />
            <RightNowBento soundOn={soundOn} onToggleSound={handleToggleSound} />
            <CapabilitiesSection activeTrack={activeTrack} />
            <AboutExperienceSection />
          </main>

          <ContactFooter includeBehance />
        </div>
      </div>

      {/* Interactive Knowledge Base Query Modal (⌘K) */}
      <KnowledgeBaseModal
        open={kbOpen}
        onClose={() => setKbOpen(false)}
        onJumpToProject={handleJumpToProjectFromKB}
      />

      {/* Tailored 4-Track CV Selector Modal */}
      <ResumeSelectorModal
        open={resumeModalOpen}
        activeTrack={activeTrack}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  )
}
