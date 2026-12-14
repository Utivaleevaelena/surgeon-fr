import { Info } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { registration } from '../data/site'
import { Modal } from './ui'

const c = registration.contribution

/** Encadré complet, à placer juste avant le formulaire HelloAsso. */
export function ContributionNotice({ className = '' }) {
  return (
    <aside role="note" className={`flex gap-3 rounded-2xl border border-gold/50 border-l-4 border-l-gold-deep bg-gold/10 p-4 sm:p-5 ${className}`}>
      <Info size={22} strokeWidth={1.6} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
      <div>
        <p className="text-[1rem] font-bold text-navy">{c.title}</p>
        <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-navy/90">{c.body}</p>
      </div>
    </aside>
  )
}

/** Version courte, sous les boutons « S’inscrire » / « Acheter mon billet ». */
export function ContributionShort({ className = '' }) {
  return (
    <p role="note" className={`flex items-start gap-2 text-[0.875rem] leading-snug text-navy/70 ${className}`}>
      <Info size={16} strokeWidth={1.6} className="mt-0.5 shrink-0 text-gold-deep" aria-hidden="true" />
      <span>{c.short}</span>
    </p>
  )
}

/** Pop-up affichée à l’arrivée sur la page de billetterie, avant le formulaire. */
export function ContributionPopup({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} label={c.title}>
      <div className="p-6 pt-12 sm:p-8 sm:pt-10">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-gold/15 text-gold-deep">
          <Info size={26} strokeWidth={1.6} aria-hidden="true" />
        </div>
        <p className="mt-4 font-serif text-[1.7rem] font-semibold leading-tight text-navy">{c.title}</p>
        <p className="mt-3 text-[1rem] leading-relaxed text-navy/90">{c.body}</p>
        <button type="button" className="btn btn-gold mt-7 w-full sm:w-auto" onClick={onClose} autoFocus>
          J’ai compris, continuer <ArrowRight size={16} aria-hidden="true" />
        </button>
      </div>
    </Modal>
  )
}
