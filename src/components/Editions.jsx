import { useEffect, useState } from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink, BookOpen } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { Modal } from './ui'
import { set, CUTOUT_WIDTHS } from '../data/img'
import { archiveById } from '../data/archives'
import { editions, archiveGallery } from '../data/site'

// Ordre d’affichage et du lightbox : deux photos mises en avant, puis la mosaïque.
const FEATURED = ['archive-workshop-03', 'archive-conference-01']
const REST = [
  'archive-venue-01',
  'archive-cave-01',
  'archive-workshop-01',
  'archive-presentation-01',
  'archive-hall-01',
  'archive-venue-03',
  'archive-workshop-02',
  'archive-stand-01',
  'archive-venue-02',
  'archive-presentation-02',
]
const ORDER = [...FEATURED, ...REST].map((id) => archiveById[id])

function Lightbox({ index, setIndex, onClose }) {
  const open = index !== null
  const p = open ? ORDER[index] : null
  const next = () => setIndex((index + 1) % ORDER.length)
  const prev = () => setIndex((index - 1 + ORDER.length) % ORDER.length)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }) // eslint-disable-line

  return (
    <Modal open={open} onClose={onClose} label="Galerie photo — archives" tone="dark" wide overlayClose>
      {p && (
        <figure className="relative">
          <div className="grid max-h-[72vh] place-items-center bg-navy-deep">
            <img
              src={p.src}
              srcSet={p.srcSet}
              sizes="(min-width: 1024px) 960px, 100vw"
              width={p.width}
              height={p.height}
              alt={p.caption}
              decoding="async"
              className="max-h-[72vh] w-auto max-w-full object-contain"
            />
          </div>
          <button
            type="button"
            onClick={prev}
            aria-label="Photo précédente"
            className="absolute left-3 top-[40%] grid h-12 w-12 place-items-center rounded-full bg-navy/70 text-white shadow-lg ring-1 ring-white/30 backdrop-blur-md transition hover:scale-105 hover:bg-navy/90"
          >
            <ChevronLeft />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Photo suivante"
            className="absolute right-3 top-[40%] grid h-12 w-12 place-items-center rounded-full bg-navy/70 text-white shadow-lg ring-1 ring-white/30 backdrop-blur-md transition hover:scale-105 hover:bg-navy/90"
          >
            <ChevronRight />
          </button>
          <figcaption className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
            <span>
              <span className="block font-serif text-2xl font-semibold">Archives des éditions précédentes</span>
              <span className="mt-1 block text-sm text-white/75">{p.caption}</span>
            </span>
            <span className="text-sm text-white/70" aria-live="polite">
              {index + 1} / {ORDER.length}
            </span>
          </figcaption>
        </figure>
      )}
    </Modal>
  )
}

function Photo({ p, index, onOpen, sizes, className = '', fill = false }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`Agrandir la photo : ${p.caption}`}
      className={`group relative block w-full overflow-hidden rounded-xl bg-[#e9e3d8] text-left ring-1 ring-navy/10 ${className}`}
    >
      <img
        src={p.thumb}
        srcSet={p.srcSet}
        sizes={sizes}
        width={p.width}
        height={p.height}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ objectPosition: p.focal }}
        className={`block w-full transition duration-[1200ms] [filter:saturate(0.94)_contrast(1.03)] group-hover:scale-[1.04] ${fill ? 'absolute inset-0 h-full object-cover' : 'h-auto'}`}
      />
      {/* teinte douce commune pour unifier l’ensemble des archives */}
      <span className="pointer-events-none absolute inset-0 bg-[#b99165]/10 mix-blend-soft-light" aria-hidden="true" />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/0 to-transparent opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 p-3 text-[0.8rem] leading-snug text-white opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        {p.caption}
      </span>
    </button>
  )
}

