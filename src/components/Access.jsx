import { useState } from 'react'
import { Maximize2, TramFront, BusFront, ParkingSquare, Info, Navigation } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { Modal } from './ui'
import { archiveById } from '../data/archives'
import { access } from '../data/site'

const PLAN = {
  src: '/assets/img/plan/plan-hopital-civil-960.webp',
  full: '/assets/img/plan/plan-hopital-civil-1767.webp',
  srcSet:
    '/assets/img/plan/plan-hopital-civil-960.webp 960w, /assets/img/plan/plan-hopital-civil-1767.webp 1767w',
  width: 1767,
  height: 945,
}

export default function Access() {
  const [open, setOpen] = useState(false)
  const entrance = archiveById['archive-venue-03']

  return (
    <div className="mx-auto mt-24 max-w-[1440px] px-5 sm:px-8 lg:px-12" aria-labelledby="access-title" role="group">
      <Reveal><p className="eyebrow">Plan et accès</p></Reveal>
      <Reveal delay={80}>
        <h3 id="access-title" className="mt-4 font-serif text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08]">
          {access.title}
        </h3>
      </Reveal>
      <Reveal delay={140}><p className="mt-4 max-w-3xl text-navy/75">{access.intro}</p></Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        {/* Plan du site */}
        <Reveal className="lg:col-span-7">
          <figure>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Agrandir le plan du site de l’Hôpital civil"
              className="group relative block w-full overflow-hidden rounded-2xl bg-white shadow-[0_30px_50px_-30px_rgba(16,42,66,0.5)] ring-1 ring-navy/10"
            >
              <img
                src={PLAN.src}
                srcSet={PLAN.srcSet}
                sizes="(min-width: 1024px) 58vw, 100vw"
                width={PLAN.width}
                height={PLAN.height}
                alt={access.plan.alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full transition duration-700 group-hover:scale-[1.015]"
              />
              <span className="absolute bottom-3 right-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-navy/80 px-4 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-white backdrop-blur">
                <Maximize2 size={15} aria-hidden="true" /> Agrandir
              </span>
            </button>
            <figcaption className="mt-3 text-[0.82rem] text-muted">{access.plan.caption}</figcaption>
          </figure>
        </Reveal>

        {/* Détail + photo de l'entrée */}
        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
          <Reveal delay={180}>
            <figure>
              <div className="relative overflow-hidden rounded-2xl ring-1 ring-navy/10">
                <img
                  src={entrance.thumb}
                  srcSet={entrance.srcSet}
                  sizes="(min-width: 1024px) 38vw, (min-width: 640px) 45vw, 100vw"
                  width={entrance.width}
                  height={entrance.height}
                  alt={entrance.caption}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: '50% 38%' }}
                  className="aspect-[4/3] w-full object-cover [filter:saturate(0.94)_contrast(1.03)]"
                />
                <span className="pointer-events-none absolute inset-0 bg-[#b99165]/10 mix-blend-soft-light" aria-hidden="true" />
              </div>
              <figcaption className="mt-3 text-[0.82rem] text-muted">{access.entranceCaption}</figcaption>
            </figure>
          </Reveal>
        </div>
      </div>

      {/* Chemin d’accès, transports, parking */}
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        <Reveal as="div" className="rounded-2xl bg-white p-7 ring-1 ring-navy/10">
          <h4 className="font-serif text-[1.55rem] font-semibold leading-tight">Chemin d’accès</h4>
          <figure className="mt-5 overflow-hidden rounded-xl ring-1 ring-navy/10">
            <img
              src="/assets/img/plan/plan-detail.webp"
              width="650"
              height="320"
              alt={access.plan.detailAlt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </figure>
          <ol className="mt-5 space-y-5">
            {access.steps.map((st, i) => (
              <li key={st.title} className="relative flex gap-4">
                {i < access.steps.length - 1 && (
                  <span className="absolute left-[1.05rem] top-9 h-[calc(100%-0.5rem)] w-px bg-gold/60" aria-hidden="true" />
                )}
                <span className="grid h-[2.1rem] w-[2.1rem] shrink-0 place-items-center rounded-full bg-gold/15 font-serif text-lg font-semibold text-gold-deep ring-1 ring-gold/60">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[0.95rem] font-medium leading-snug">{st.title}</p>
                  <p className="mt-1 text-[0.86rem] leading-snug text-navy/70">{st.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=1+place+de+l%27H%C3%B4pital%2C+67000+Strasbourg"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-navy mt-6"
          >
            <Navigation size={16} aria-hidden="true" /> Itinéraire
            <span className="sr-only">(s’ouvre dans un nouvel onglet)</span>
          </a>
        </Reveal>

        <Reveal as="div" delay={100} className="rounded-2xl bg-white p-7 ring-1 ring-navy/10">
          <h4 className="font-serif text-[1.55rem] font-semibold leading-tight">Transports en commun</h4>
          <p className="mt-1 text-[0.8rem] text-muted">Arrêts indiqués sur le plan</p>
          <ul className="mt-5 space-y-3">
            {access.transit.map((t) => (
              <li key={t.line} className="flex items-start gap-3 text-[0.92rem]">
                {t.line.startsWith('Tram') ? (
                  <TramFront size={20} strokeWidth={1.4} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                ) : (
                  <BusFront size={20} strokeWidth={1.4} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
                )}
                <span>
                  <span className="font-medium">{t.line}</span>
                  <span className="text-navy/70"> · {t.stop}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="div" delay={200} className="rounded-2xl bg-white p-7 ring-1 ring-navy/10">
          <h4 className="flex items-center gap-3 font-serif text-[1.55rem] font-semibold leading-tight">
            <ParkingSquare size={26} strokeWidth={1.3} className="text-gold-deep" aria-hidden="true" /> {access.parking.title}
          </h4>
          <p className="mt-4 text-[0.92rem] leading-relaxed text-navy/80">{access.parking.text}</p>
          <p className="mt-4 flex items-start gap-2 text-[0.82rem] text-muted">
            <Info size={16} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" /> {access.parking.note}
          </p>
        </Reveal>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label="Plan du site de l’Hôpital civil" tone="dark" wide overlayClose>
        <div className="p-3 pt-14 sm:p-5 sm:pt-16">
          <p className="mb-3 px-1 text-[0.82rem] text-white/70">Faites défiler le plan pour l’explorer.</p>
          <div className="max-h-[72vh] overflow-auto rounded-xl bg-white">
            <img
              src={PLAN.full}
              width={PLAN.width}
              height={PLAN.height}
              alt={access.plan.alt}
              decoding="async"
              className="block h-auto w-[1000px] max-w-none sm:w-full"
            />
          </div>
        </div>
      </Modal>
    </div>
  )
}
