import { useState } from 'react'
import { Phone, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { contact } from '../data/site'
import { Modal } from './ui'

const q = contact.quick
const field = 'mt-1.5 block w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-[1rem] text-navy placeholder:text-navy/40 focus:border-gold-deep focus:outline-none focus:ring-2 focus:ring-gold/40'

/** Bulle « contact rapide » fixée en bas à droite de l’écran sur tout le site. */
export function QuickContact({ raised = false }) {
  const [open, setOpen] = useState(false)
  const [state, setState] = useState('idle') // idle | sending | sent | error

  const close = () => {
    setOpen(false)
    if (state === 'sent') setState('idle')
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    if (f.get('website')) return // anti-spam (champ piège)
    const data = { name: f.get('name').trim(), email: f.get('email').trim(), message: f.get('message').trim() }
    if (!contact.formEndpoint) {
      // Envoi par la messagerie du visiteur tant que l’envoi serveur n’est pas branché.
      const body = `${data.message}\n\n— ${data.name} (${data.email})`
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(q.subject)}&body=${encodeURIComponent(body)}`
      setState('sent')
      return
    }
    setState('sending')
    try {
      const r = await fetch(contact.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      if (!r.ok) throw new Error(String(r.status))
      setState('sent')
    } catch {
      setState('error')
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${q.title} : poser une question`}
        title={q.title}
        className={`fixed right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-navy text-white shadow-[0_14px_30px_-10px_rgba(16,42,66,0.7)] ring-2 ring-white/70 transition hover:scale-105 hover:bg-gold-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep sm:right-6 ${
          raised ? 'bottom-20 sm:bottom-6' : 'bottom-5 sm:bottom-6'
        }`}
      >
        <Phone size={24} strokeWidth={1.6} aria-hidden="true" />
      </button>

      <Modal open={open} onClose={close} label={q.title}>
        <div className="p-6 pt-12 sm:p-8 sm:pt-10">
          <p className="eyebrow">Formulaire de contact rapide</p>
          <h2 className="mt-3 font-serif text-[1.8rem] font-semibold leading-tight text-navy">{q.title}</h2>
          <p className="mt-2 text-[0.95rem] text-navy/80">{q.lead}</p>

          {state === 'sent' ? (
            <div role="status" className="mt-6 flex items-start gap-3 rounded-2xl bg-gold/10 p-4 text-[0.95rem] text-navy ring-1 ring-gold/40">
              <CheckCircle2 size={22} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
              <span>
                {contact.formEndpoint
                  ? 'Merci, votre message a bien été envoyé. Nous vous répondrons par e-mail.'
                  : 'Votre messagerie s’est ouverte avec votre message : envoyez-le pour finaliser.'}
              </span>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <label className="block text-[0.9rem] font-medium">
                Nom
                <input name="name" required autoComplete="name" className={field} />
              </label>
              <label className="block text-[0.9rem] font-medium">
                Adresse e-mail
                <input name="email" type="email" required autoComplete="email" className={field} />
              </label>
              <label className="block text-[0.9rem] font-medium">
                Votre question
                <textarea name="message" required rows={4} className={field} />
              </label>
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <p className="text-[0.8125rem] leading-snug text-navy/70">
                Vos données servent uniquement à vous répondre (voir la politique de confidentialité en bas de page).
              </p>
              {state === 'error' && (
                <p role="alert" className="flex items-start gap-2 text-[0.9rem] text-red-800">
                  <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  L’envoi a échoué. Réessayez ou écrivez-nous à {contact.email}.
                </p>
              )}
              <button type="submit" disabled={state === 'sending'} className="btn btn-gold w-full sm:w-auto disabled:opacity-60">
                {state === 'sending' ? 'Envoi…' : 'Envoyer'} <Send size={16} aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </Modal>
    </>
  )
}
