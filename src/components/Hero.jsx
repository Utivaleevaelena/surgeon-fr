import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowDown, CalendarDays, MapPin, Users, Wine, GraduationCap } from 'lucide-react'
import { event, featuredTalk, heroLabels } from '../data/site'

const labelIcons = [Users, Wine, GraduationCap]

const Annot = ({ className, children, d = 0 }) => (
  <span
    className={`pointer-events-none absolute z-20 hidden text-[0.6rem] font-medium uppercase leading-[1.7] tracking-[0.3em] text-navy/70 md:block hero-in ${className}`}
    style={{ '--d': `${d}ms` }}
  >
    {children}
  </span>
)

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const ease = (p) => p * p * (3 - 2 * p)

export default function Hero({ onRegister }) {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const [reduce] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  // Les deux mains se rapprochent au fil du défilement (variable CSS --p : 0 → 1).
  useEffect(() => {
    const sec = sectionRef.current
    const stage = stageRef.current?.parentElement // conteneur qui porte --p
    if (!sec || !stage) return
    if (reduce) {
      stage.style.setProperty('--p', '1')
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      let p
      if (window.matchMedia('(min-width: 1024px)').matches) {
        // hero épinglé : la progression suit le défilement sur ~70 % de la hauteur d'écran
        p = (72 - sec.getBoundingClientRect().top) / (vh * 0.7)
      } else {
        // mobile : progression selon la position des mains dans l'écran
        p = (vh * 0.88 - stage.getBoundingClientRect().top) / (vh * 0.62)
      }
      stage.style.setProperty('--p', ease(clamp01(p)).toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [reduce])

  return (
    <section
      ref={sectionRef}
      id="accueil"
      aria-labelledby="hero-title"
      className="relative overflow-clip bg-ivory"
    >
     <div className="relative overflow-clip bg-ivory lg:sticky lg:top-[72px] lg:h-[calc(100vh-72px)]">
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
        <div style={{ '--p': 0 }} className="relative mx-auto -mb-4 mt-2 w-full max-w-[34rem] lg:absolute lg:right-0 lg:top-2 lg:mx-0 lg:mb-0 lg:mt-0 lg:h-[calc(100%-1rem)] lg:max-w-none lg:w-[52%]">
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
            ref={stageRef}
            role="img"
            aria-label="Deux mains qui se tendent l’une vers l’autre : une main gantée de bleu, celle d’un soignant, et une main nue. Elles se rapprochent à mesure que l’on fait défiler la page."
            className="hero-in relative z-0 mx-auto aspect-[1024/1229] w-full max-w-full lg:h-full lg:w-[calc((100vh-72px-1rem)*0.8332)]"
            style={{ '--d': '300ms' }}
          >
            <div className="float-slow absolute inset-0">
              <div
                className="absolute will-change-transform [filter:drop-shadow(0_30px_36px_rgba(16,42,66,0.22))]"
                style={{
                  left: '0%',
                  top: '43.206%',
                  width: '53.711%',
                  transform:
                    'translate3d(calc((1 - var(--p)) * -47%), calc((1 - var(--p)) * 24%), 0) rotate(calc((1 - var(--p)) * -5deg))',
                }}
              >
                <img
                  src="/assets/img/hand-bare.webp"
                  alt=""
                  aria-hidden="true"
                  width="550"
                  height="639"
                  fetchPriority="high"
                  className="block w-full [mask-image:linear-gradient(to_right,transparent,#000_26%)]"
                />
              </div>
              <div
                className="absolute will-change-transform [filter:drop-shadow(0_30px_36px_rgba(16,42,66,0.22))]"
                style={{
                  left: '47.07%',
                  top: '4.801%',
                  width: '52.93%',
                  transform:
                    'translate3d(calc((1 - var(--p)) * 36%), calc((1 - var(--p)) * -26%), 0) rotate(calc((1 - var(--p)) * 5deg))',
                }}
              >
                <img
                  src="/assets/img/hand-glove.webp"
                  alt=""
                  aria-hidden="true"
                  width="542"
                  height="532"
                  fetchPriority="high"
                  className="block w-full [mask-image:linear-gradient(to_left,transparent,#000_24%)]"
                />
              </div>
              {/* éclat doré au moment du contact */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute h-[22%] w-[26%] rounded-full"
                style={{
                  left: '47.7%',
                  top: '42.6%',
                  background: 'radial-gradient(closest-side, rgba(185,145,101,0.55), rgba(185,145,101,0))',
                  opacity: 'clamp(0, calc((var(--p) - 0.82) * 5.5), 1)',
                  transform: 'translate(-50%, -50%) scale(calc(0.6 + var(--p) * 0.5))',
                }}
              />
            </div>
          </div>
          <p
            aria-hidden="true"
            className="pointer-events-none absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.28em] text-navy/55 lg:flex"
            style={{ opacity: 'clamp(0, calc(1 - var(--p, 0) * 5), 1)' }}
          >
            Faites défiler <ArrowDown size={14} />
          </p>
        </div>
      </div>
     </div>
     {/* espace de défilement pendant lequel le hero reste épinglé */}
     {!reduce && <div aria-hidden="true" className="hidden lg:block lg:h-[70vh]" />}
    </section>
  )
}
