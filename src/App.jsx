import { useEffect, useMemo, useState } from 'react'
import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import {
  aboutInfo,
  certifications,
  education,
  heroDetails,
  navLinks,
  projectFilters,
  projects,
  skills,
  socials
} from './data'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ThemeToggle from './components/ThemeToggle'
import ScrollProgress from './components/ScrollProgress'
import AnimatedCursor from './components/AnimatedCursor'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [theme, setTheme] = useState('dark')
  const [loading, setLoading] = useState(true)
  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme')
    if (savedTheme) setTheme(savedTheme)
    setLoading(false)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => project.category === activeFilter)
  }, [activeFilter])

  return (
    <div className="relative overflow-hidden text-slate-100">
      <AnimatedCursor />
      <div className="particle-grid" aria-hidden="true" />
      <ScrollProgress />
      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>
      {!loading && (
        <div className="relative z-10">
          <Navbar navLinks={navLinks} />
          <main className="relative overflow-hidden px-4 pt-6 sm:px-6 lg:px-10">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.22),transparent_40%)] blur-3xl" />
            <div className="pointer-events-none absolute right-0 top-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.22),transparent_38%)] blur-3xl" />
            <div className="mx-auto max-w-7xl">
              <div className="flex items-center justify-between gap-4 py-6">
                <div className="space-y-1">
                  <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/80">Premium developer portfolio</p>
                  <h1 className="text-3xl font-semibold sm:text-4xl">Sunkavalli Jaswanth Chowdary</h1>
                </div>
                <ThemeToggle theme={theme} setTheme={setTheme} />
              </div>
              <Hero heroDetails={heroDetails} socials={socials} />
              <About aboutInfo={aboutInfo} />
              <Skills skills={skills} />
              <Projects
                projectFilters={projectFilters}
                activeFilter={activeFilter}
                setActiveFilter={setActiveFilter}
                filteredProjects={filteredProjects}
              />
              <Certifications certifications={certifications} />
              <Education education={education} />
              <Contact socials={socials} resumeLink={heroDetails.resumeLink} />
            </div>
          </main>
          <Footer socials={socials} />
        </div>
      )}
    </div>
  )
}

export default App
