import { useCallback, useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import { CursorGlow, ScrollProgress, TechMarquee } from './components/Effects'

export default function App() {
  const [revealed, setRevealed] = useState(false) // site mounts as the loader starts to exit
  const [loaded, setLoaded] = useState(false) // loader is removed after its exit animation

  const onReveal = useCallback(() => setRevealed(true), [])
  const onDone = useCallback(() => setLoaded(true), [])

  return (
    <>
      {!loaded && <Loader onReveal={onReveal} onDone={onDone} />}
      {revealed && (
        <>
          <ScrollProgress />
          <CursorGlow />
          <Navbar />
          <main>
            <Hero />
            <TechMarquee />
            <About />
            <Skills />
            <Experience />
            <Projects />
            <Certificates />
            <Contact />
          </main>
        </>
      )}
    </>
  )
}