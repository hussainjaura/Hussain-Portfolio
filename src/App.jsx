// bring in all the sections of the page:
import { useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Hero from './components/Hero.jsx'
import Intro from './components/Intro.jsx'
import Marquee from './components/Marquee.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
// the rest of the sections and the contact popup:
import Different from './components/Different.jsx'
import Education from './components/Education.jsx'
import Achievements from './components/Achievements.jsx'
import Certificates from './components/Certificates.jsx'
import Footer from './components/Footer.jsx'
import ContactModal from './components/ContactModal.jsx'
import useReveal from './hooks/useReveal.js'
import { startSmoothScroll, stopSmoothScroll } from './lib/motion.js'

function App() {
  // keeps track if the contact popup is open or not:
  const [contactOpen, setContactOpen] = useState(false)
  const openContact = () => setContactOpen(true)
  // makes the sections fade in on scroll:
  useReveal()

  // turns on the smooth scrolling (skipped if reduce motion is on):
  useEffect(() => {
    startSmoothScroll()
    return stopSmoothScroll
  }, [])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollProgress />
      <Nav />
      {/* all the main sections in order from top to bottom: */}
      <main id="main">
        <Hero onContact={openContact} />
        <Intro />
        <Marquee />
        <Experience />
        <Projects />
        <Skills />
        {/* more sections down the page: */}
        <Different />
        <Education />
        <Achievements />
        <Certificates />
      </main>
      {/* footer at the bottom and the popup that opens on get in touch: */}
      <Footer onContact={openContact} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  )
}

export default App
