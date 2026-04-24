import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import HowToBuy from './components/HowToBuy'
import Legacy from './components/Legacy'
import Vault from './components/Vault'
import About from './components/About'
import Updates from './components/Updates'
import Community from './components/Community'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-cr7-black">
      {/* Film grain texture overlay */}
      <div className="grain-overlay" />

      <Navbar />
      <Hero />
      <Marquee />
      <HowToBuy />
      <Legacy />
      <Vault />
      <About />
      <Marquee reverse />
      <Updates />
      <Community />
      <Footer />
    </div>
  )
}

export default App
