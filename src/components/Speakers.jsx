import { ArrowRight } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { DemoBadge } from './ui'
import { speakers } from '../data/site'
import { set, CUTOUT_WIDTHS } from '../data/img'

function Photo({ src, alt, demo }) {
  return (
    <div className="relative aspect-[4/4.4] overflow-hidden bg-[#e9e3d8]">
      <img
        src={`/assets/img/${src}-640.webp`}
        srcSet={set(src, [640, 960])}
        sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 90vw"
        alt={alt}
        loading="lazy"
        decoding="async"
        width="640"
        height="640"
        className="h-full w-full object-cover grayscale transition duration-[1200ms] group-hover:scale-[1.05]"
      />
      <span className="absolute inset-0 bg-[#d9c9b0]/25 mix-blend-multiply transition-opacity duration-700 group-hover:opacity-0" aria-hidden="true" />
      {demo && <DemoBadge className="absolute bottom-3 left-3">Portrait de démonstration</DemoBadge>}
    </div>
  )
}

export default function Speakers() {
  return (
    <section id="intervenants" aria-labelledby="spk-title" className="relative overflow-hidden bg-ivory py-20 lg:py-28">
      <img
        src="/assets/img/hand-muscle-900.webp"
        srcSet={set('hand-muscle', CUTOUT_WIDTHS)}
        sizes="(min-width: 1024px) 30vw, 70vw"
        width="900"
        height="1125"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="fade-edges pointer-events-none absolute -right-10 -top-10 hidden h-[26rem] w-auto rotate-[8deg] opacity-[0.16] lg:block"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal><p className="eyebrow">Intervenants</p></Reveal>
        <Reveal delay={80}>
          <h2 id="spk-title" className="h-section mt-5 max-w-[38rem]">
            Des experts engagés dans la transmission des savoirs
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-5 max-w-xl text-navy/75">
            La liste des intervenants est en cours de constitution. Une première intervention est annoncée ; les autres seront dévoilées avec le programme définitif.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {speakers.confirmed.map((s, i) => (
            <Reveal as="li" key={s.name} delay={i * 90}>
              <article className="group h-full overflow-hidden rounded-2xl bg-white shadow-[0_24px_40px_-28px_rgba(16,42,66,0.45)] ring-1 ring-navy/5 transition duration-500 hover:-translate-y-2 hover:shadow-[0_34px_50px_-28px_rgba(16,42,66,0.55)]">
                <Photo src={s.photo} alt={`Portrait de ${s.name}`} demo={s.photoIsPlaceholder} />
                <div className="p-5">
                  <p className="text-[0.6875rem] sm:text-xs font-medium uppercase tracking-[0.24em] text-gold-deep">{s.role}</p>
                  <h3 className="mt-2 font-serif text-[1.7rem] font-semibold leading-tight">{s.name}</h3>
                  <p className="mt-1 text-[0.9rem] leading-snug text-navy/75">{s.topic}</p>
                  <a href="#themes" className="-mb-2 mt-2 inline-flex min-h-11 items-center gap-2 text-[0.82rem] font-medium text-navy transition hover:gap-3 hover:text-gold-deep lg:mb-0 lg:mt-5 lg:min-h-0">
                    Découvrir l’intervention <ArrowRight size={15} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
          {speakers.placeholders.map((s, i) => (
            <Reveal as="li" key={i} delay={(i + 1) * 90}>
              <article className="group h-full overflow-hidden rounded-2xl bg-white/70 ring-1 ring-navy/5 transition duration-500 hover:-translate-y-2">
                <Photo src={s.photo} alt="Silhouette d’un chirurgien portant des loupes binoculaires — intervenant à annoncer" />
                <div className="p-5">
                  <h3 className="font-serif text-[1.55rem] font-semibold leading-tight">Intervenant à annoncer</h3>
                  <p className="mt-1 text-[0.88rem] leading-snug text-muted">Programme en cours de finalisation</p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
