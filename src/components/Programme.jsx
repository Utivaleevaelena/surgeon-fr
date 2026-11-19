import { useState } from 'react'
import { Plus, Info } from 'lucide-react'
import { Reveal, useInView } from '../hooks/useReveal'
import { GoldIcon, Modal } from './ui'
import { archiveById } from '../data/archives'
import { programme, contact } from '../data/site'
import { set, CUTOUT_WIDTHS } from '../data/img'

function Item({ s, i, open, onToggle, last }) {
  const [ref, seen] = useInView({ threshold: 0.4 })
  return (
    <li ref={ref} className="relative pl-[4.4rem] sm:pl-24">
      {!last && (
        <span
          aria-hidden="true"
          className={`absolute left-[1.55rem] top-14 w-px origin-top bg-gold transition-transform duration-[1400ms] sm:left-[2.15rem] ${seen ? 'scale-y-100' : 'scale-y-0'}`}
          style={{ height: 'calc(100% - 1rem)' }}
        />
      )}
      <span
        aria-hidden="true"
        className={`absolute left-0 top-1 grid h-[3.2rem] w-[3.2rem] place-items-center rounded-full border bg-ivory transition duration-700 sm:h-[4.4rem] sm:w-[4.4rem] ${
          seen || open ? 'border-gold shadow-[0_10px_24px_-10px_rgba(138,104,64,0.6)]' : 'border-navy/15'
        }`}
      >
        <GoldIcon name={s.icon} size={28} className="sm:!h-8 sm:!w-8" />
      </span>

      <div className="border-b border-navy/10 pb-5 pt-1">
        <h3>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={`prog-${i}`}
            onClick={onToggle}
            className="group flex w-full items-start justify-between gap-4 py-2 text-left"
          >
            <span>
              <span className="mb-1 block font-sans text-[0.6875rem] sm:text-xs font-medium uppercase tracking-[0.24em] text-gold-deep">
                {s.time} · {s.category}
              </span>
              <span className="block font-serif text-[1.55rem] font-semibold leading-tight text-navy transition-colors group-hover:text-gold-deep">
                {s.title}
              </span>
              <span className="mt-1 block font-sans text-[0.92rem] font-normal leading-snug text-muted">{s.summary}</span>
            </span>
            <Plus
              size={22}
              strokeWidth={1.3}
              className={`mt-2 shrink-0 text-gold-deep transition-transform duration-500 ${open ? 'rotate-[135deg]' : ''}`}
            />
          </button>
        </h3>
        <div
          id={`prog-${i}`}
          role="region"
          aria-label={s.title}
          className={`grid transition-all duration-500 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
        >
          <div className="overflow-hidden">
            {s.items && (
              <ul className="max-w-xl space-y-1.5 pt-2 text-[0.95rem] text-navy/80">
                {s.items.map((it) => (
                  <li key={it} className="flex gap-3">
                    <span className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            )}
            {s.detail && <p className="max-w-xl pt-2 text-[0.95rem] text-navy/80">{s.detail}</p>}
            {open && s.photo && (
              <figure className="mt-4 max-w-md">
                <div className="relative overflow-hidden rounded-xl ring-1 ring-navy/10">
                  <img
                    src={archiveById[s.photo].thumb}
                    srcSet={archiveById[s.photo].srcSet}
                    sizes="(min-width: 640px) 28rem, 80vw"
                    width={archiveById[s.photo].width}
                    height={archiveById[s.photo].height}
                    alt={archiveById[s.photo].caption}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: archiveById[s.photo].focal }}
                    className="aspect-[16/10] w-full object-cover [filter:saturate(0.94)_contrast(1.03)]"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-[#b99165]/10 mix-blend-soft-light" aria-hidden="true" />
                </div>
                <figcaption className="mt-2 text-[0.8rem] text-muted">Photo d’archives · {archiveById[s.photo].caption}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

export default function Programme() {
  const [openIdx, setOpenIdx] = useState(1)
  const [panel, setPanel] = useState(false)

  return (
    <section id="programme" aria-labelledby="prog-title" className="relative overflow-hidden bg-ivory py-20 lg:py-32">
      <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-12">
        <div>
          <Reveal><p className="eyebrow">Programme scientifique</p></Reveal>
          <Reveal delay={80}>
            <h2 id="prog-title" className="h-section mt-5 max-w-[34rem]">
              Une journée rythmée par la science et les échanges
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 flex max-w-xl items-start gap-3 rounded-lg bg-ice/70 px-4 py-3 text-[0.9rem] text-navy/85">
              <Info size={18} className="mt-0.5 shrink-0 text-gold-deep" />
              {programme.status}
            </p>
            {programme.note && (
              <p className="mt-3 flex max-w-xl items-start gap-3 rounded-lg border border-gold/50 bg-gold/10 px-4 py-3 text-[0.9rem] text-navy/90">
                <Info size={18} className="mt-0.5 shrink-0 text-gold-deep" />
                {programme.note}
              </p>
            )}
          </Reveal>

          <ol className="mt-12">
            {programme.sessions.map((s, i) => (
              <Item
                key={`${s.time}-${s.title}`}
                s={s}
                i={i}
                last={i === programme.sessions.length - 1}
                open={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
              />
            ))}
          </ol>

          <Reveal className="mt-10">
            <button type="button" className="btn btn-gold" onClick={() => setPanel(true)}>
              Posters et prix
            </button>
          </Reveal>
        </div>

        <Reveal className="relative hidden lg:block">
          <div className="sticky top-28">
            <div className="relative overflow-hidden rounded-[1.4rem] bg-gradient-to-b from-ice via-white to-ivory p-10 shadow-[0_40px_60px_-34px_rgba(16,42,66,0.4)] ring-1 ring-navy/5">
              <img
                src="/assets/img/hand-bones-900.webp"
        srcSet={set('hand-bones', CUTOUT_WIDTHS)}
        sizes="(min-width: 1024px) 28vw, 70vw"
        width="900"
        height="1125"
                alt="Illustration anatomique d’une main en transparence"
                loading="lazy"
                className="fade-edges float-slow mx-auto max-h-[34rem] w-auto"
              />
              <p className="mt-4 text-center text-[0.6875rem] sm:text-xs font-medium uppercase tracking-[0.28em] text-gold-deep">
                Anatomie · Technique · Innovation
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      <Modal open={panel} onClose={() => setPanel(false)} label="Posters et prix">
        <div className="p-8 sm:p-12">
          <p className="eyebrow pr-12">Posters et prix</p>
          <h3 className="mt-4 font-serif text-4xl font-semibold leading-tight">Présenter un poster</h3>
          <p className="mt-5 text-navy/80">
            Une session posters accompagne les pauses café et les stands. Le prix du meilleur poster est remis par l’APREMS (14h – 15h) et le prix de la meilleure dissection (1 500 €) en fin de journée.
          </p>
          <p className="mt-3 rounded-lg border border-gold/50 bg-gold/10 px-4 py-3 text-[0.92rem] text-navy">
            Envoi des abstracts ({contact.posterMaxWords} mots maximum) à{' '}
            <a className="font-medium underline underline-offset-4" href={`mailto:${contact.email}`}>{contact.email}</a>{' '}
            avant le {contact.posterDeadline}.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#inscription" className="btn btn-navy" onClick={() => setPanel(false)}>Voir les tarifs</a>
            <button type="button" className="btn btn-outline" onClick={() => setPanel(false)}>Fermer</button>
          </div>
        </div>
      </Modal>
    </section>
  )
}
