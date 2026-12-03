import { useState } from 'react'
import { Maximize2, ParkingSquare, BedDouble, ArrowRight, Car } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { Modal } from './ui'
import { archiveById } from '../data/archives'
import { practical } from '../data/site'

const PLAN = {
  src: '/assets/img/plan/plan-hopital-civil-960.webp',
  full: '/assets/img/plan/plan-hopital-civil-1767.webp',
  srcSet:
    '/assets/img/plan/plan-hopital-civil-960.webp 960w, /assets/img/plan/plan-hopital-civil-1767.webp 1767w',
  width: 1767,
  height: 945,
}

const mapsSearch = (h) =>
  'https://www.google.com/maps/search/?api=1&query=' +
  encodeURIComponent(`${h.name}, ${h.street}, ${h.city}`)

export default function Access() {
  const [open, setOpen] = useState(false)
  const entrance = archiveById['archive-venue-03']
  const { access, parking, hotels } = practical

  return (
    <div className="mx-auto mt-24 max-w-[1440px] px-5 sm:px-8 lg:px-12">
      {/* B. Comment accéder */}
      <div role="group" aria-labelledby="access-title">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <h3 id="access-title" className="font-serif text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08]">
                {access.title}
              </h3>
            </Reveal>
            <Reveal delay={100}>
              <div className="mt-5 max-w-2xl space-y-3 text-navy/80">
                {access.text.map((t) => <p key={t}>{t}</p>)}
              </div>
            </Reveal>
          </div>
          <Reveal delay={160} className="lg:col-span-5">
            <figure>
              <div className="relative overflow-hidden rounded-2xl ring-1 ring-navy/10">
                <img
                  src={entrance.thumb}
                  srcSet={entrance.srcSet}
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  width={entrance.width}
                  height={entrance.height}
                  alt={entrance.caption}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: '50% 38%' }}
                  className="aspect-[16/9] w-full object-cover [filter:saturate(0.94)_contrast(1.03)]"
                />
                <span className="pointer-events-none absolute inset-0 bg-[#b99165]/10 mix-blend-soft-light" aria-hidden="true" />
              </div>
              <figcaption className="mt-3 text-[0.82rem] text-muted">{access.entranceCaption}</figcaption>
            </figure>
          </Reveal>
        </div>

        <Reveal className="mt-8">
          <figure>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Agrandir le plan d’accès à l’Institut d’Anatomie"
              className="group relative block w-full overflow-hidden rounded-2xl bg-white ring-1 ring-navy/10"
            >
              <img
                src={PLAN.src}
                srcSet={PLAN.srcSet}
                sizes="(min-width: 1440px) 1340px, 100vw"
                width={PLAN.width}
                height={PLAN.height}
                alt={access.plan.alt}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full object-contain"
              />
              <span className="absolute bottom-3 right-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-navy/80 px-4 text-[0.75rem] font-medium uppercase tracking-[0.14em] text-white backdrop-blur">
                <Maximize2 size={15} aria-hidden="true" /> Agrandir
              </span>
            </button>
            <figcaption className="mt-3 text-[0.82rem] text-muted">{access.plan.caption}</figcaption>
          </figure>
        </Reveal>
      </div>

      {/* C. Stationnement */}
      <div className="mt-20 grid gap-8 lg:grid-cols-12" role="group" aria-labelledby="parking-title">
        <Reveal className="lg:col-span-5">
          <h3 id="parking-title" className="flex items-center gap-3 font-serif text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08]">
            <ParkingSquare size={34} strokeWidth={1.3} className="shrink-0 text-gold-deep" aria-hidden="true" /> {parking.title}
          </h3>
          <p className="mt-5 max-w-md text-navy/80">{parking.text}</p>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-7">
          <div className="rounded-2xl bg-white p-7 ring-1 ring-navy/10">
            <p className="flex items-center gap-3 font-serif text-[1.35rem] font-semibold">
              <Car size={22} strokeWidth={1.4} className="text-gold-deep" aria-hidden="true" /> {parking.accessTitle}
            </p>
            <ul className="mt-4 space-y-2.5">
              {parking.accesses.map((a) => (
                <li key={a} className="flex items-center gap-3 text-[0.98rem]">
                  <span className="h-px w-6 shrink-0 bg-gold" aria-hidden="true" /> {a}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.88rem] text-muted">{parking.city}</p>
          </div>
        </Reveal>
      </div>

      {/* D. Hébergement */}
      <div className="mt-20" role="group" aria-labelledby="hotels-title">
        <Reveal>
          <h3 id="hotels-title" className="flex items-center gap-3 font-serif text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08]">
            <BedDouble size={34} strokeWidth={1.3} className="shrink-0 text-gold-deep" aria-hidden="true" /> {hotels.title}
          </h3>
        </Reveal>
        <Reveal delay={100}><p className="mt-4 max-w-3xl text-navy/80">{hotels.intro}</p></Reveal>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {hotels.items.map((h, i) => (
            <Reveal as="li" key={h.name} delay={i * 100} className="flex flex-col rounded-2xl bg-white p-7 ring-1 ring-navy/10">
              <h4 className="break-words font-serif text-[1.55rem] font-semibold leading-tight">{h.name}</h4>
              <address className="mt-3 not-italic leading-relaxed text-navy/75">
                {h.street}<br />{h.city}
              </address>
              <a
                href={mapsSearch(h)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-navy mt-6 w-full self-start sm:w-auto"
              >
                {hotels.button} <ArrowRight size={16} aria-hidden="true" />
                <span className="sr-only"> : {h.name} (s’ouvre dans Google Maps, nouvel onglet)</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label="Plan d’accès à l’Institut d’Anatomie" tone="dark" wide overlayClose>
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
