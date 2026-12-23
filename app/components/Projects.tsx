'use client'

import React, { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { FaArrowRight, FaChevronLeft, FaChevronRight, FaLayerGroup, FaBriefcase, FaFlask, FaProjectDiagram } from 'react-icons/fa'
import { useLanguage } from '../context/LanguageContext'
import { translations } from '../translations'
import CRMThumbnail from './CRMThumbnail'
import KnowLedgerThumbnail from './KnowLedgerThumbnail'
import HubChessThumbnail from './HubChessThumbnail'

type Category = 'all' | 'consulting' | 'pm' | 'research'

interface Project {
  title:             string
  titleFr?:          string
  description:       string
  descriptionFr?:    string
  image:             string
  link:              string
  tech:              string[]
  tags?:             string[]
  category:          Category
  logoStyle?:        string
  customThumbnail?:  React.ReactNode
}

const projects: Project[] = [
  {
    title:       'Hub Chess',
    description: 'A free AI chess coach I scoped and directed Claude coding agents to build. Its agent investigates my mistakes, and code rejects any move or number it cannot back up. Includes a replay of a real run.',
    descriptionFr: "Un coach d'échecs IA gratuit, que j'ai cadré et fait construire par des agents Claude. Son agent enquête sur mes erreurs, et le code refuse tout coup ou nombre non vérifié. Une vraie enquête est à rejouer.",
    image:       '',
    link:        '/projects/hub-chess',
    tech:        ['LLM agent', 'Evals', 'Stockfish', 'Cloudflare Workers'],
    category:    'pm',
    customThumbnail: <HubChessThumbnail />,
  },
  {
    title:       'Amazon EU ATS KPI Library',
    description: 'A project focused on enhancing internal reporting tools and consolidating metrics visibility for Amazon Transportation Services. Utilized Excel macros and SQL queries.',
    descriptionFr: 'Projet focalisé sur l\'amélioration des outils de reporting internes et la consolidation de la visibilité des indicateurs pour Amazon Transportation Services. Utilisation de macros Excel et de requêtes SQL.',
    image:       '/assets/projects/amazon-kpi.jpg',
    link:        '/projects/amazon-kpi',
    tech:        ['Excel Macros', 'SQL', 'PerfectMile'],
    category:    'pm',
    logoStyle:   'object-contain bg-white p-4',
  },
  {
    title:       'Tenoris Analytics',
    description: 'Led the development of an MVP platform to democratize alternative financial data for individual investors across Europe. Built a web scraping infrastructure to collect financial data, with a Kubernetes-based architecture and GraphQL API for efficient data access and analysis.',
    descriptionFr: "Pilotage du développement d'une plateforme MVP pour démocratiser la data financière alternative à destination des investisseurs particuliers en Europe. Mise en place d'une infrastructure de web scraping avec architecture Kubernetes et API GraphQL.",
    image:       '/assets/projects/TA_Logo.png',
    link:        '/projects/tenoris-analytics',
    tech:        ['Web Scraping', 'Kubernetes', 'GraphQL', 'Data Architecture'],
    category:    'pm',
    logoStyle:   'object-contain bg-white p-4 scale-150',
  },
  {
    title:       'Innovation Report',
    description: 'Conducted research analyzing how patents contribute to market valuation of innovative companies. Leveraged comprehensive datasets to examine the relationship between patent activity and market capitalization across R&D-intensive sectors.',
    descriptionFr: "Recherche sur la contribution des brevets à la valorisation boursière des entreprises innovantes. Exploitation de jeux de données complets pour analyser le lien entre activité brevets et capitalisation sur des secteurs intensifs en R&D.",
    image:       '/assets/projects/innovation-report.jpg',
    link:        '/projects/innovation-report',
    tech:        ['Python', 'Pandas', 'Data Analysis', 'Scikit-Learn', 'Visualization'],
    category:    'research',
    logoStyle:   'object-contain bg-white p-4',
  },
  {
    title:       'ESCP Innovation Network Transformation',
    titleFr:     'Transformation du réseau innovation ESCP',
    description: 'Anonymized consulting case developed in the ESCP context: diagnosed structural blockers in an innovation network and built a capacity-aware, prioritized transformation roadmap.',
    descriptionFr: "Cas de conseil anonymisé dans le contexte ESCP : diagnostic des freins structurels d'un réseau innovation et conception d'une feuille de route priorisée et adaptée à la capacité de déploiement.",
    image:       '/assets/projects/escp-logo-clean.png',
    link:        '/projects/escp-innovation-network',
    tech:        ['Problem Structuring', 'Facilitation', 'Prioritization', 'Roadmapping'],
    category:    'consulting',
    logoStyle:   'object-contain bg-white p-4',
  },
  {
    title:       'Flowmap',
    description: 'Developing an innovative SaaS platform that fully automates project progress tracking through AI-powered code analysis. The system integrates with GitHub repositories to provide real-time insights into feature development progress without requiring manual updates from development teams.',
    descriptionFr: "Développement d'une plateforme SaaS innovante qui automatise le suivi d'avancement projet via une analyse de code alimentée par l'IA. Le système s'intègre à GitHub pour fournir des insights temps réel sans mise à jour manuelle des équipes.",
    image:       '/assets/projects/TA_Logo.png',
    link:        '/projects/flowmap',
    tech:        ['AI/ML', 'GitHub Integration', 'SaaS Architecture', 'Automated Reporting'],
    category:    'pm',
    logoStyle:   'object-contain bg-white p-4 scale-150',
  },
  {
    title:            'Consulting Reports Monitor',
    description:      'Fully automated pipeline that discovers new McKinsey and BCG publications, generates structured AI summaries in French via Gemini or Groq, and delivers one HTML email per report. Runs bi-weekly on GitHub Actions at zero cost.',
    descriptionFr:    'Pipeline 100% automatisé qui détecte les nouvelles publications McKinsey et BCG, génère des synthèses IA structurées en français (Gemini ou Groq) et envoie un email HTML par rapport. Exécution bi-hebdomadaire via GitHub Actions à coût nul.',
    image:            '/assets/projects/consulting-reports-monitor.svg',
    link:             '/projects/consulting-reports-monitor',
    tech:             ['TypeScript', 'GitHub Actions', 'Gemini AI', 'Groq', 'Prisma', 'Nodemailer'],
    category:         'consulting',
    customThumbnail:  <CRMThumbnail />,
  },
  {
    title:       'KnowLedger',
    description: 'Personal knowledge system for strategy, projects, and decision-ready insights. Combines structured storage, workflow automation, and AI-assisted enrichment to turn scattered inputs into reusable outputs.',
    descriptionFr: "Système personnel de knowledge management pour transformer l'information en insights actionnables. Combine stockage structuré, automatisation de workflows et enrichissement assisté par IA pour convertir des contenus dispersés en sorties réutilisables.",
    image:       '/assets/projects/screenshots/knowledger-dashboard.svg',
    link:        '/projects/knowledger',
    tech:        ['Daily Journaling', 'Knowledge Graph', 'Archiving', 'Idea Linking'],
    tags:        ['Daily Journaling', 'Knowledge Graph', 'Archiving', 'Idea Linking'],
    category:    'consulting',
    customThumbnail: <KnowLedgerThumbnail />,
  },
  {
    title:       'TalentGrid',
    description: 'An exploratory project addressing the disconnect between education and employment. Led as project manager to develop a three-sided platform connecting universities, students, and employers through rich ePortfolios and AI-powered engagement, replacing traditional CV-based hiring.',
    descriptionFr: "Projet exploratoire sur le décalage entre formation et emploi. Pilotage en tant que chef de projet d'une plateforme tripartite reliant universités, étudiants et recruteurs via des ePortfolios enrichis et des interactions alimentées par l'IA.",
    image:       '/assets/projects/Logo_black.png',
    link:        '/projects/talentgrid',
    tech:        ['No-Code Platform', 'AI Chatbot', 'ePortfolio System', 'Three-Sided Marketplace'],
    category:    'pm',
    logoStyle:   'object-contain bg-white p-4',
  },
]

const filterKeys: Category[] = ['all', 'consulting', 'pm', 'research']

const categoryMeta: Record<Category, { color: string; bg: string; border: string }> = {
  all:        { color: 'var(--accent)',     bg: 'rgba(59,130,246,0.08)',  border: 'rgba(59,130,246,0.18)'  },
  consulting: { color: 'var(--accent)',     bg: 'rgba(59,130,246,0.08)',  border: 'rgba(59,130,246,0.18)'  },
  pm:         { color: 'var(--accent)',     bg: 'rgba(59,130,246,0.08)',  border: 'rgba(59,130,246,0.18)'  },
  research:   { color: 'var(--secondary)', bg: 'rgba(99,102,241,0.08)', border: 'rgba(99,102,241,0.18)'  },
}

export default function Projects() {
  const [active, setActive] = useState<Category>('all')
  const [activeTags, setActiveTags] = useState<string[]>([])
  const tagsCarouselRef = useRef<HTMLDivElement>(null)
  const { lang } = useLanguage()
  const t        = translations[lang].projects
  const filterIcons: Record<Category, React.ElementType> = {
    all: FaLayerGroup,
    consulting: FaBriefcase,
    pm: FaProjectDiagram,
    research: FaFlask,
  }
  const filters  = filterKeys.map((key, i) => ({ key, label: t.filters[i], Icon: filterIcons[key] }))

  const allTags = useMemo(() => {
    const set = new Set<string>()
    for (const p of projects) {
      const tags = (p.tags?.length ? p.tags : p.tech) ?? []
      for (const tag of tags) set.add(tag)
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b))
  }, [])
  const loopedTags = useMemo(() => [...allTags, ...allTags, ...allTags], [allTags])

  useEffect(() => {
    const node = tagsCarouselRef.current
    if (!node || allTags.length === 0) return
    const segmentWidth = node.scrollWidth / 3
    node.scrollLeft = segmentWidth
  }, [allTags.length])

  const handleCarouselScroll = () => {
    const node = tagsCarouselRef.current
    if (!node) return
    const segmentWidth = node.scrollWidth / 3
    if (segmentWidth <= 0) return
    if (node.scrollLeft < segmentWidth * 0.5) {
      node.scrollLeft += segmentWidth
    } else if (node.scrollLeft > segmentWidth * 1.5) {
      node.scrollLeft -= segmentWidth
    }
  }

  const visible = projects.filter(p => {
    if (active !== 'all' && p.category !== active) return false
    if (activeTags.length === 0) return true
    const tags = (p.tags?.length ? p.tags : p.tech) ?? []
    return activeTags.some(tg => tags.includes(tg))
  })

  return (
    <section id="projects" className="py-16 sm:py-24" style={{ background: 'var(--bg-alt)' }}>
      <div className="container mx-auto px-4 sm:px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <span className="section-label">{t.label}</span>
          <h2 className="section-heading mb-8">{t.heading}</h2>

          {/* Underline tab filter — centered */}
          <div className="mobile-tabs-row flex items-end justify-center border-b" style={{ borderColor: 'var(--border)' }}>
            {filters.map(f => (
              <button
                key={f.key}
                onClick={() => setActive(f.key)}
                className="relative px-3 sm:px-6 py-2.5 text-xs sm:text-sm font-medium transition-colors duration-200 focus:outline-none whitespace-nowrap inline-flex items-center gap-2"
                style={{
                  color: active === f.key ? 'var(--accent)' : 'var(--text-muted)',
                }}
              >
                <f.Icon className="text-[11px]" />
                <span>{f.label}</span>
                {active === f.key && (
                  <motion.div
                    layoutId="project-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 rounded-t-sm"
                    style={{ background: 'var(--accent)' }}
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tag filter chips */}
          <div className="mt-5 flex flex-col items-center gap-3">
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
              <span>{t.tagFilterLabel}</span>
              {activeTags.length > 0 && (
                <button
                  onClick={() => setActiveTags([])}
                  className="px-2 py-1 rounded-md border transition-colors duration-200"
                  style={{
                    background: 'var(--surface-2)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-muted)',
                  }}
                >
                  {t.clearTags}
                </button>
              )}
            </div>

            <div className="relative w-full max-w-4xl">
              <div className="pointer-events-none absolute left-0 top-0 h-full w-10 z-10" style={{ background: 'linear-gradient(90deg, var(--bg-alt), rgba(0,0,0,0))' }} />
              <div className="pointer-events-none absolute right-0 top-0 h-full w-10 z-10" style={{ background: 'linear-gradient(270deg, var(--bg-alt), rgba(0,0,0,0))' }} />

              <button
                onClick={() => tagsCarouselRef.current?.scrollBy({ left: -220, behavior: 'smooth' })}
                className="hidden sm:flex absolute left-1 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full border items-center justify-center transition-all duration-200 opacity-70 hover:opacity-100"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                aria-label="Previous tags"
              >
                <FaChevronLeft className="text-[9px]" />
              </button>
              <button
                onClick={() => tagsCarouselRef.current?.scrollBy({ left: 220, behavior: 'smooth' })}
                className="hidden sm:flex absolute right-1 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full border items-center justify-center transition-all duration-200 opacity-70 hover:opacity-100"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                aria-label="Next tags"
              >
                <FaChevronRight className="text-[9px]" />
              </button>

              <div
                ref={tagsCarouselRef}
                onScroll={handleCarouselScroll}
                className="no-scrollbar flex gap-2 overflow-x-auto px-3 sm:px-10 py-1 snap-x snap-mandatory"
                style={{ scrollbarWidth: 'none' }}
              >
                {loopedTags.map((tag, i) => {
                  const selected = activeTags.includes(tag)
                  return (
                    <button
                      key={`${tag}-${i}`}
                      onClick={() => {
                        setActiveTags(prev => (prev.includes(tag) ? prev.filter(tg => tg !== tag) : [...prev, tag]))
                      }}
                      className={`shrink-0 snap-start px-2.5 py-1 rounded-xl border text-[11px] font-medium transition-all duration-200 focus:outline-none ${selected ? 'chip-selected' : ''}`}
                      style={{
                        background: selected ? 'rgba(29,78,216,0.10)' : 'var(--surface-2)',
                        borderColor: selected ? 'rgba(29,78,216,0.22)' : 'var(--border)',
                        color: selected ? 'var(--accent)' : 'var(--text-muted)',
                        fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                      }}
                    >
                      {tag}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Project grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => {
              const meta = categoryMeta[project.category]
              const displayTitle = lang === 'fr' ? (project.titleFr ?? project.title) : project.title
              const displayDescription = lang === 'fr' ? (project.descriptionFr ?? project.description) : project.description
              return (
                <motion.div
                  key={project.link}
                  layout
                  initial={{ opacity: 0, scale: 0.97, y: 10 }}
                  animate={{ opacity: 1, scale: 1,    y: 0  }}
                  exit={{    opacity: 0, scale: 0.97, y: 10  }}
                  transition={{ duration: 0.28 }}
                >
                  <Link href={project.link} className="block group h-full">
                    <div
                      className="h-full flex flex-col rounded-2xl overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                      style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = meta.color
                        ;(e.currentTarget as HTMLDivElement).style.boxShadow =
                          `0 16px 40px rgba(0,0,0,0.1)`
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)'
                        ;(e.currentTarget as HTMLDivElement).style.boxShadow = ''
                      }}
                    >
                      {/* Gradient top accent */}
                      <div
                        className="h-[3px] shrink-0"
                        style={{
                          background: project.category === 'research'
                            ? 'linear-gradient(90deg, var(--secondary), var(--secondary-light))'
                            : 'linear-gradient(90deg, var(--accent), var(--accent-light))',
                        }}
                      />

                      {/* Image with overlay */}
                      <div
                        className="relative h-40 sm:h-44 overflow-hidden shrink-0"
                        style={{ background: project.customThumbnail ? 'transparent' : 'white' }}
                      >
                        {project.customThumbnail ? (
                          <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105">
                            {project.customThumbnail}
                          </div>
                        ) : (
                          <Image
                            src={project.image}
                            alt={displayTitle}
                            fill
                            className={`transition-transform duration-500 group-hover:scale-105 ${project.logoStyle ?? 'object-cover'}`}
                          />
                        )}
                        <div
                          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{
                            background: project.category === 'research'
                              ? 'rgba(99,102,241,0.12)'
                              : 'rgba(29,78,216,0.12)',
                          }}
                        />
                      </div>

                      {/* Category badge */}
                      <div className="px-5 pt-4">
                        <span
                          className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full border"
                          style={{
                            background:  meta.bg,
                            color:       meta.color,
                            borderColor: meta.border,
                          }}
                        >
                          {filters.find(f => f.key === project.category)?.label}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-5 flex flex-col flex-1">
                        <h3
                          className="mobile-content-fix text-sm sm:text-base font-semibold mb-2 leading-snug"
                          style={{ color: 'var(--text)' }}
                        >
                          {displayTitle}
                        </h3>
                        <p
                          className="mobile-content-fix text-xs sm:text-sm leading-relaxed mb-4 flex-1"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {displayDescription}
                        </p>

                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {project.tech.map((tech, ti) => (
                            <span
                              key={ti}
                              className="px-2 py-0.5 text-[11px] rounded-md border font-medium"
                              style={{
                                background:  'var(--surface-2)',
                                borderColor: 'var(--border)',
                                color:       'var(--text-muted)',
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div
                          className="flex items-center gap-1.5 text-xs font-semibold mt-auto"
                          style={{ color: meta.color }}
                        >
                          {t.viewProject}
                          <FaArrowRight className="text-[10px] group-hover:translate-x-1 transition-transform duration-200" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
