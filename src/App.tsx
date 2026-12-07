import { Header } from './components/Header'
import { Hero } from './sections/Hero'
import { Plans } from './sections/Plans'
import { NameTunnel } from './sections/NameTunnel'
import { ThePlan } from './sections/ThePlan'
import { About } from './sections/About'
import { Poster } from './sections/Poster'
import { Faq } from './sections/Faq'
import { Intake } from './sections/Intake'
import { Footer } from './sections/Footer'
import { useEffect } from 'react'
import { initMotion } from './motion'
import { initTracking } from './track'

export default function App() {
  useEffect(() => initMotion(), [])
  useEffect(() => initTracking(), [])
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">
        skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <ThePlan />
        <NameTunnel />
        <Plans />
        <Poster />
        <Faq />
        <Intake />
      </main>
      <Footer />
    </>
  )
}
