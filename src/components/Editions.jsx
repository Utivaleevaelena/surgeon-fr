import { useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { Modal, DemoBadge } from './ui'
import { editions } from '../data/site'
import { set, CUTOUT_WIDTHS } from '../data/img'

function Lightbox({ edition, index, setIndex, onClose }) {
  const imgs = edition?.images ?? []
  const next = () => setIndex((index + 1) % imgs.length)
  const prev = () => setIndex((index - 1 + imgs.length) % imgs.length)

  useEffect(() => {
    if (!edition) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }) // eslint-disable-line

  return (
    <Modal open={!!edition} onClose={onClose} label="Galerie photo" tone="dark" wide overlayClose>
      {edition && (
        <figure className="relative">
          <img
            src={imgs[index].src}
            srcSet={imgs[index].srcSet}
            sizes="(min-width: 1024px) 960px, 100vw"
            width="1448"
            height="1086"
            alt={imgs[index].alt}
            className="max-h-[72vh] w-full bg-navy-deep object-contain"
          />
          <button
            type="button"
            onClick={prev}
            aria-label="Image précédente"
            className="absolute left-3 top-[40%] grid h-12 w-12 place-items-center rounded-full bg-navy/70 text-white shadow-lg ring-1 ring-white/30 backdrop-blur-md transition hover:scale-105 hover:bg-navy/90"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Image suivante"
            className="absolute right-3 top-[40%] grid h-12 w-12 place-items-center rounded-full bg-navy/70 text-white shadow-lg ring-1 ring-white/30 backdrop-blur-md transition hover:scale-105 hover:bg-navy/90"
          >
            <ChevronRight />
          </button>
          <figcaption className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
            <span>
              <span className="font-serif text-2xl font-semibold">{edition.year} — {edition.title}</span>
              <span className="mt-1 block text-sm text-white/70">{imgs[index].alt}</span>
            </span>
            <span className="flex items-center gap-4 text-sm text-white/70">
              <DemoBadge>Visuel de démonstration</DemoBadge>
              {index + 1} / {imgs.length}
            </span>
          </figcaption>
        </figure>
      )}
    </Modal>
  )
}

export default function Editions() {
  const [sel, setSel] = useState(null) // { e, i }

  return (
    <section id="editions" aria-labelledby="ed-title" className="relative overflow-hidden bg-ivory py-20 lg:py-32">
      <img
        src="/assets/img/hand-bones-900.webp"
        srcSet={set('hand-bones', CUTOUT_WIDTHS)}
        sizes="(min-width: 1024px) 30vw, 70vw"
        width="900"
        height="1125"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="fade-edges pointer-events-none absolute -top-10 right-0 hidden h-[28rem] w-auto opacity-[0.14] lg:block"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal><p className="eyebrow">Éditions précédentes</p></Reveal>
        <Reveal delay={80}>
          <h2 id="ed-title" className="h-section mt-5">Retour en images</h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-5 max-w-2xl text-navy/75">
            Découvrez les précédentes rencontres consacrées à la chirurgie de la main à Strasbourg : conférences, formations, ateliers et échanges entre professionnels.
          </p>
        </Reveal>

        <ul className="mt-12 grid gap-8 lg:grid-cols-3">
          {editions.map((e, ei) => (
            <Reveal as="li" key={e.year} delay={ei * 110}>
              <article className="flex h-full flex-col rounded-2xl bg-white p-4 shadow-[0_24px_44px_-30px_rgba(16,42,66,0.5)] ring-1 ring-navy/5">
                <div className="grid h-60 grid-cols-3 grid-rows-2 gap-2 sm:h-72">
                  {e.images.map((im, ii) => (
                    <button
                      key={im.src}
                      type="button"
                      onClick={() => setSel({ e, i: ii })}
                      aria-label={`Agrandir : ${im.alt}`}
                      className={`group relative overflow-hidden rounded-lg ${ii === 0 ? 'col-span-2 row-span-2' : ''}`}
                    >
                      <img
                        src={im.thumb}
                        srcSet={im.thumbSet}
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 66vw"
                        alt=""
                        loading="lazy"
                        width="640"
                        height="480"
                        className="h-full w-full object-cover transition duration-[1000ms] group-hover:scale-[1.07]"
                      />
                      <span className="absolute inset-0 bg-navy/0 transition group-hover:bg-navy/20" aria-hidden="true" />
                    </button>
                  ))}
                </div>
                <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
                  <p className="font-serif text-5xl font-semibold leading-none text-gold-deep">{e.year}</p>
                  <h3 className="mt-3 font-serif text-[1.55rem] font-semibold leading-tight">{e.title}</h3>
                  <p className="mt-1 text-[0.8rem] font-medium uppercase tracking-[0.16em] text-muted">{e.date}</p>
                  <p className="mt-3 text-[0.92rem] leading-snug text-navy/75">{e.text}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                    <button
                      type="button"
                      onClick={() => setSel({ e, i: 0 })}
                      className="inline-flex min-h-11 items-center gap-2 text-[0.84rem] font-medium text-navy transition hover:gap-3 hover:text-gold-deep lg:min-h-0"
                    >
                      Ouvrir la galerie <ArrowRight size={15} />
                    </button>
                    <a
                      href={e.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 text-[0.76rem] text-muted underline-offset-4 hover:text-navy hover:underline lg:min-h-0"
                    >
                      Source <ExternalLink size={13} />
                      <span className="sr-only">(s’ouvre dans un nouvel onglet)</span>
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-center text-[0.8rem] text-muted">
          Visuels de démonstration — à remplacer par les photographies d’archives autorisées par les organisateurs.
        </p>
      </div>

      <Lightbox
        edition={sel?.e}
        index={sel?.i ?? 0}
        setIndex={(i) => setSel((s) => ({ ...s, i }))}
        onClose={() => setSel(null)}
      />
    </section>
  )
}
