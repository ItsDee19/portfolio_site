import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Cursor from './components/Cursor.jsx'
import Splash from './components/Splash.jsx'
import Hero from './sections/Hero.jsx'

/**
 * Layout shell. Each portfolio section is developed on its own
 * feature branch and registered inside <main> as it lands.
 */
export default function App() {
  return (
    <div className="site" id="top">
      <Splash />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero />
      </main>
      <Footer />
    </div>
  )
}
