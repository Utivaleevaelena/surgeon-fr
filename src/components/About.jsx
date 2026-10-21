import { Reveal } from '../hooks/useReveal'
import { GoldIcon } from './ui'
import { highlights, organizers } from '../data/site'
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
        <Reveal className="relative mx-auto w-full max-w-[28rem] lg:max-w-none">
          <figure>
            <div className="relative overflow-hidden rounded-[1.2rem] bg-[#e4e1cc] shadow-[0_40px_60px_-30px_rgba(16,42,66,0.45)]">
              <img
                src="/assets/img/affiche-960.webp"
                srcSet={set('affiche', [640, 960, 1413])}
                sizes="(min-width:1024px) 40vw, 90vw"
                alt="Affiche officielle de la 6ᵉ journée de la Main de Strasbourg : deux chirurgiens autour d’une dissection de main, thème « Ongle – Planification préopératoire », 8 octobre 2027, Institut d’Anatomie de Strasbourg"
                loading="lazy"
                width="1413"
                height="2000"
                className="block h-auto w-full"
              />
            </div>
            <figcaption className="mt-3 text-[0.8rem] text-muted">Affiche officielle de la 6ᵉ journée · {organizers.posterCredit}</figcaption>
          </figure>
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
                La 6ᵉ journée de la Main de Strasbourg (JMS) aura lieu le 8 octobre 2027 à l’Institut d’Anatomie de l’Université de Strasbourg. Le prix du meilleur poster, de la meilleure dissection et la visite de la cave historique des Hôpitaux Universitaires de Strasbourg seront reconduits.
              </p>
              <p>
                Ce cours sur membres cadavériques s’annonce riche en apprentissages et en échanges entre les experts et les apprenants. Cette année, les futurs chirurgiens de la main pourront s’approprier la chirurgie complexe de l’appareil unguéal et les innovations en matière de planification préopératoire.
              </p>
              <p>
                En alliant théorie et pratique, cette journée permet de se préparer au mieux au métier de chirurgien de la main.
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
