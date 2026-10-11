import { useEffect, useState } from 'react'
import { Check, ArrowRight, CircleCheck, TriangleAlert } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { Modal } from './ui'
import { registration, event, dietaryOptions } from '../data/site'

const priceLabel = (f) =>
  f.price == null ? 'Tarif à confirmer' : new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(f.price)

export function Registration({ onChoose }) {
  return (
    <section id="inscription" aria-labelledby="reg-title" className="relative overflow-hidden bg-gradient-to-b from-ivory via-white to-ice/60 py-20 lg:py-32">
      <img
        src="/assets/img/hand-bones.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="fade-edges pointer-events-none absolute -left-16 top-4 hidden h-[34rem] w-auto -rotate-6 opacity-[0.55] lg:block"
      />
      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
        <div className="text-center lg:text-left lg:pl-[22rem]">
          <Reveal><p className="eyebrow">Inscription · {event.dateLabel}</p></Reveal>
          <Reveal delay={80}><h2 id="reg-title" className="h-section mt-5">Réservez votre place</h2></Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-lg text-navy/75 lg:max-w-none">
              Participez à une journée consacrée à la formation, à l’innovation et au partage d’expérience en chirurgie de la main.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:ml-[10rem]">
          {registration.formulas.map((f, i) => (
            <Reveal as="li" key={f.id} delay={i * 120}>
              <article
                className={`relative flex h-full flex-col rounded-2xl p-7 transition duration-500 hover:-translate-y-1.5 ${
                  f.featured
                    ? 'bg-navy text-white shadow-[0_40px_60px_-28px_rgba(16,42,66,0.7)] ring-1 ring-gold/70'
                    : 'bg-white shadow-[0_24px_44px_-30px_rgba(16,42,66,0.5)] ring-1 ring-navy/8'
                }`}
              >
                {f.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-gold px-3 py-1 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-white">
                    Formule complète
                  </span>
                )}
                <h3 className="font-serif text-[2rem] font-semibold leading-tight">{f.title}</h3>
                <p className={`mt-4 font-serif text-[2rem] font-medium ${f.featured ? 'text-gold' : 'text-gold-deep'}`}>{priceLabel(f)}</p>
                <ul className="mt-6 space-y-3 text-[0.92rem]">
                  {f.features.map((t) => (
                    <li key={t} className="flex items-start gap-3">
                      <Check size={17} strokeWidth={2} className={`mt-0.5 shrink-0 ${f.featured ? 'text-gold' : 'text-gold-deep'}`} />
                      <span className={f.featured ? 'text-white/85' : 'text-navy/80'}>{t}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onChoose(f.id)}
                  className={`btn mt-8 w-full !normal-case !tracking-[0.04em] !text-[0.92rem] ${f.featured ? 'btn-gold' : 'btn-navy'}`}
                >
                  Choisir cette formule <ArrowRight size={16} />
                </button>
              </article>
            </Reveal>
          ))}
        </ul>

        <p className="mt-8 text-center text-[0.82rem] text-muted lg:ml-[10rem]">
          Tarifs, capacité et date d’ouverture des inscriptions en cours de confirmation. Aucun paiement n’est actif à ce stade.
        </p>
      </div>
    </section>
  )
}

const empty = { first: '', last: '', email: '', org: '', role: '', diet: '', dietOther: '', consent: false }

function validate(v, withDinner) {
  const e = {}
  if (!v.first.trim()) e.first = 'Veuillez saisir votre prénom.'
  if (!v.last.trim()) e.last = 'Veuillez saisir votre nom.'
  if (!v.email.trim()) e.email = 'Veuillez saisir votre adresse e-mail.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Cette adresse e-mail ne semble pas valide.'
  if (!v.org.trim()) e.org = 'Veuillez indiquer votre structure.'
  if (!v.role.trim()) e.role = 'Veuillez indiquer votre fonction.'
  if (withDinner && !v.diet) e.diet = 'Veuillez choisir une option.'
  if (withDinner && v.diet.startsWith('Autre') && !v.dietOther.trim()) e.dietOther = 'Veuillez préciser votre préférence.'
  if (!v.consent) e.consent = 'Votre accord est nécessaire pour continuer.'
  return e
}

function Field({ id, label, error, children, hint }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-[0.82rem] font-medium text-navy">{label}</label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] text-[#a8412f]">
          <TriangleAlert size={14} aria-hidden="true" /> {error}
        </p>
      )}
    </div>
  )
}

