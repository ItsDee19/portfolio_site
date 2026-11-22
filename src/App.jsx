import Nav from './components/Nav.jsx'
import Hero from './sections/Hero.jsx'
import Projects from './sections/Projects.jsx'
import About from './sections/About.jsx'
import Experience from './sections/Experience.jsx'
import Skills from './sections/Skills.jsx'
import Education from './sections/Education.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <Projects />
        <div className="background-section"><div className="wrap background-grid">
          <About />
          <div className="qualifications"><Experience /><Education /><Skills /></div>
        </div></div>
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
