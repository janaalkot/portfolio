import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { PROFILE } from '../data/projects'
import { EDITORIAL_EASE } from '../lib/motion'

const NAV_ITEMS = [
  { label: 'Work', href: '#work', sectionId: 'work' },
  { label: 'About', href: '#about', sectionId: 'about' },
  { label: 'Contact', href: '#contact', sectionId: 'contact' },
] as const

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>('')
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24)
      if (window.scrollY < 180) {
        setActiveSection('')
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.sectionId)).filter(
      Boolean,
    ) as HTMLElement[]

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      className="fixed inset-x-0 top-4 z-50 mx-auto max-w-6xl px-4 sm:top-5 sm:px-6"
    >
      <nav
        aria-label="Primary navigation"
        className={`flex items-center justify-between rounded-full px-4 py-2.5 transition-colors duration-300 sm:px-6 ${
          isScrolled
            ? 'bg-[#231942]/95 shadow-[0_14px_40px_rgba(7,5,14,0.62)] backdrop-blur-md'
            : 'bg-[#231942]/82 backdrop-blur-sm'
        } border border-[#e0b1cb]/[0.16]`}
      >
        {/* Brand Monogram & Name */}
        <a
          id="nav-brand-link"
          href="#top"
          onClick={() => setActiveSection('')}
          className="group inline-flex items-center gap-3 text-sm font-medium tracking-tight text-[#F7F4FA]"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#e0b1cb]/28 bg-[#110D1D] font-mono text-[11px] font-medium tracking-wider text-[#e0b1cb] transition-colors duration-300 group-hover:border-[#e0b1cb]/65">
            {PROFILE.monogram}
          </span>
          <span className="font-medium tracking-[-0.02em] text-[#F7F4FA]">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop Links — intentionally excludes /design so main route stays focused on Software & AI */}
        <ul className="hidden items-center gap-1 sm:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.sectionId
            return (
              <li key={item.sectionId}>
                <a
                  id={`nav-link-${item.sectionId}`}
                  href={item.href}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-[#F7F4FA]' : 'text-[#A99FBE] hover:text-[#F7F4FA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavDot"
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="h-1.5 w-1.5 rounded-full bg-[#e0b1cb]"
                    />
                  )}
                  <span>{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right Resume CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            id="nav-resume-btn"
            data-cursor="OPEN"
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[#e0b1cb]/26 bg-[#110D1D]/80 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#F7F4FA] uppercase transition-colors duration-250 hover:border-[#e0b1cb]/65 hover:bg-[#e0b1cb] hover:text-[#110D1D]"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <button
            id="nav-mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e0b1cb]/22 bg-[#110D1D]/75 text-[#F7F4FA] sm:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="mt-2 rounded-2xl border border-[#e0b1cb]/20 bg-[#231942] p-3 shadow-2xl sm:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#e0b1cb]/14">
              {NAV_ITEMS.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between px-3 py-3 text-sm font-medium text-[#F7F4FA]"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#A99FBE] uppercase">
                      0{NAV_ITEMS.indexOf(item) + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
