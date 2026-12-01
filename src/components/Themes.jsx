import { useState } from 'react'
import { ArrowRight, Info, Clock } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { Modal, DemoBadge } from './ui'
import { set, CUTOUT_WIDTHS } from '../data/img'
import { archiveById } from '../data/archives'
import { themes, themesIntro } from '../data/site'

function ThemeCard({ t, onOpen }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/40 bg-white/[0.04] transition duration-500 hover:-translate-y-1.5 hover:border-gold hover:bg-white/[0.07]">
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-navy-deep via-navy to-[#1b4263]">
        {t.illustration ? (
          <>
            <img
              src={`/assets/img/${t.illustration.name}-960.webp`}
              srcSet={`/assets/img/${t.illustration.name}-640.webp 640w, /assets/img/${t.illustration.name}-960.webp 960w, /assets/img/${t.illustration.name}-${t.illustration.width}.webp ${t.illustration.width}w`}
              sizes="(min-width: 1280px) 40vw, (min-width: 768px) 45vw, 90vw"
              width={t.illustration.width}
              height={t.illustration.height}
              alt={t.illustration.alt}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: t.illustration.focal }}
              className="h-full w-full object-cover transition duration-[1400ms] group-hover:scale-[1.05]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-deep/65 via-navy/5 to-transparent" aria-hidden="true" />
          </>
        ) : t.cutout ? (
          <>
            <img
              src="/assets/img/overlay-dark-560.webp"
              srcSet={set('overlay-dark', CUTOUT_WIDTHS)}
              sizes="(min-width: 1280px) 50vw, 100vw"
              width="900"
              height="1125"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-70"
            />
            <img
              src={`/assets/img/${t.cutout}-900.webp`}
              srcSet={set(t.cutout, CUTOUT_WIDTHS)}
              sizes="(min-width: 1280px) 26vw, (min-width: 768px) 40vw, 80vw"
              alt="Illustration anatomique 3D de la base du pouce et de l’articulation trapézo-métacarpienne"
              loading="lazy"
              width="900"
              height="1125"
              className="fade-edges absolute right-[8%] top-0 h-full w-auto object-contain transition duration-[1400ms] group-hover:scale-[1.05]"
            />
          </>
        ) : t.archive ? (
          <>
            <img
              src={archiveById[t.archive].thumb}
              srcSet={archiveById[t.archive].srcSet}
              sizes="(min-width: 1280px) 40vw, (min-width: 768px) 45vw, 90vw"
              width={archiveById[t.archive].width}
              height={archiveById[t.archive].height}
              alt={archiveById[t.archive].caption}
              loading="lazy"
              decoding="async"
              style={{ objectPosition: archiveById[t.archive].focal }}
              className="h-full w-full object-cover [filter:saturate(0.92)_contrast(1.03)] transition duration-[1400ms] group-hover:scale-[1.05]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-deep/75 via-navy/15 to-transparent" aria-hidden="true" />
            <span className="absolute bottom-3 right-3 rounded-full bg-white/80 px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.16em] text-navy/80 backdrop-blur sm:text-xs">
              Photo d’archives
            </span>
          </>
        ) : (
          <>
            <img
              src={`/assets/img/${t.image}-640.webp`}
              srcSet={set(t.image, [640, 960])}
              sizes="(min-width: 1280px) 40vw, (min-width: 768px) 45vw, 90vw"
              width="640"
              height="480"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover opacity-80 transition duration-[1400ms] group-hover:scale-[1.05]"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-navy/10 to-transparent" aria-hidden="true" />
            <DemoBadge className="absolute bottom-3 right-3 !bg-white/80" />
          </>
        )}
        <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-white sm:text-xs">
          {t.badge}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-gold sm:text-xs">{t.category}</p>
        <h3 className="mt-3 font-serif text-[1.7rem] font-semibold leading-[1.1]">{t.title}</h3>
        {t.time && (
          <p className="mt-2 inline-flex items-center gap-2 text-[0.9rem] text-white/80">
            <Clock size={15} className="text-gold" aria-hidden="true" /> {t.time}
          </p>
        )}
        <p className="mt-3 text-[0.9rem] leading-relaxed text-white/70">{t.summary}</p>
        <button
          type="button"
          onClick={onOpen}
          className="mt-auto inline-flex min-h-11 items-center gap-2 self-start pt-4 text-[0.84rem] font-medium text-white transition hover:gap-3 hover:text-gold"
        >
          Lire l’annonce <ArrowRight size={15} />
        </button>
      </div>
    </article>
  )
}

export default function Themes() {
  const [open, setOpen] = useState(null)
  const current = themes.find((t) => t.id === open)

  return (
    <section id="themes" aria-labelledby="themes-title" className="on-dark relative overflow-hidden bg-navy py-20 text-white lg:py-32">
      <img
        src="/assets/img/overlay-dark-900.webp"
        srcSet={set('overlay-dark', CUTOUT_WIDTHS)}
        sizes="60vw"
        width="900"
        height="1125"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -right-40 top-1/2 h-[140%] w-auto -translate-y-1/2 opacity-30"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal><p className="eyebrow">Thèmes · Interventions</p></Reveal>
        <Reveal delay={80}>
          <h2 id="themes-title" className="h-section mt-5 max-w-[40rem]">{themesIntro.title}</h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-5 max-w-2xl text-[1.02rem] text-white/75">{themesIntro.text}</p>
        </Reveal>

        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {themes.map((t, i) => (
            <Reveal as="li" key={t.id} delay={i * 100} className={i === themes.length - 1 && themes.length % 2 === 1 ? 'md:col-span-2' : ''}>
              <ThemeCard t={t} onOpen={() => setOpen(t.id)} />
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 flex items-center gap-3 text-[0.84rem] text-white/65">
          <Info size={18} className="shrink-0 text-gold" />
          Programme version 3, susceptible de modifications. Les photos marquées « Photo d’archives » proviennent d’éditions précédentes ; seul le visuel de la carte « L’ongle » est une illustration de démonstration.
        </p>
      </div>

      <Modal open={!!current} onClose={() => setOpen(null)} label={current?.title ?? 'Thème'} tone="dark">
        {current && (
          <div className="p-7 sm:p-12">
            <p className="eyebrow pr-12">{current.badge} · {current.category}</p>
            <h3 className="mt-4 pr-8 font-serif text-[2.2rem] font-semibold leading-[1.05]">{current.title}</h3>
            {current.time && <p className="mt-3 text-gold">{current.time}</p>}
            {current.intro && <p className="mt-6 text-white/80">{current.intro}</p>}
            <ul className="mt-6 space-y-3">
              {current.items.map((it) => (
                <li key={it.t} className="rounded-xl border border-white/12 bg-white/[0.04] p-4">
                  <p className="text-[0.95rem] font-medium leading-snug">{it.t}</p>
                  {it.who && <p className="mt-1 text-[0.85rem] text-gold">{it.who}</p>}
                </li>
              ))}
            </ul>
            {current.note && (
              <p className="mt-6 flex items-start gap-3 text-[0.88rem] text-white/75">
                <Info size={18} className="mt-0.5 shrink-0 text-gold" /> {current.note}
              </p>
            )}
          </div>
        )}
      </Modal>
    </section>
  )
}
