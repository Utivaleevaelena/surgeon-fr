import { useState } from 'react'
import { Modal } from './ui'
import { Monogram } from './Header'
import { event, legalLinks, contact, organizers, registration, association } from '../data/site'
import { set, PHOTO_WIDTHS } from '../data/img'

const shortcuts = [
  { id: 'programme', label: 'Programme' },
  { id: 'intervenants', label: 'Intervenants' },
  { id: 'inscription', label: 'Inscription' },
  { id: 'informations', label: 'Informations pratiques' },
  { id: 'faq', label: 'Contact' },
]

export default function Footer() {
  const [doc, setDoc] = useState(null)
  const current = legalLinks.find((l) => l.id === doc)
  return (
    <footer className="on-dark relative overflow-hidden bg-navy-deep text-white">
      <img
        src="/assets/img/city-cathedral-960.webp"
        srcSet={set('city-cathedral', PHOTO_WIDTHS)}
        sizes="100vw"
        width="1600"
        height="900"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-full w-full object-cover object-bottom opacity-[0.16] grayscale [mask-image:linear-gradient(to_top,black,transparent_85%)]"
      />
      <div className="relative mx-auto max-w-[1440px] px-5 pb-24 pt-16 sm:px-8 sm:pb-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr_1fr]">
          <div>
            <Monogram light />
            <p className="mt-6 font-serif text-[1.6rem] italic text-gold">{event.tagline}</p>
            <p className="mt-6 text-[0.92rem] text-white/75">
              {event.dateLabel}<br />
              {event.venue.name}<br />
              {event.venue.street}, {event.venue.city.replace(', France', '')}
            </p>
            <p className="mt-6 max-w-md text-[0.82rem] leading-relaxed text-white/60">
              <span className="font-medium text-white/80">{association.name}</span> — {association.fullName}
              <br />
              SIRET {association.siret} · {association.address.join(', ')}
              <br />
              Tél.{' '}
              <a className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-gold lg:min-h-0" href={`tel:${association.phoneHref}`}>
                {association.phone}
              </a>
            </p>
          </div>
          <nav aria-label="Raccourcis du pied de page">
            <p className="text-[0.6875rem] sm:text-xs font-medium uppercase tracking-[0.26em] text-gold">Navigation</p>
            <ul className="mt-2 space-y-0 text-[0.92rem] lg:mt-4 lg:space-y-2.5">
              {shortcuts.map((s) => (
                <li key={s.label}><a href={`#${s.id}`} className="inline-flex min-h-11 items-center text-white/80 transition hover:text-gold lg:min-h-0">{s.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-[0.6875rem] sm:text-xs font-medium uppercase tracking-[0.26em] text-gold">Organisation & contact</p>
            <ul className="mt-4 space-y-1 text-[0.92rem] text-white/80">
              {organizers.people.map((o) => (
                <li key={o.name}>{o.name}</li>
              ))}
            </ul>
            <p className="mt-4 text-[0.82rem] leading-relaxed text-white/60">
              {organizers.structures.join(' · ')}
            </p>
            <p className="mt-4 text-[0.92rem] text-white/75">Inscriptions : {registration.siteLabel}</p>
            <p className="text-[0.92rem] text-white/75">
              Contact, questions et posters :{' '}
              <a
                className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-gold lg:min-h-0"
                href={`mailto:${contact.email}`}
              >
                {contact.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/12 pt-6 text-[0.78rem] text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {event.year} {event.name} · {association.name}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-0 lg:gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.id}>
                <button type="button" onClick={() => setDoc(l.id)} className="inline-flex min-h-11 items-center underline-offset-4 transition hover:text-gold hover:underline lg:min-h-0">
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Modal open={!!doc} onClose={() => setDoc(null)} label={current?.label ?? 'Document'}>
        {doc === 'mentions' ? (
          <div className="p-8 text-navy sm:p-12">
            <p className="eyebrow pr-12">Mentions légales</p>
            <h3 className="mt-4 pr-8 font-serif text-4xl font-semibold leading-tight">Éditeur du site</h3>
            <dl className="mt-6 space-y-4 text-[0.95rem]">
              <div>
                <dt className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-gold-deep">Association</dt>
                <dd className="mt-1 font-medium">{association.name}</dd>
                <dd className="text-navy/80">{association.fullName}</dd>
              </div>
              <div>
                <dt className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-gold-deep">SIRET</dt>
                <dd className="mt-1">{association.siret}</dd>
              </div>
              <div>
                <dt className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-gold-deep">Adresse</dt>
                <dd className="mt-1">{association.address.join(', ')}</dd>
              </div>
              <div>
                <dt className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-gold-deep">Téléphone</dt>
                <dd className="mt-1"><a className="underline underline-offset-4" href={`tel:${association.phoneHref}`}>{association.phone}</a></dd>
              </div>
              <div>
                <dt className="text-[0.75rem] font-medium uppercase tracking-[0.18em] text-gold-deep">Contact</dt>
                <dd className="mt-1"><a className="underline underline-offset-4" href={`mailto:${contact.email}`}>{contact.email}</a></dd>
              </div>
            </dl>
            <p className="mt-6 text-[0.88rem] text-muted">
              Les autres mentions obligatoires (direction de la publication, hébergeur, propriété intellectuelle) seront complétées par l’association.
            </p>
            <button type="button" className="btn btn-navy mt-8" onClick={() => setDoc(null)}>Fermer</button>
          </div>
        ) : (
          <div className="p-8 text-navy sm:p-12">
            <p className="eyebrow pr-12">Document à publier</p>
            <h3 className="mt-4 pr-8 font-serif text-4xl font-semibold leading-tight">{current?.label}</h3>
            <p className="mt-5 text-navy/80">
              Ce document sera publié par l’association avant l’ouverture des inscriptions.
            </p>
            <button type="button" className="btn btn-navy mt-8" onClick={() => setDoc(null)}>Fermer</button>
          </div>
        )}
      </Modal>
    </footer>
  )
}
