import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Why from './components/Why'
import {
  Strip, Stats, DayTimeline, Flow, AllModules, Tour, Smarts, Roles,
  Industries, Compare, Pricing, FAQ, CTA,
} from './components/Sections'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Strip />
        <Stats />
        <Why />
        <DayTimeline />
        <Flow />
        <AllModules />
        <Tour />
        <Smarts />
        <Roles />
        <Industries />
        <Compare />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
