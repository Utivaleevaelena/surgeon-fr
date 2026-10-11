import { lazy, Suspense, useState } from 'react'
import { ArrowRight, CalendarDays, MapPin, Users, Wine, GraduationCap } from 'lucide-react'
import { event, featuredTalk, heroLabels } from '../data/site'

const Hand3D = lazy(() => import('./Hand3D'))

const StaticHand = () => (
  <img
    src="/assets/img/hand-muscle.webp"
    alt="Illustration anatomique d’une main : os, muscles et tendons en transparence"
    width="1100"
    height="1375"
    className="fade-edges mx-auto h-full w-auto max-w-full object-contain object-top"
  />
)

const labelIcons = [Users, Wine, GraduationCap]

const Annot = ({ className, children, d = 0 }) => (
  <span
    className={`pointer-events-none absolute z-20 hidden text-[0.6rem] font-medium uppercase leading-[1.7] tracking-[0.3em] text-navy/70 md:block hero-in ${className}`}
    style={{ '--d': `${d}ms` }}
  >
    {children}
  </span>
)

export default function Hero({ onRegister }) {
  const [fail, setFail] = useState(false)
  return (
    <section id="accueil" aria-labelledby="hero-title" className="relative overflow-hidden bg-ivory">
      {/* Strasbourg en filigrane */}
      <img
        src="/assets/img/city-river-1600.webp"
        srcSet="/assets/img/city-river-720.webp 720w, /assets/img/city-river-1600.webp 1600w"
        sizes="100vw"
        alt=""
        aria-hidden="true"
        fetchPriority="low"
        className="pointer-events-none absolute bottom-0 left-0 h-[62%] w-full object-cover object-bottom opacity-[0.34] [mask-image:linear-gradient(to_top,black_10%,transparent_92%),linear-gradient(to_right,black_30%,transparent_85%)] [mask-composite:intersect] [-webkit-mask-composite:source-in] lg:w-[78%]"
      />
      <img
        src="/assets/img/overlay-light.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 hidden h-full w-[62%] object-cover opacity-70 lg:block"
      />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-6 px-5 pb-16 pt-10 sm:px-8 lg:min-h-[calc(100vh-72px)] lg:grid-cols-[1.08fr_0.92fr] lg:px-12 lg:pb-14 lg:pt-8">
        <div className="relative z-10 max-w-[44rem]">
          <p className="eyebrow hero-in" style={{ '--d': '100ms' }}>
            Strasbourg · Édition 2027
          </p>
          <h1 id="hero-title" className="h-display mt-6 hero-in" style={{ '--d': '220ms' }}>
            Journées de la Main
            <br />
            de Strasbourg <span className="text-gold-deep">2027</span>
          </h1>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 hero-in" style={{ '--d': '380ms' }}>
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white/80 text-gold-deep shadow-sm ring-1 ring-navy/5">
                <CalendarDays size={22} strokeWidth={1.4} />
              </span>
              <time dateTime={event.dateISO} className="font-serif text-[1.7rem] font-semibold">
                {event.dateLabel}
              </time>
            </div>
            <span className="hidden h-10 w-px bg-navy/15 sm:block" aria-hidden="true" />
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white/80 text-gold-deep shadow-sm ring-1 ring-navy/5">
                <MapPin size={22} strokeWidth={1.4} />
              </span>
              <address className="not-italic text-[0.95rem] leading-snug">
                {event.venue.name.replace(' de Strasbourg', '')}
                <br />
                de Strasbourg
              </address>
            </div>
          </div>

          <p className="mt-8 max-w-[34rem] font-serif text-[1.55rem] leading-[1.3] text-navy/90 hero-in" style={{ '--d': '480ms' }}>
            Une journée dédiée à la formation, à l’innovation et aux échanges entre professionnels de la chirurgie de la main.
          </p>

          <div className="mt-7 hero-in" style={{ '--d': '560ms' }}>
            <p className="eyebrow !text-[0.66rem]">Parmi les thèmes annoncés</p>
            <p className="mt-3 max-w-[32rem] font-serif text-[1.7rem] font-medium leading-[1.15]">
              Planification 3D de l’arthroplastie trapézo-métacarpienne (TMC)
            </p>
            <p className="mt-1.5 text-[1.02rem] font-medium text-gold-deep">{featuredTalk.speaker}</p>
            <a href="#themes" className="mt-2 inline-flex items-center gap-2 text-[0.86rem] font-medium text-navy underline-offset-4 hover:underline">Découvrir tous les thèmes <ArrowRight size={14} /></a>
          </div>

          <div className="mt-9 flex flex-wrap gap-4 hero-in" style={{ '--d': '660ms' }}>
            <button type="button" className="btn btn-navy" onClick={() => onRegister()}>
              S’inscrire <ArrowRight size={16} />
            </button>
            <a href="#programme" className="btn btn-outline">
              Découvrir le programme
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 hero-in" style={{ '--d': '760ms' }}>
            {heroLabels.map((l, i) => {
              const I = labelIcons[i]
              return (
                <li key={l} className="flex items-center gap-3 text-[0.84rem] text-navy/80">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/80 text-navy shadow-sm ring-1 ring-navy/5">
                    <I size={18} strokeWidth={1.4} />
                  </span>
                  {l}
                </li>
              )
            })}
          </ul>
        </div>

        {/* Anatomie */}
        <div className="relative mx-auto -mb-4 mt-2 w-full max-w-[34rem] lg:absolute lg:right-0 lg:top-2 lg:mx-0 lg:mb-0 lg:mt-0 lg:h-[calc(100%-1rem)] lg:max-w-none lg:w-[52%]">
          <svg
            viewBox="0 0 600 700"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            fill="none"
            stroke="#102A42"
            strokeOpacity=".32"
            strokeWidth="1"
          >
            <circle className="reveal-line is-visible" style={{ '--len': 1700, '--d': '600ms' }} cx="300" cy="380" r="270" strokeDasharray="2 6" />
            <circle className="reveal-line is-visible" style={{ '--len': 1100, '--d': '900ms' }} cx="300" cy="380" r="175" />
            <g className="hidden md:inline"><path className="reveal-line is-visible" style={{ '--len': 400, '--d': '1200ms' }} d="M470 170 H590" />
            <path className="reveal-line is-visible" style={{ '--len': 400, '--d': '1400ms' }} d="M560 420 H590" />
            <path className="reveal-line is-visible" style={{ '--len': 400, '--d': '1600ms' }} d="M500 600 H590" />
            <g fill="#102A42" fillOpacity=".5" stroke="none">
              <circle cx="470" cy="170" r="3" />
              <circle cx="560" cy="420" r="3" />
              <circle cx="500" cy="600" r="3" />
            </g></g>
          </svg>
          <Annot className="right-5 top-[10%] translate-y-[-120%]" d={1200}>Anatomie</Annot>
          <Annot className="right-5 top-[58%] translate-y-[-120%]" d={1400}>Innovation</Annot>
          <Annot className="right-5 top-[84%] translate-y-[-120%]" d={1600}>Technique<br />chirurgicale</Annot>

          <div
            className="hero-in relative z-0 mx-auto h-[28rem] w-full sm:h-[36rem] lg:h-full [mask-image:linear-gradient(to_bottom,#000_82%,transparent)]"
            style={{ '--d': '300ms' }}
          >
            {fail ? (
              <StaticHand />
            ) : (
              <Suspense fallback={<StaticHand />}>
                <Hand3D className="h-full w-full" onError={() => setFail(true)} />
              </Suspense>
            )}
          </div>
          <p className="pointer-events-none absolute bottom-3 right-5 z-20 hidden text-[0.6rem] font-medium uppercase tracking-[0.28em] text-navy/45 md:block">
            Main interactive · déplacez le curseur
          </p>
        </div>
      </div>
    </section>
  )
}
