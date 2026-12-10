import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Why from './components/Why'
import Devices from './components/Devices'
import MobileApp from './components/MobileApp'
import {
  Strip, Stats, DayTimeline, Flow, AllModules, Tour, Smarts, Roles,
  Industries, Compare, FAQ, CTA,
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
        <Devices />
        <Why />
        <DayTimeline />
        <Flow />
        <AllModules />
        <Tour />
        <MobileApp />
        <Smarts />
        <Roles />
        <Industries />
        <Compare />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
