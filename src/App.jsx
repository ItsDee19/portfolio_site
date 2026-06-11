import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'

/**
 * Layout shell. Each portfolio section is developed on its own
 * feature branch and registered inside <main> as it lands.
 */
export default function App() {
  return (
    <div className="site" id="top">
      <Nav />
      <main id="main">{/* sections land here, phase by phase */}</main>
      <Footer />
    </div>
  )
}
