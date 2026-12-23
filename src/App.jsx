import { useCallback, useEffect, useState } from 'react'
import ThemeProvider from './context/ThemeContext'
import Header from './components/Header'
import Hero from './components/Hero'
import Featured from './components/Featured'
import WorkIndex from './components/WorkIndex'
import Experience from './components/Experience'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import ProjectDialog from './components/ProjectDialog'
import { projects } from './data/projects'

const PREFIX = '#project-'
const projectFromHash = () =>
  window.location.hash.startsWith(PREFIX)
    ? projects.find((p) => p.slug === window.location.hash.slice(PREFIX.length)) || null
    : null

export default function App() {
  // The open project lives in the URL, so a demo can be shared as a link.
  const [openProject, setOpenProject] = useState(projectFromHash)

  useEffect(() => {
    const sync = () => setOpenProject(projectFromHash())
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const open = useCallback((project) => {
    window.history.replaceState(null, '', PREFIX + project.slug)
    setOpenProject(project)
  }, [])

  const close = useCallback(() => {
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    setOpenProject(null)
  }, [])

  return (
    <ThemeProvider>
      <a className="skip-link" href="#work">Skip to work</a>
      <Header />
      <main>
        <Hero />
        <Featured onOpen={open} />
        <WorkIndex onOpen={open} />
        <Experience />
        <Certificates />
      </main>
      <Contact />
      {openProject && <ProjectDialog project={openProject} onOpen={open} onClose={close} />}
    </ThemeProvider>
  )
}
