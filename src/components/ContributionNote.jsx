import { Info } from 'lucide-react'
import { registration } from '../data/site'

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
