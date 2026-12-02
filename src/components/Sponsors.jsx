import { ArrowRight } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { sponsors } from '../data/site'

const bgMask = {
  WebkitMaskImage: 'radial-gradient(ellipse 60% 62% at 58% 42%, #000 20%, transparent 78%)',
  maskImage: 'radial-gradient(ellipse 60% 62% at 58% 42%, #000 20%, transparent 78%)',
}

export default function Sponsors() {
  const href = `mailto:${sponsors.contactEmail}?subject=${encodeURIComponent(sponsors.subject)}`
  return (
    <section id="partenaires" aria-labelledby="sp-title" className="relative overflow-hidden bg-ivory py-20 lg:py-28">
      {/* Décor : Strasbourg en second plan, lignes techniques, anatomie de la main */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src="/assets/img/sponsors-strasbourg.webp"
          width="1672"
          height="941"
          alt=""
          loading="lazy"
          decoding="async"
          style={bgMask}
          className="absolute right-[6%] top-0 hidden h-[80%] w-[62%] object-cover object-[30%_50%] opacity-[0.3] md:block"
        />
        <img
          src="/assets/img/sponsors-lines.webp"
          width="900"
          height="900"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute -right-20 -top-16 hidden w-[36rem] opacity-70 mix-blend-multiply lg:block"
        />
        <img
          src="/assets/img/sponsors-hand.webp"
          width="900"
          height="1125"
          alt=""
          loading="lazy"
          decoding="async"
          className="fade-edges absolute -right-10 top-2 hidden w-[20rem] opacity-90 lg:block xl:right-4 xl:w-[24rem]"
        />
      </div>

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-xl">
          <Reveal>
            <p className="eyebrow">{sponsors.eyebrow}</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="sp-title" className="h-section mt-5 text-[clamp(2.3rem,6vw,4.4rem)]">
              Sponsors <span className="text-gold-deep">&amp;</span> partenaires
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 text-[1.02rem] leading-relaxed text-navy/80">{sponsors.lead}</p>
            <span className="mt-6 block h-px w-14 bg-gold" aria-hidden="true" />
          </Reveal>
        </div>

        <ul className="mt-14 flex flex-wrap justify-center gap-4 lg:mt-20">
          {sponsors.items.map((it, i) => (
            <Reveal
              as="li"
              key={it.id}
              delay={i * 70}
              className="flex h-[6.75rem] basis-[calc(50%-0.5rem)] items-center justify-center rounded-[1.1rem] border border-gold/30 bg-white px-5 sm:h-32 sm:basis-[calc(33.333%-0.7rem)] sm:px-7 xl:basis-[calc(20%-0.8rem)]"
            >
              <img
                src={`/assets/img/sponsors/${it.file}.webp`}
                width={it.w}
                height={it.h}
                alt={it.name}
                loading="lazy"
                decoding="async"
                style={{ width: `${it.width}%` }}
                className="h-auto max-h-full object-contain"
              />
            </Reveal>
          ))}
        </ul>

        <Reveal delay={120}>
          <a href={href} className="btn btn-navy mt-10 w-full sm:w-auto">
            {sponsors.button} <ArrowRight size={16} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
