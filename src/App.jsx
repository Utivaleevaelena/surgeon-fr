import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Themes from './components/Themes'
import Programme from './components/Programme'
import Speakers from './components/Speakers'
import Why from './components/Why'
import Editions from './components/Editions'
import Location from './components/Location'
import { Registration, RegistrationModal } from './components/Registration'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import { useActiveSection } from './hooks/useReveal'
import { nav, registration } from './data/site'

const ids = nav.map((n) => n.id)

export default function App() {
  const active = useActiveSection(ids)
  const [formula, setFormula] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const openRegistration = (id) => setFormula(id ?? registration.formulas.find((f) => f.featured)?.id ?? registration.formulas[0].id)

  return (
    <>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
        Aller au contenu
      </a>
      <Header active={active} onRegister={openRegistration} onMenuChange={setMenuOpen} />
      <main id="contenu">
        <Hero onRegister={openRegistration} />
        <About />
        <Themes />
        <Programme />
        <Speakers />
        <Why />
        <Editions />
        <Location />
        <Registration onChoose={openRegistration} />
        <FAQ />
      </main>
      <Footer />

      {/* CTA collant mobile */}
      {active !== 'inscription' && !menuOpen && (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-navy/10 bg-ivory/95 p-3 backdrop-blur sm:hidden">
          <button type="button" className="btn btn-navy w-full" onClick={() => openRegistration()}>
            S’inscrire <ArrowRight size={16} />
          </button>
        </div>
      )}

      <RegistrationModal formulaId={formula} onClose={() => setFormula(null)} onChange={setFormula} />
    </>
  )
}
