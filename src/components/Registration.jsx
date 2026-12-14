import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Info } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { registration, event, contact } from '../data/site'

const euro = (n) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)

export function Registration() {
  const frameRef = useRef(null)
  const [frameH, setFrameH] = useState(null)

  // Le widget HelloAsso envoie sa hauteur (postMessage) à chaque étape : on suit comme le code officiel.
  useEffect(() => {
    const onMessage = (e) => {
      const f = frameRef.current
      if (!f || e.source !== f.contentWindow || !e.data || !e.data.height) return
      setFrameH(Number(e.data.height))
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <section id="inscription" aria-labelledby="reg-title" className="relative overflow-hidden bg-gradient-to-b from-ivory via-white to-ice/60 py-20 lg:py-32">
      <img
        src="/assets/img/ongle-photo43-900.webp"
        srcSet="/assets/img/ongle-photo43-560.webp 560w, /assets/img/ongle-photo43-900.webp 900w, /assets/img/ongle-photo43-1086.webp 1086w"
        sizes="(min-width: 1280px) 26rem, 19rem"
        width="1086"
        height="815"
        alt="Photographie de l’extrémité d’un doigt : ongle et lit unguéal."
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -left-3 top-10 rounded-2xl shadow-[0_30px_50px_-28px_rgba(16,42,66,0.55)] ring-1 ring-navy/10 hidden w-[19rem] -rotate-3 lg:block xl:-left-6 xl:w-[26rem]"
      />
      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
        <div className="text-center lg:pl-[22rem] lg:text-left">
          <Reveal><p className="eyebrow">Inscription · {event.dateLabel}</p></Reveal>
          <Reveal delay={80}><h2 id="reg-title" className="h-section mt-5">{registration.heading}</h2></Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-lg text-navy/75 lg:max-w-none">{registration.lead}</p>
          </Reveal>
        </div>

        {/* Récapitulatif compact des tarifs (le choix et le paiement se font dans le formulaire HelloAsso) */}
        <Reveal delay={120} className="mx-auto mt-10 max-w-[800px] lg:mt-28">
          <ul className="grid divide-y divide-navy/10 rounded-2xl bg-white ring-1 ring-navy/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {registration.tariffs.map((t) => (
              <li key={t.id} className="flex items-baseline justify-between gap-3 px-5 py-4 sm:block sm:text-center">
                <span className="text-[0.92rem] text-navy/75">{t.title}</span>
                <span className="block font-serif text-[1.9rem] font-medium leading-none text-navy sm:mt-2">{euro(t.price)}</span>
              </li>
            ))}
          </ul>
          {registration.tariffNote && <p className="mt-3 text-center text-[0.9rem] font-medium text-navy/80">{registration.tariffNote}</p>}
        </Reveal>

        {registration.open ? (
          <Reveal delay={80} className="mx-auto mt-8 max-w-[800px]">
            {registration.embed.src && (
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
                className="mt-8 block min-h-[1100px] w-full border-0 md:min-h-[900px]"
              />
            )}
            <p className="mt-5 text-center text-[0.9rem] text-navy/75">
              {registration.embed.src && <>{registration.fallback} </>}
              <a
                href={registration.helloAssoUrl}
                target="_blank"
                rel="noopener"
                className={registration.embed.src ? 'inline-flex min-h-11 items-center font-medium underline underline-offset-4 lg:min-h-0' : 'btn btn-gold'}
              >
                {registration.fallbackLink} {!registration.embed.src && <ArrowRight size={16} aria-hidden="true" />}
                <span className="sr-only">(s’ouvre dans un nouvel onglet)</span>
              </a>
            </p>
          </Reveal>
        ) : (
          <Reveal delay={80} className="mt-6 lg:ml-[10rem]">
            <p className="flex max-w-xl items-start gap-3 text-[0.9rem] text-navy/80">
              <Info size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
              <span>
                {registration.announcement} Renseignements par e-mail :
                <br />
                <a className="inline-flex min-h-11 items-center font-medium underline underline-offset-4 lg:min-h-0" href={`mailto:${contact.email}`}>{contact.email}</a>
              </span>
            </p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
