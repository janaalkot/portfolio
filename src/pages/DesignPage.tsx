import { motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight, Layers, PenTool } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ContactFooter } from '../components/ContactFooter'
import { EditorialImage } from '../components/EditorialImage'
import { DESIGN_CASE_STUDIES, PROFILE } from '../data/projects'
import { EDITORIAL_EASE, maskedLineVariants, SCROLL_VIEWPORT } from '../lib/motion'

const DESIGN_HEADLINE_LINES = [
  'Interfaces designed',
  'by someone who also',
  'writes the code.',
] as const

export function DesignPage() {
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = `${PROFILE.name} | UI/UX Design Case Studies`

    // Add noindex meta tag to unlisted /design route and clean it up on unmount
    let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]')
    const createdByDesignPage = !robotsMeta
    const previousContent = robotsMeta?.getAttribute('content') ?? null

    if (!robotsMeta) {
      robotsMeta = document.createElement('meta')
      robotsMeta.setAttribute('name', 'robots')
      document.head.appendChild(robotsMeta)
    }
    robotsMeta.setAttribute('content', 'noindex, nofollow')

    return () => {
      if (createdByDesignPage) {
        robotsMeta?.remove()
      } else if (robotsMeta && previousContent !== null) {
        robotsMeta.setAttribute('content', previousContent)
      }
    }
  }, [])

  const caseCount = String(DESIGN_CASE_STUDIES.length).padStart(2, '0')

  return (
    <div className="min-h-screen bg-[#110D1D] text-[#F7F4FA]">
      <a
        href="#design-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-[#e0b1cb] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#110D1D]"
      >
        Skip to content
      </a>
      {/* Dedicated Minimal Header for unlisted /design route */}
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
        className="fixed inset-x-0 top-4 z-50 mx-auto max-w-6xl px-4 sm:top-5 sm:px-6"
      >
        <nav
          aria-label="Design showcase navigation"
          className="flex items-center justify-between rounded-full border border-[#e0b1cb]/16 bg-[#231942]/92 px-4 py-2.5 shadow-[0_12px_36px_rgba(10,6,22,0.45)] backdrop-blur-md sm:px-6"
        >
          <Link
            id="design-back-to-engineering"
            data-cursor="OPEN"
            to="/"
            className="group inline-flex min-h-9 items-center gap-2 text-xs font-medium text-[#A99FBE] transition-colors duration-200 hover:text-[#F7F4FA] sm:text-[13px]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#e0b1cb] transition-transform duration-250 group-hover:-translate-x-0.5" />
            <span>Main Portfolio</span>
          </Link>

          <div className="hidden items-center gap-2 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e0b1cb]" />
            <span className="meta-mono text-[#F7F4FA]">{PROFILE.name} · UI/UX Work</span>
          </div>

          <a
            id="design-behance-header-link"
            data-cursor="OPEN"
            href={PROFILE.socials.behance}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#e0b1cb]/25 bg-[#110D1D] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#F7F4FA] uppercase transition-colors duration-250 hover:border-[#e0b1cb]/60 hover:bg-[#e0b1cb] hover:text-[#110D1D]"
          >
            <span>Behance</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-250 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </nav>
      </motion.header>

      <main id="design-main">
        {/* Intro Hero */}
        <section
          aria-label="UI/UX Design Introduction"
          className="mx-auto max-w-6xl px-4 pt-28 pb-14 sm:px-6 sm:pt-36 sm:pb-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#e0b1cb]/16 pb-4 sm:mb-14"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="meta-mono text-[#e0b1cb]">Unlisted Page / UI &amp; UX</span>
              <span className="h-3 w-px bg-[#e0b1cb]/20" aria-hidden="true" />
              <span className="meta-mono text-[#A99FBE]">Figma · NTI UI/UX Track · React</span>
            </div>
            <span className="meta-mono text-[#A99FBE]">Case Studies ({caseCount})</span>
          </motion.div>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h1 className="font-syne text-[2.25rem] leading-[1.06] font-extrabold tracking-[-0.035em] text-[#F7F4FA] sm:text-[3.4rem] lg:text-[3.9rem]">
                {DESIGN_HEADLINE_LINES.map((line, index) => (
                  <span key={line} className="block overflow-hidden pb-1.5">
                    <motion.span
                      custom={index}
                      variants={maskedLineVariants}
                      initial={prefersReducedMotion ? 'visible' : 'hidden'}
                      animate="visible"
                      className="block"
                    >
                      {index === 2 ? (
                        <>
                          writes the <span className="text-[#e0b1cb]">code.</span>
                        </>
                      ) : (
                        line
                      )}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.28, ease: EDITORIAL_EASE }}
              className="lg:col-span-4"
            >
              <p className="text-sm leading-[1.75] text-[#A99FBE] sm:text-[15px]">
                Selected UI/UX work by{' '}
                <strong className="font-medium text-[#F7F4FA]">{PROFILE.name}</strong>. Because I
                build the React frontends and .NET/Python APIs behind them, I design around real
                data states, keyboard flows, and clean handoff.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Visual Case-Study Gallery */}
        <section
          aria-label="UI/UX Case Studies"
          className="mx-auto max-w-6xl space-y-16 px-4 pb-12 sm:space-y-24 sm:px-6"
        >
          {DESIGN_CASE_STUDIES.map((study) => (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
              className="rounded-2xl border border-[#e0b1cb]/16 bg-[#231942] p-6 sm:p-10"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#e0b1cb]/16 pb-5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs font-medium tracking-[0.16em] text-[#e0b1cb]">
                    CASE {study.index}
                  </span>
                  <span className="h-3 w-px bg-[#e0b1cb]/20" aria-hidden="true" />
                  <span className="meta-mono text-[#A99FBE]">{study.platform}</span>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="meta-mono text-[#F7F4FA]">{study.role}</span>
                  <span className="rounded-full border border-[#e0b1cb]/20 bg-[#110D1D] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#e0b1cb]">
                    {study.year}
                  </span>
                </div>
              </div>

              {/* 16:10 Visual Preview */}
              <div className="group relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-[#e0b1cb]/16 bg-[#110D1D] p-2.5 sm:p-4">
                <EditorialImage
                  src={study.previewImage}
                  alt={study.previewAlt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full rounded-lg object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.015]"
                />
              </div>

              {/* Title, Overview & External Links */}
              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h2 className="text-2xl leading-tight font-bold tracking-[-0.025em] text-[#F7F4FA] sm:text-3xl">
                    {study.title}
                  </h2>
                  <p className="mt-2.5 text-sm font-medium text-[#e0b1cb]">{study.subtitle}</p>

                  <ul aria-label="Design deliverables" className="mt-5 flex flex-wrap gap-1.5">
                    {study.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-[#e0b1cb]/16 bg-[#110D1D] px-2.5 py-1 font-mono text-[11px] text-[#F7F4FA]/90"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      id={`case-behance-${study.id}`}
                      data-cursor="OPEN"
                      href={study.behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn inline-flex min-h-10 items-center gap-2 rounded-full bg-[#e0b1cb] px-4 py-2 text-xs font-semibold text-[#110D1D] transition-colors duration-200 hover:bg-[#edd2e2]"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>View on Behance</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-250 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </a>

                    {study.figmaUrl && (
                      <a
                        id={`case-figma-${study.id}`}
                        data-cursor="OPEN"
                        href={study.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#e0b1cb]/24 bg-[#110D1D] px-4 py-2 text-xs font-medium text-[#F7F4FA] transition-colors duration-200 hover:border-[#e0b1cb]/55"
                      >
                        <PenTool className="h-3.5 w-3.5 text-[#e0b1cb]" />
                        <span>Figma File</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#e0b1cb] transition-transform duration-250 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-sm leading-[1.78] text-[#A99FBE] sm:text-[15px]">
                    {study.summary}
                  </p>

                  <div className="mt-7 grid grid-cols-1 gap-5 border-t border-[#e0b1cb]/16 pt-6 sm:grid-cols-3">
                    {study.processHighlights.map((step) => (
                      <div key={step.phase}>
                        <div className="meta-mono text-[#e0b1cb]">{step.phase}</div>
                        <h3 className="mt-1.5 text-sm font-semibold text-[#F7F4FA]">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-[13px] leading-relaxed text-[#A99FBE]">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </section>
      </main>

      <ContactFooter includeBehance />
    </div>
  )
}
