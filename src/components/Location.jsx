import { ArrowRight, MapPin, CalendarDays } from 'lucide-react'
import Access from './Access'
import { Reveal } from '../hooks/useReveal'
import { archiveById } from '../data/archives'
import { practical } from '../data/site'

export default function Location() {
  const v = practical.venue
  return (
    <section id="informations" aria-labelledby="loc-title" className="relative overflow-hidden bg-ivory py-20 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:px-12">
        <div className="flex flex-col">
          <Reveal><p className="eyebrow">{practical.title}</p></Reveal>
          <Reveal delay={80}><h2 id="loc-title" className="h-section mt-5">{practical.subtitle}</h2></Reveal>
          <Reveal delay={140}>
            <h3 className="mt-10 font-serif text-[1.5rem] font-semibold leading-tight text-gold-deep">{v.title}</h3>
            <div className="mt-4 flex gap-4">
              <MapPin className="mt-1 shrink-0 text-gold-deep" size={28} strokeWidth={1.3} aria-hidden="true" />
              <address className="not-italic">
                <p className="font-serif text-[1.9rem] font-semibold leading-tight">{v.name}</p>
                <p className="mt-2 text-navy/75">{v.lines[0]}<br />{v.lines[1]}</p>
              </address>
            </div>
            <p className="mt-5 flex items-center gap-3 text-navy/80">
              <CalendarDays className="shrink-0 text-gold-deep" size={22} strokeWidth={1.3} aria-hidden="true" />
              <span><span className="text-muted">{v.dateLabel} : </span><span className="font-medium">{v.date}</span></span>
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 max-w-md text-[1rem] text-navy/80">{v.text}</p>
          </Reveal>

          <Reveal delay={200} className="mt-8">
            <a href={v.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold w-full sm:w-auto">
              {v.mapsLabel} <ArrowRight size={16} aria-hidden="true" />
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
            href="#plan-acces"
            aria-label="Voir le plan du site et l’entrée du bâtiment"
            className="group absolute -bottom-6 right-3 w-[min(78%,20rem)] overflow-hidden rounded-2xl bg-white p-2 shadow-[0_30px_50px_-20px_rgba(16,42,66,0.6)] ring-1 ring-navy/10 transition hover:-translate-y-1 sm:right-8"
          >
            <img
              src="/assets/img/plan/plan-detail.webp"
              width="650"
              height="320"
              alt="Détail du plan : bâtiment entouré et mention « Entrée à l’arrière du bâtiment »"
              loading="lazy"
              decoding="async"
              className="block h-auto w-full rounded-xl"
            />
            <p className="px-2 pb-1 pt-2 text-[0.6875rem] text-muted sm:text-xs">Plan de l’Hôpital civil · voir l’accès</p>
          </a>
        </Reveal>
      </div>
      <div id="plan-acces" className="scroll-mt-20">
        <Access />
      </div>
    </section>
  )
}
