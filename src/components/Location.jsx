import { ArrowRight, MapPin, Train, Plane, Car, BedDouble, Maximize2 } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { archiveById } from '../data/archives'
import { event, transport } from '../data/site'

const icons = { train: Train, plane: Plane, car: Car, bed: BedDouble }

function MapPreview() {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="Plan stylisé du centre de Strasbourg avec l’emplacement de l’Institut d’Anatomie" className="h-full w-full">
      <rect width="400" height="300" fill="#eef4f6" />
      {/* Rivière */}
      <path d="M-10 90 C 80 120, 130 40, 220 70 S 360 150, 420 120 L 420 160 C 350 190, 230 110, 220 112 S 90 170, -10 130 Z" fill="#cfe2ea" />
      {/* Rues */}
      <g stroke="#ffffff" strokeWidth="6" strokeLinecap="round" fill="none">
        <path d="M20 250 L 380 40" />
        <path d="M60 20 L 150 290" />
        <path d="M230 10 L 300 290" />
        <path d="M0 200 L 400 230" />
        <path d="M330 20 L 390 280" />
      </g>
      <g stroke="#dce7ec" strokeWidth="2" fill="none">
        <path d="M0 160 L 400 170" />
        <path d="M110 0 L 180 300" />
        <path d="M270 0 L 240 300" />
        <path d="M0 270 L 400 255" />
      </g>
      <rect x="196" y="150" width="46" height="34" rx="3" fill="#dfe9ee" stroke="#c4d5dc" />
      {/* Marqueur */}
      <g transform="translate(219 140)">
        <circle r="18" fill="#B99165" opacity=".2" />
        <path d="M0 -24 C -11 -24 -17 -16 -17 -8 C -17 4 0 20 0 20 C 0 20 17 4 17 -8 C 17 -16 11 -24 0 -24 Z" fill="#B99165" stroke="#8a6840" />
        <circle cy="-8" r="5" fill="#fff" />
      </g>
      {/* Cathédrale */}
      <g transform="translate(120 205)">
        <path d="M0 0 L 6 -24 L 12 0 Z" fill="#102a42" opacity=".6" />
      </g>
    </svg>
  )
}

export default function Location() {
  const v = event.venue
  return (
    <section id="informations" aria-labelledby="loc-title" className="relative overflow-hidden bg-ivory py-20 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12">
        <div className="flex flex-col">
          <Reveal><p className="eyebrow">Informations pratiques</p></Reveal>
          <Reveal delay={80}><h2 id="loc-title" className="h-section mt-5">Lieu et accès</h2></Reveal>
          <Reveal delay={140}>
            <div className="mt-8 flex gap-4">
              <MapPin className="mt-1 shrink-0 text-gold-deep" size={28} strokeWidth={1.3} />
              <address className="not-italic">
                <p className="font-serif text-[1.9rem] font-semibold leading-tight">{v.name}</p>
                <p className="mt-2 text-navy/75">{v.street}<br />{v.city}</p>
              </address>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-md text-[1rem] text-navy/80">
              Situé au cœur du secteur hospitalier historique de Strasbourg, l’Institut d’Anatomie offre un cadre singulier pour les rencontres scientifiques et la formation.
            </p>
            <p className="mt-3 max-w-md text-[0.9rem] text-navy/70">
              Le déjeuner et la visite de la cave historique ont lieu à la Cave des Hospices de Strasbourg.
            </p>
            {!v.confirmed && (
              <p className="mt-3 text-[0.82rem] text-muted">Lieu indiqué à titre prévisionnel, en attente de validation officielle.</p>
            )}
          </Reveal>

          <ul className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
            {transport.map((t, i) => {
              const I = icons[t.icon]
              return (
                <Reveal as="li" key={t.label} delay={i * 80}>
                  <I size={28} strokeWidth={1.2} className="text-gold-deep" />
                  <p className="mt-2 text-[0.92rem] font-medium">{t.label}</p>
                  <p className="text-[0.78rem] leading-snug text-muted">{t.text}</p>
                </Reveal>
              )
            })}
          </ul>

          <Reveal delay={200} className="mt-10">
            <a href={v.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              Voir l’itinéraire <ArrowRight size={16} />
              <span className="sr-only">(s’ouvre dans Google Maps, nouvel onglet)</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={120} className="relative min-h-[26rem] lg:min-h-[36rem]">
          <div className="absolute inset-0 overflow-hidden rounded-[1.4rem] shadow-[0_40px_60px_-34px_rgba(16,42,66,0.5)]">
            <img
              src={archiveById['archive-hall-01'].thumb}
              srcSet={archiveById['archive-hall-01'].srcSet}
              width={archiveById['archive-hall-01'].width}
              height={archiveById['archive-hall-01'].height}
              sizes="(min-width:1024px) 55vw, 100vw"
              alt={archiveById['archive-hall-01'].caption}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: archiveById['archive-hall-01'].focal }}
              className="h-full w-full object-cover [filter:saturate(0.94)_contrast(1.03)]"
            />
            <span className="pointer-events-none absolute inset-0 bg-[#b99165]/10 mix-blend-soft-light" aria-hidden="true" />
            <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-navy/80 backdrop-blur sm:text-xs">
              Photos d’archives
            </span>
          </div>
          <figure className="absolute -left-3 bottom-8 w-[min(46%,12rem)] overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_24px_40px_-18px_rgba(16,42,66,0.6)] ring-1 ring-navy/10 sm:left-6 lg:-left-8 lg:w-44">
            <img
              src={archiveById['archive-venue-03'].thumb}
              srcSet={archiveById['archive-venue-03'].srcSet}
              width={archiveById['archive-venue-03'].width}
              height={archiveById['archive-venue-03'].height}
              sizes="12rem"
              alt={archiveById['archive-venue-03'].caption}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: archiveById['archive-venue-03'].focal }}
              className="aspect-[3/4] w-full rounded-lg object-cover"
            />
            <figcaption className="px-1 pb-0.5 pt-1.5 text-[0.6875rem] leading-snug text-muted sm:text-xs">{archiveById['archive-venue-03'].caption}</figcaption>
          </figure>
          <a
            href={v.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ouvrir le plan dans Google Maps (nouvel onglet)"
            className="group absolute -bottom-6 right-3 w-[min(78%,20rem)] overflow-hidden rounded-2xl bg-white p-2 shadow-[0_30px_50px_-20px_rgba(16,42,66,0.6)] ring-1 ring-navy/10 transition hover:-translate-y-1 sm:right-8"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
              <MapPreview />
              <span className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-md bg-white/90 text-navy shadow">
                <Maximize2 size={14} />
              </span>
            </div>
            <p className="px-2 pb-1 pt-2 text-[0.6875rem] sm:text-xs text-muted">Plan stylisé, non contractuel</p>
          </a>
        </Reveal>
      </div>
    </section>
  )
}
