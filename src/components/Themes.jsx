import { useState } from 'react'
import { ArrowRight, Box, ClipboardList, Cpu, Stethoscope, Info, Hourglass } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { Modal } from './ui'
import { themes, themesIntro, placeholderTheme, focusTopics } from '../data/site'
import { set, CUTOUT_WIDTHS } from '../data/img'

const icons = { cube: Box, plan: ClipboardList, chip: Cpu, clinic: Stethoscope }

function AnnouncedCard({ t, onOpen }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gold/40 bg-white/[0.04] transition duration-500 hover:-translate-y-1.5 hover:border-gold hover:bg-white/[0.07]">
      <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-navy-deep via-navy to-[#1b4263] xl:aspect-auto xl:min-h-[22rem] xl:flex-1">
        <img src="/assets/img/overlay-dark-560.webp" srcSet={set('overlay-dark', CUTOUT_WIDTHS)} sizes="(min-width: 1280px) 50vw, 100vw" width="900" height="1125" alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover opacity-70" />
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
        <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[0.6875rem] sm:text-xs font-medium uppercase tracking-[0.18em] text-white">Annoncé</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[0.6875rem] sm:text-xs font-medium uppercase tracking-[0.24em] text-gold">{t.category}</p>
        <h3 className="mt-3 font-serif text-[1.9rem] font-semibold leading-[1.1]">{t.title}</h3>
        <p className="mt-2 font-serif text-[1.25rem] text-gold">{t.speaker}</p>
        <p className="mt-3 text-[0.9rem] leading-relaxed text-white/70">{t.summary}</p>
        <button
          type="button"
          onClick={onOpen}
          className="mt-auto inline-flex items-center gap-2 self-start pt-6 text-[0.84rem] font-medium text-white transition hover:gap-3 hover:text-gold"
        >
          Lire l’annonce <ArrowRight size={15} />
        </button>
      </div>
    </article>
  )
}

function PlaceholderCard({ t }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-dashed border-white/20 bg-white/[0.02]">
      <div className="relative aspect-[16/10] overflow-hidden bg-navy-deep">
        <img src={`/assets/img/${t.image}-640.webp`} srcSet={set(t.image, [640, 960])} sizes="(min-width: 1280px) 22vw, (min-width: 768px) 44vw, 90vw" width="640" height="480" alt="" aria-hidden="true" loading="lazy" decoding="async" className="h-full w-full object-cover opacity-45 grayscale" />
        <span className="absolute inset-0 bg-navy/55 mix-blend-multiply" aria-hidden="true" />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[0.6875rem] sm:text-xs font-medium uppercase tracking-[0.18em] text-navy">
          <Hourglass size={12} aria-hidden="true" /> À annoncer
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-white/80 px-2.5 py-0.5 text-[0.6875rem] sm:text-xs font-medium uppercase tracking-[0.16em] text-navy/80">Visuel de démonstration</span>
      </div>
      <div className="p-6">
        <p className="text-[0.6875rem] sm:text-xs font-medium uppercase tracking-[0.24em] text-white/50">{placeholderTheme.category}</p>
        <h3 className="mt-3 font-serif text-[1.7rem] font-semibold leading-[1.1] text-white/90">{placeholderTheme.title}</h3>
        <p className="mt-3 text-[0.9rem] leading-relaxed text-white/60">{placeholderTheme.text}</p>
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

        <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {themes.map((t, i) => (
            <Reveal as="li" key={t.id} delay={i * 100} className={t.status === 'announced' ? 'md:col-span-2 xl:row-span-2' : ''}>
              {t.status === 'announced' ? <AnnouncedCard t={t} onOpen={() => setOpen(t.id)} /> : <PlaceholderCard t={t} />}
            </Reveal>
          ))}
        </ul>
        <p className="mt-8 flex items-center gap-3 text-[0.84rem] text-white/65">
          <Info size={18} className="shrink-0 text-gold" />
          Horaires et contenus détaillés à confirmer. Les thèmes seront complétés avec le programme définitif.
        </p>
      </div>

      <Modal open={!!current} onClose={() => setOpen(null)} label={current?.title ?? 'Thème'} tone="dark">
        {current && (
          <div className="p-7 sm:p-12">
            <p className="eyebrow">{current.category}</p>
            <h3 className="mt-4 pr-8 font-serif text-[2.4rem] font-semibold leading-[1.05]">{current.title}</h3>
            <p className="mt-3 font-serif text-[1.6rem] text-gold">{current.speaker}</p>
            <p className="mt-6 text-white/80">
              Une réflexion autour des possibilités offertes par la représentation anatomique tridimensionnelle et les outils de planification préopératoire appliqués à l’arthroplastie trapézo-métacarpienne.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {focusTopics.map((f) => {
                const I = icons[f.icon]
                return (
                  <li key={f.title} className="flex items-start gap-3 rounded-xl border border-white/12 bg-white/[0.04] p-4">
                    <I className="mt-0.5 shrink-0 text-gold" size={26} strokeWidth={1.2} />
                    <div>
                      <p className="text-[0.95rem] font-medium">{f.title}</p>
                      <p className="text-[0.8rem] text-white/60">{f.text}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
            <p className="mt-6 flex items-center gap-3 text-[0.84rem] text-white/70">
              <Info size={18} className="shrink-0 text-gold" /> Horaire et contenu détaillé à confirmer.
            </p>
          </div>
        )}
      </Modal>
    </section>
  )
}
