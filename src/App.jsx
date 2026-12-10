import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Analytics } from '@vercel/analytics/react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Themes from './components/Themes'
import Programme from './components/Programme'
import PosterContest from './components/PosterContest'
import Speakers from './components/Speakers'
import Why from './components/Why'
import Editions from './components/Editions'
import Location from './components/Location'
import { Registration } from './components/Registration'
import FAQ from './components/FAQ'
import Sponsors from './components/Sponsors'
import Footer from './components/Footer'
import { useActiveSection } from './hooks/useReveal'
import { nav } from './data/site'

const ids = nav.map((n) => n.id)

export default function App() {
  const active = useActiveSection(ids)
  const [menuOpen, setMenuOpen] = useState(false)
  // Les inscriptions se font sur le site officiel : les boutons mènent aux tarifs.
  const goRegister = () =>
    setTimeout(() => document.getElementById('inscription')?.scrollIntoView({ behavior: 'smooth' }), 60)

  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
        Aller au contenu
      </a>
      <Header active={active} onRegister={goRegister} onMenuChange={setMenuOpen} />
      <main id="contenu">
        <Hero onRegister={goRegister} />
        <About />
        <Themes />
        <Programme />
        <PosterContest />
        <Speakers />
        <Why />
        <Editions />
        <Location />
        <Registration />
        <FAQ />
        <Sponsors />
      </main>
      <Footer />

      {/* CTA collant mobile */}
      {active !== 'inscription' && !menuOpen && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-navy/10 bg-ivory/95 p-3 backdrop-blur sm:hidden">
          <button type="button" className="btn btn-navy w-full" onClick={goRegister}>
            S’inscrire <ArrowRight size={16} />
          </button>
        </div>
      )}

      <Analytics />
    </>
  )
}