export function RegistrationModal({ formulaId, onClose, onChange }) {
  const formula = registration.formulas.find((f) => f.id === formulaId)
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!formulaId) {
      setV(empty); setErrors({}); setTouched({}); setDone(false)
    }
  }, [formulaId])

  const withDinner = !!formula?.withDinner
  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    const nv = { ...v, [k]: val }
    setV(nv)
    if (touched[k] || errors[k]) setErrors(validate(nv, withDinner))
  }
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(v, withDinner))
  }
  const err = (k) => (touched[k] || submitted) && errors[k]
  const [submitted, setSubmitted] = useState(false)
  useEffect(() => { if (!formulaId) setSubmitted(false) }, [formulaId])

  const submit = (e) => {
    e.preventDefault()
    const er = validate(v, withDinner)
    setErrors(er)
    setSubmitted(true)
    if (Object.keys(er).length) {
      const first = Object.keys(er)[0]
      document.getElementById(`f-${first}`)?.focus()
      return
    }
    // Démonstration : aucune donnée n'est transmise ni enregistrée.
    // Intégration future (HelloAsso / Stripe) : si registration.paymentEnabled
    // et formula.paymentUrl sont définis, rediriger ici vers le lien de paiement.
    setDone(true)
  }

  const props = (k) => ({
    id: `f-${k}`,
    value: v[k],
    onChange: set(k),
    onBlur: blur(k),
    'aria-invalid': err(k) ? 'true' : undefined,
    'aria-describedby': err(k) ? `f-${k}-err` : undefined,
    className: 'field',
  })

  return (
    <Modal open={!!formulaId} onClose={onClose} label="Inscription — formulaire de démonstration">
      {formula && !done && (
        <form onSubmit={submit} noValidate className="p-6 sm:p-10">
          <p className="eyebrow">Inscription · {event.dateLabel}</p>
          <h3 className="mt-3 font-serif text-[2.2rem] font-semibold leading-tight">Réservez votre place</h3>

          <div role="note" className="mt-5 flex items-start gap-3 rounded-lg border border-gold/50 bg-gold/10 px-4 py-3 text-[0.86rem] text-navy">
            <TriangleAlert size={18} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
            <p><strong className="font-semibold">Formulaire de démonstration — aucune inscription réelle n’est enregistrée.</strong></p>
          </div>

          <fieldset className="mt-6">
            <legend className="mb-2 text-[0.82rem] font-medium">Formule choisie</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {registration.formulas.map((f) => (
                <label
                  key={f.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-[0.9rem] transition ${
                    f.id === formulaId ? 'border-gold bg-white shadow-sm' : 'border-navy/15 hover:border-navy/40'
                  }`}
                >
                  <input type="radio" name="formula" checked={f.id === formulaId} onChange={() => onChange(f.id)} className="mt-1 accent-[#b99165]" />
                  <span>
                    <span className="block font-medium leading-snug">{f.title}</span>
                    <span className="text-xs text-muted">{priceLabel(f)}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field id="f-first" label="Prénom" error={err('first')}>
              <input {...props('first')} autoComplete="given-name" required />
            </Field>
            <Field id="f-last" label="Nom" error={err('last')}>
              <input {...props('last')} autoComplete="family-name" required />
            </Field>
            <div className="sm:col-span-2">
              <Field id="f-email" label="Adresse e-mail" error={err('email')}>
                <input {...props('email')} type="email" autoComplete="email" inputMode="email" required />
              </Field>
            </div>
            <Field id="f-org" label="Structure professionnelle" error={err('org')}>
              <input {...props('org')} autoComplete="organization" required />
            </Field>
            <Field id="f-role" label="Fonction" error={err('role')}>
              <input {...props('role')} autoComplete="organization-title" required />
            </Field>
            {withDinner && (
              <>
                <div className={v.diet.startsWith('Autre') ? '' : 'sm:col-span-2'}>
                  <Field id="f-diet" label="Préférences alimentaires (dîner)" error={err('diet')}>
                    <select {...props('diet')} required>
                      <option value="">Choisir…</option>
                      {dietaryOptions.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  </Field>
                </div>
                {v.diet.startsWith('Autre') && (
                  <Field id="f-dietOther" label="Précisez" error={err('dietOther')}>
                    <input {...props('dietOther')} />
                  </Field>
                )}
              </>
            )}
          </div>

          <div className="mt-6">
            <label className="flex cursor-pointer items-start gap-3 text-[0.86rem] leading-snug text-navy/85">
              <input
                id="f-consent"
                type="checkbox"
                checked={v.consent}
                onChange={set('consent')}
                onBlur={blur('consent')}
                aria-invalid={err('consent') ? 'true' : undefined}
                aria-describedby={err('consent') ? 'f-consent-err' : undefined}
                className="mt-1 h-4 w-4 shrink-0 accent-[#b99165]"
              />
              J’accepte les conditions d’inscription à l’événement (à publier) et le traitement de mes données pour la gestion de mon inscription.
            </label>
            {err('consent') && (
              <p id="f-consent-err" className="mt-1.5 flex items-center gap-1.5 text-[0.8rem] text-[#a8412f]">
                <TriangleAlert size={14} aria-hidden="true" /> {errors.consent}
              </p>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button type="submit" className="btn btn-navy">Envoyer la démonstration <ArrowRight size={16} /></button>
            <button type="button" className="text-sm text-muted underline-offset-4 hover:text-navy hover:underline" onClick={onClose}>
              Annuler
            </button>
          </div>
        </form>
      )}

      {formula && done && (
        <div className="p-8 text-center sm:p-14" role="status" aria-live="polite">
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gold/15 text-gold-deep ring-1 ring-gold/50">
            <CircleCheck size={42} strokeWidth={1.2} />
          </span>
          <p className="eyebrow mt-8 justify-center">Démonstration</p>
          <h3 className="mt-3 font-serif text-[2.4rem] font-semibold leading-tight">Merci {v.first.trim()} !</h3>
          <p className="mx-auto mt-4 max-w-md text-navy/80">
            Voici à quoi ressemblera la confirmation pour la formule « {formula.title} ».
          </p>
          <p className="mx-auto mt-4 max-w-md rounded-lg border border-gold/50 bg-gold/10 px-4 py-3 text-[0.88rem]">
            Aucune inscription n’a été enregistrée, aucune donnée n’a été transmise et aucun billet n’a été émis. Les inscriptions réelles ouvriront à une date à confirmer.
          </p>
          <button type="button" className="btn btn-navy mt-8" onClick={onClose}>Fermer</button>
        </div>
      )}
    </Modal>
  )
}
