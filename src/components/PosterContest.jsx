import { ArrowRight } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { posterContest as c } from '../data/site'

const mailto = `mailto:${c.email}?subject=${encodeURIComponent(c.subject)}`
const SRCSET =
  '/assets/img/poster-concours-640.webp 640w, /assets/img/poster-concours-960.webp 960w, /assets/img/poster-concours-1671.webp 1671w'

export default function PosterContest() {
  return (
    <section
      id="posters"
      aria-labelledby="posters-title"
      className="relative overflow-hidden bg-[#f8f6f2] py-16 sm:py-20 lg:py-0"
    >
      {/* Silhouette de la cathédrale, très discrète */}
      <img
        src="/assets/img/city-cathedral-960.webp"
        srcSet="/assets/img/city-cathedral-640.webp 640w, /assets/img/city-cathedral-960.webp 960w"
        sizes="60vw"
        width="1600"
        height="900"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -left-10 bottom-0 hidden h-[70%] w-auto opacity-[0.10] grayscale [mask-image:linear-gradient(to_top,black,transparent_90%),linear-gradient(to_right,black_40%,transparent)] [mask-composite:intersect] [-webkit-mask-composite:source-in] lg:block"
      />
      {/* Arcs et lignes fines, comme sur l’écran d’accueil */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 600"
        className="pointer-events-none absolute left-[26%] top-1/2 hidden h-[118%] w-auto -translate-y-1/2 opacity-40 lg:block"
        fill="none"
        stroke="#8fb3d6"
        strokeWidth="1"
      >
        <circle cx="300" cy="300" r="280" strokeOpacity=".28" strokeDasharray="2 7" />
        <circle cx="300" cy="300" r="205" strokeOpacity=".32" />
        <path d="M20 300 H580" strokeOpacity=".16" />
        <circle cx="300" cy="300" r="4" fill="#a77d4b" stroke="none" fillOpacity=".5" />
      </svg>

      <div className="relative mx-auto flex max-w-[1440px] flex-col px-5 sm:px-8 lg:block lg:min-h-[38rem] lg:px-12">
        {/* Illustration : un seul ensemble avec le texte, fondu vers le fond clair */}
        <div className="poster-art relative -mx-5 mt-10 aspect-[5/4] sm:-mx-8 sm:aspect-[16/9] lg:absolute lg:right-0 lg:top-1/2 lg:mx-0 lg:mt-0 lg:aspect-[1671/941] lg:w-[72%] lg:-translate-y-1/2 2xl:-right-[max(0px,calc((100vw-1440px)/2))]">
          <img
            src="/assets/img/poster-concours-960.webp"
            srcSet={SRCSET}
            sizes="(min-width: 1024px) 72vw, 100vw"
            width="1671"
            height="941"
            alt={c.imageAlt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[100%_50%] sm:object-center lg:object-center"
          />
          {/* Étroit : le bouton reste sur l’illustration, le texte monte au-dessus */}
          <a
            href={mailto}
            className="btn absolute bottom-5 left-5 z-10 !bg-[#103456] !text-white shadow-[0_14px_30px_-12px_rgba(11,35,65,0.7)] hover:!bg-[#0b2341] sm:bottom-6 sm:left-8 lg:hidden"
          >
            {c.button} <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="relative z-10 order-first max-w-[40rem] py-2 lg:py-24">
          <Reveal>
            <p className="eyebrow">{c.eyebrow}</p>
          </Reveal>
          <Reveal delay={80}>
            <h2
              id="posters-title"
              className="mt-6 font-serif text-[clamp(2.6rem,7vw,4.4rem)] lg:text-[clamp(3rem,4.9vw,4.4rem)] font-semibold leading-[0.98] tracking-[-0.015em] text-[#0b2341]"
            >
              {c.titleLine1}
              <span className="block text-[#a77d4b]">{c.titleLine2}</span>
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <span className="mt-7 block h-px w-14 bg-[#a77d4b]/70" aria-hidden="true" />
            <p className="mt-6 max-w-[28rem] font-serif text-[clamp(1.35rem,2.6vw,1.75rem)] font-medium leading-[1.25] text-[#0b2341]">
              {c.lead}
            </p>
            <p className="mt-5 max-w-[28rem] text-[1.02rem] leading-relaxed text-[#0b2341]/80">{c.text}</p>
          </Reveal>
          <Reveal delay={220}>
            <p className="mt-9 text-[0.95rem] text-[#0b2341]/80 [text-wrap:balance]">{c.emailLabel}</p>
            <a
              href={mailto}
              className="mt-1 inline-flex min-h-11 items-center break-all text-[clamp(1.05rem,3.6vw,1.45rem)] font-medium text-[#0b2341] underline decoration-[#a77d4b]/60 underline-offset-[6px] transition hover:decoration-[#a77d4b]"
            >
              {c.email}
            </a>
            {c.deadline && <p className="mt-3 text-[0.95rem] font-medium text-[#0b2341]">{c.deadline}</p>}
            <div className="mt-6 hidden lg:block">
              <a href={mailto} className="btn !bg-[#103456] !text-white hover:!bg-[#0b2341]">
                {c.button} <ArrowRight size={18} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