function Bilan({ b, open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} label={b.title} wide overlayClose>
      <div className="p-6 pt-14 sm:p-10 sm:pt-16">
        <p className="eyebrow">{b.meta}</p>
        <h3 className="mt-3 font-serif text-[clamp(1.8rem,3.4vw,2.6rem)] font-semibold leading-tight">{b.title}</h3>
        <ul className="mt-6 space-y-3">
          {b.points.map((t) => (
            <li key={t} className="flex gap-3 text-[0.98rem] leading-snug text-navy/85">
              <span className="mt-2.5 h-px w-5 shrink-0 bg-gold" aria-hidden="true" /> {t}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[0.95rem] font-medium text-navy">{b.next}</p>

        <p className="eyebrow mt-10">{b.pagesLabel}</p>
        <div className="mt-4 grid gap-5 md:grid-cols-2">
          {b.pages.map((pg, i) => (
            <a
              key={pg.src}
              href={pg.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ouvrir la page ${i + 1} de l’article en grand (nouvel onglet)`}
              className="block overflow-hidden rounded-xl bg-white shadow-[0_20px_36px_-24px_rgba(16,42,66,0.5)] ring-1 ring-navy/10"
            >
              <img src={pg.src} width={pg.width} height={pg.height} alt={pg.alt} loading="lazy" decoding="async" className="block h-auto w-full" />
            </a>
          ))}
        </div>
        <p className="mt-5 text-[0.82rem] text-muted">
          Source : {b.source}.
          {b.url && (
            <>
              {' '}
              <a href={b.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-navy">
                Lire l’article d’origine
              </a>
            </>
          )}
        </p>
      </div>
    </Modal>
  )
}

export default function Editions() {
  const [open, setOpen] = useState(null)
  const [bilanOpen, setBilanOpen] = useState(false)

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

        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {editions.map((e, i) => (
            <Reveal as="li" key={e.year} delay={i * 110}>
              <article className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-[0_24px_44px_-30px_rgba(16,42,66,0.5)] ring-1 ring-navy/5">
                <p className="font-serif text-6xl font-semibold leading-none text-gold-deep">{e.year}</p>
                <span className="mt-5 block h-px w-12 bg-gold/70" aria-hidden="true" />
                <h3 className="mt-5 font-serif text-[1.65rem] font-semibold leading-tight">{e.title}</h3>
                <p className="mt-1 text-[0.8rem] font-medium uppercase tracking-[0.16em] text-muted">{e.date}</p>
                <p className="mt-3 text-[0.92rem] leading-snug text-navy/75">{e.text}</p>
                {e.bilan && (
                  <button type="button" onClick={() => setBilanOpen(true)} className="btn btn-navy mt-5 self-start">
                    <BookOpen size={16} aria-hidden="true" /> {e.bilan.button}
                  </button>
                )}
                <a
                  href={e.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-4 text-[0.8rem] text-muted underline-offset-4 hover:text-navy hover:underline lg:min-h-0"
                >
                  Source <ExternalLink size={13} />
                  <span className="sr-only">(s’ouvre dans un nouvel onglet)</span>
                </a>
              </article>
            </Reveal>
          ))}
        </ul>

        {/* Archives : années non confirmées, donc galerie commune */}
        <div className="mt-20">
          <Reveal><p className="eyebrow">Archives</p></Reveal>
          <Reveal delay={80}>
            <h3 className="mt-4 max-w-3xl font-serif text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.1]">{archiveGallery.title}</h3>
          </Reveal>

          <div className="mt-10 grid gap-4 lg:grid-cols-[1.55fr_1fr]">
            <Reveal>
              <Photo p={ORDER[0]} index={0} onOpen={setOpen} sizes="(min-width: 1024px) 55vw, 100vw" fill className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[26rem]" />
            </Reveal>
            <Reveal delay={100}>
              <Photo p={ORDER[1]} index={1} onOpen={setOpen} sizes="(min-width: 1024px) 35vw, 100vw" fill className="aspect-[4/5] lg:aspect-auto lg:h-full" />
            </Reveal>
          </div>

          <ul className="mt-4 columns-2 gap-4 md:columns-3 lg:columns-4 [&>li]:mb-4 [&>li]:break-inside-avoid">
            {REST.map((id, i) => (
              <Reveal as="li" key={id} delay={(i % 4) * 70}>
                <Photo p={archiveById[id]} index={i + FEATURED.length} onOpen={setOpen} sizes="(min-width: 1024px) 22vw, (min-width: 768px) 31vw, 48vw" />
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 inline-flex items-center gap-2 text-[0.84rem] text-muted">
            <ArrowRight size={14} className="text-gold-deep" aria-hidden="true" />
            Photographies d’archives fournies par les organisateurs, sans lien avec le programme 2027.
          </p>
        </div>
      </div>

      <Bilan b={editions[0].bilan} open={bilanOpen} onClose={() => setBilanOpen(false)} />
      <Lightbox index={open} setIndex={setOpen} onClose={() => setOpen(null)} />
    </section>
  )
}
