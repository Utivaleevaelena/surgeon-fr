import { ArrowRight, Info, UtensilsCrossed } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { registration, event, contact } from '../data/site'

const euro = (n) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n)

export function Registration() {
  return (
    <section id="inscription" aria-labelledby="reg-title" className="relative overflow-hidden bg-gradient-to-b from-ivory via-white to-ice/60 py-20 lg:py-32">
      <img
        src="/assets/img/ongle-photo43-900.webp"
        srcSet="/assets/img/ongle-photo43-560.webp 560w, /assets/img/ongle-photo43-900.webp 900w, /assets/img/ongle-photo43-1086.webp 1086w"
        sizes="(min-width: 1280px) 26rem, 19rem"
        width="1086"
        height="815"
        alt="Photographie de l’extrémité d’un doigt : ongle et lit unguéal."
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute -left-3 top-10 rounded-2xl shadow-[0_30px_50px_-28px_rgba(16,42,66,0.55)] ring-1 ring-navy/10 hidden w-[19rem] -rotate-3 lg:block xl:-left-6 xl:w-[26rem]"
      />
      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
        <div className="text-center lg:pl-[22rem] lg:text-left">
          <Reveal><p className="eyebrow">Inscription · {event.dateLabel}</p></Reveal>
          <Reveal delay={80}><h2 id="reg-title" className="h-section mt-5">Réservez votre place</h2></Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-lg text-navy/75 lg:max-w-none">
              Participez à une journée consacrée à la formation, à l’innovation et au partage d’expérience en chirurgie de la main.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3 lg:ml-[10rem]">
          {registration.tariffs.map((t, i) => (
            <Reveal as="li" key={t.id} delay={i * 110}>
              <article className="flex h-full flex-col rounded-2xl bg-white p-7 shadow-[0_24px_44px_-30px_rgba(16,42,66,0.5)] ring-1 ring-navy/10 transition duration-500 hover:-translate-y-1.5">
                <p className="text-[0.6875rem] font-medium uppercase tracking-[0.2em] text-gold-deep sm:text-xs">Tarif</p>
                <h3 className="mt-2 font-serif text-[1.9rem] font-semibold leading-tight">{t.title}</h3>
                <p className="mt-5 font-serif text-[3rem] font-medium leading-none text-navy">{euro(t.price)}</p>
              </article>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={120} className="lg:ml-[10rem]">
          <div className="mt-6 rounded-2xl bg-white/70 p-6 ring-1 ring-navy/10">
            <p className="flex items-center gap-3 text-[0.95rem] font-medium">
              <UtensilsCrossed size={20} strokeWidth={1.4} className="text-gold-deep" aria-hidden="true" /> Repas
            </p>
            <ul className="mt-3 space-y-2 text-[0.92rem] text-navy/80">
              {registration.extras.map((x) => (
                <li key={x.title} className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span>
                    {x.title} <span className="text-muted">· {x.note}</span>
                  </span>
                  <span className="font-medium text-navy">{x.price == null ? 'À confirmer' : euro(x.price)}</span>
                </li>
              ))}
            </ul>
          </div>

          {registration.tariffNote && <p className="mt-4 text-[0.92rem] font-medium text-navy/80">{registration.tariffNote}</p>}
        </Reveal>

        {registration.open ? (
          <Reveal delay={80} className="mx-auto mt-12 max-w-[800px]">
            <h3 className="text-center font-serif text-[clamp(1.9rem,3.6vw,2.6rem)] font-semibold leading-tight">{registration.heading}</h3>
            <p className="mx-auto mt-3 max-w-xl text-center text-navy/75">{registration.lead}</p>
            {registration.embed.src && (
              <iframe
                src={registration.embed.src}
                allow={registration.embed.allow ?? undefined}
                title={registration.embed.title}
                loading="lazy"
                className="mt-8 block h-[1100px] min-h-[1100px] w-full rounded-2xl border-0 bg-white md:h-[900px] md:min-h-[900px]"
              />
            )}
            <p className="mt-5 text-center text-[0.9rem] text-navy/75">
              {registration.embed.src && <>{registration.fallback} </>}
              <a
                href={registration.helloAssoUrl}
                target="_blank"
                rel="noopener"
                className={registration.embed.src ? 'inline-flex min-h-11 items-center font-medium underline underline-offset-4 lg:min-h-0' : 'btn btn-gold'}
              >
                {registration.fallbackLink} {!registration.embed.src && <ArrowRight size={16} aria-hidden="true" />}
                <span className="sr-only">(s’ouvre dans un nouvel onglet)</span>
              </a>
            </p>
          </Reveal>
        ) : (
          <Reveal delay={80} className="mt-6 lg:ml-[10rem]">
            <p className="flex max-w-xl items-start gap-3 text-[0.9rem] text-navy/80">
              <Info size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
              <span>
                {registration.announcement} Renseignements par e-mail :
                <br />
                <a className="inline-flex min-h-11 items-center font-medium underline underline-offset-4 lg:min-h-0" href={`mailto:${contact.email}`}>{contact.email}</a>
              </span>
            </p>
          </Reveal>
        )}
      </div>
    </section>
  )
}
