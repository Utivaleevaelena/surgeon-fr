import { Reveal } from '../hooks/useReveal'
import { GoldIcon, DemoBadge } from './ui'
import { highlights } from '../data/site'
import { set, PHOTO_WIDTHS, CUTOUT_WIDTHS } from '../data/img'

export default function About() {
  return (
    <section id="a-propos" aria-labelledby="about-title" className="relative overflow-hidden bg-ivory py-20 lg:py-32">
      <img
        src="/assets/img/hand-bones-900.webp"
        srcSet={set('hand-bones', CUTOUT_WIDTHS)}
        sizes="(min-width: 1024px) 30vw, 70vw"
        width="900"
        height="1125"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="fade-edges pointer-events-none absolute -right-20 top-6 hidden h-[110%] w-auto opacity-[0.10] lg:block"
      />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20 lg:px-12">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-[1.4rem] shadow-[0_40px_60px_-30px_rgba(16,42,66,0.45)]">
            <img
              src="/assets/img/surgeons-portrait-960.webp"
              srcSet={set('surgeons-portrait', PHOTO_WIDTHS)}
              sizes="(min-width:1024px) 45vw, 100vw"
              alt="Chirurgiens en bloc opératoire, équipés de loupes binoculaires"
              loading="lazy"
              width="1086"
              height="1448"
              className="aspect-[4/5] w-full object-cover transition duration-[1400ms] hover:scale-[1.03] lg:aspect-[4/4.6]"
            />
            <DemoBadge className="absolute bottom-4 left-4" />
          </div>
          <span className="absolute -bottom-5 -right-3 hidden h-28 w-28 rounded-full border border-gold/60 lg:block" aria-hidden="true" />
        </Reveal>

        <div>
          <Reveal><p className="eyebrow">À propos</p></Reveal>
          <Reveal delay={80}>
            <h2 id="about-title" className="h-section mt-5 max-w-[34rem]">
              Une journée d’excellence au cœur de la chirurgie de la main
            </h2>
          </Reveal>
          <Reveal delay={160}>
            <div className="mt-7 max-w-[36rem] space-y-4 text-[1.02rem] text-navy/80">
              <p>
                Les Journées de la Main de Strasbourg s’inscrivent dans une tradition de formation, de transmission des savoirs et d’échanges entre professionnels.
              </p>
              <p>
                À travers des présentations scientifiques, des discussions cliniques et des temps de rencontre, cette journée souhaite rapprocher l’expertise des enseignants des réalités de la pratique quotidienne.
              </p>
            </div>
          </Reveal>

          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {highlights.map((h, i) => (
              <Reveal as="li" key={h.title} delay={i * 90} className="text-center sm:text-left">
                <GoldIcon name={h.icon} size={46} className="mx-auto sm:mx-0" />
                <h3 className="mt-3 font-sans text-[0.95rem] font-medium leading-tight tracking-normal">{h.title}</h3>
                <p className="mt-1 text-[0.82rem] leading-snug text-muted">{h.text}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={200}>
            <blockquote className="mt-12 flex gap-4 border-t border-navy/10 pt-8">
              <span className="font-serif text-7xl leading-[0.6] text-gold" aria-hidden="true">“</span>
              <p className="font-serif text-[1.9rem] font-medium italic leading-[1.2] text-navy">
                Une ambition commune : apprendre, partager et progresser ensemble.
              </p>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
