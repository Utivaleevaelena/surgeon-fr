import { Reveal } from '../hooks/useReveal'
import { GoldIcon } from './ui'
import { why } from '../data/site'
import { set, CUTOUT_WIDTHS } from '../data/img'
import { archiveById } from '../data/archives'

export default function Why() {
  return (
    <section aria-labelledby="why-title" className="on-dark relative overflow-hidden bg-navy py-20 text-white lg:py-28">
      <img
        src={archiveById['archive-hall-01'].thumb}
        srcSet={archiveById['archive-hall-01'].srcSet}
        sizes="100vw"
        width={archiveById['archive-hall-01'].width}
        height={archiveById['archive-hall-01'].height}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.22] mix-blend-luminosity grayscale"
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy via-navy/75 to-navy" aria-hidden="true" />
      <img
        src="/assets/img/hand-bones-900.webp"
        srcSet={set('hand-bones', CUTOUT_WIDTHS)}
        sizes="(min-width: 1024px) 30vw, 70vw"
        width="900"
        height="1125"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="fade-edges pointer-events-none absolute -left-24 top-1/2 hidden h-[130%] w-auto -translate-y-1/2 opacity-[0.09] mix-blend-screen lg:block"
      />
      <img
        src="/assets/img/hand-muscle-900.webp"
        srcSet={set('hand-muscle', CUTOUT_WIDTHS)}
        sizes="(min-width: 1024px) 30vw, 70vw"
        width="900"
        height="1125"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="fade-edges pointer-events-none absolute -right-24 top-1/2 hidden h-[130%] w-auto -translate-y-1/2 opacity-[0.09] mix-blend-screen lg:block"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal className="text-center">
          <p className="eyebrow justify-center">Pourquoi participer</p>
          <h2 id="why-title" className="h-section mx-auto mt-5 max-w-[42rem]">
            Une expérience entre science, pratique et rencontres
          </h2>
        </Reveal>
        <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {why.map((w, i) => (
            <Reveal
              as="li"
              key={w.title}
              delay={i * 100}
              className="text-center lg:px-8 lg:[&:not(:first-child)]:border-l lg:[&:not(:first-child)]:border-white/15"
            >
              <GoldIcon name={w.icon} size={54} className="mx-auto" />
              <h3 className="mt-5 font-serif text-[1.8rem] font-semibold">{w.title}</h3>
              <p className="mx-auto mt-3 max-w-[16rem] text-[0.92rem] leading-relaxed text-white/70">{w.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
