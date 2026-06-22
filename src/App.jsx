import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Cursor from './components/Cursor.jsx'
import Splash from './components/Splash.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Skills from './sections/Skills.jsx'
import Experience from './sections/Experience.jsx'
import Projects from './sections/Projects.jsx'
import Education from './sections/Education.jsx'
import Contact from './sections/Contact.jsx'
import useRevealObserver from './hooks/useReveal.js'
import useParallax from './hooks/useParallax.js'
import useTilt from './hooks/useTilt.js'
import useMagnetic from './hooks/useMagnetic.js'

/**
 * Layout shell. Each portfolio section is developed on its own
 * feature branch and registered inside <main> as it lands.
 */
export default function App() {
  useRevealObserver()
  useParallax()
  useTilt()
  useMagnetic()

  return (
    <div className="site" id="top">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="hud-grid" aria-hidden="true" />
      <Splash />
      <Cursor />
      <ScrollProgress />
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
