import { Header } from './components/Header'
import { Hero } from './sections/Hero'
import { Mission } from './sections/Mission'
import { Plans } from './sections/Plans'
import { NameTunnel } from './sections/NameTunnel'
import { ThePlan } from './sections/ThePlan'
import { About } from './sections/About'
import { Quote } from './sections/Quote'
import { Poster } from './sections/Poster'
import { Intake } from './sections/Intake'
import { Footer } from './sections/Footer'

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">
        skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Mission />
        <Plans />
        <NameTunnel />
        <ThePlan />
        <About />
        <Quote />
        <Poster />
        <Intake />
      </main>
      <Footer />
    </>
  )
}
