import { useEffect, useRef, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { registration, event } from '../data/site'
import { TariffSummary } from './Registration'
import Footer from './Footer'
import { ContributionPopup } from './ContributionNote'

// Page dédiée à la billetterie (#/billetterie) : le formulaire HelloAsso n’est chargé qu’ici.
export default function Ticketing() {
  const frameRef = useRef(null)
  const [frameH, setFrameH] = useState(null)
  const [popup, setPopup] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    const prev = document.title
    document.title = `Inscription · ${event.name} 2027`
    // Le widget HelloAsso envoie sa hauteur (postMessage) à chaque étape : on suit comme le code officiel.
    const onMessage = (e) => {
      const f = frameRef.current
      if (!f || e.source !== f.contentWindow || !e.data || !e.data.height) return
      setFrameH(Number(e.data.height))
    }
    window.addEventListener('message', onMessage)
    return () => {
      window.removeEventListener('message', onMessage)
      document.title = prev
    }
  }, [])

  return (
    <>
      <ContributionPopup open={popup} onClose={() => setPopup(false)} />
      <div className="bg-ivory">
        <header className="mx-auto flex max-w-[1100px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="#accueil" className="flex min-h-11 items-center gap-3" aria-label="Journées de la Main de Strasbourg — accueil">
            <span className="font-serif text-[2rem] font-semibold italic leading-none text-navy">JMS</span>
            <span className="h-9 w-px bg-navy/25" aria-hidden="true" />
            <span className="hidden font-serif text-xs font-medium uppercase leading-[1.25] tracking-[0.2em] text-navy/85 sm:block">
              Journées<br />de la Main<br />de Strasbourg
            </span>
          </a>
          <a href="#inscription" className="inline-flex min-h-11 items-center gap-2 text-[0.88rem] font-medium text-navy underline-offset-4 hover:underline">
            <ArrowLeft size={16} aria-hidden="true" /> Retour au site
          </a>
        </header>

        <main id="contenu" className="mx-auto max-w-[1100px] bg-gradient-to-b from-ivory via-white to-ice/60 px-5 pb-20 pt-8 sm:px-8 lg:pt-14">
          <div className="mx-auto max-w-[800px] text-center">
            <p className="eyebrow justify-center">Inscription · {event.dateLabel}</p>
            <h1 className="h-section mt-5">{registration.heading}</h1>
            <p className="mx-auto mt-5 max-w-xl text-navy/75">{registration.lead}</p>
          </div>
          <TariffSummary className="mx-auto mt-10 max-w-[800px]" />

          <div className="mx-auto mt-8 max-w-[800px]">
            <iframe
              id="haWidget"
              ref={frameRef}
              src={registration.embed.src}
              allow={registration.embed.allow}
              allowTransparency="true"
              scrolling="auto"
              title={registration.embed.title}
              loading="lazy"
              style={frameH ? { height: `${frameH}px` } : undefined}
              className="block min-h-[1100px] w-full border-0 md:min-h-[900px]"
            />
            <p className="mt-5 text-center text-[0.9rem] text-navy/75">
              {registration.fallback}{' '}
              <a
                href={registration.helloAssoUrl}
                target="_blank"
                rel="noopener"
                className="inline-flex min-h-11 items-center font-medium underline underline-offset-4 lg:min-h-0"
              >
                {registration.fallbackLink}
                <span className="sr-only">(s’ouvre dans un nouvel onglet)</span>
              </a>
            </p>
          </div>
        </main>
      </div>
      <Footer />
    </>
  )
}
