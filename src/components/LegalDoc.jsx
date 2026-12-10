import { contact } from '../data/site'

// Remplace « {email} » par un lien mailto et rend les URL en liens.
function Rich({ text }) {
  const parts = text.split(/(\{email\}|https?:\/\/[^\s)]+)/g)
  return parts.map((p, i) => {
    if (p === '{email}')
      return <a key={i} className="underline underline-offset-4" href={`mailto:${contact.email}`}>{contact.email}</a>
    if (/^https?:\/\//.test(p))
      return <a key={i} className="break-all underline underline-offset-4" href={p} target="_blank" rel="noopener noreferrer">{p}</a>
    return p
  })
}

export default function LegalDoc({ doc, onClose }) {
  return (
    <div className="p-6 text-navy sm:p-12">
      <p className="eyebrow pr-12">Informations légales</p>
      <h3 className="mt-4 pr-10 font-serif text-[clamp(1.9rem,4vw,2.6rem)] font-semibold leading-tight">{doc.title}</h3>
      <p className="mt-2 text-[0.82rem] text-muted">Dernière mise à jour : {doc.updated}</p>

      <div className="mt-8 space-y-8">
        {doc.sections.map((s) => (
          <section key={s.h}>
            <h4 className="font-serif text-[1.35rem] font-semibold leading-tight">{s.h}</h4>
            {s.p?.map((t) => (
              <p key={t} className="mt-3 text-[0.95rem] leading-relaxed text-navy/85 [overflow-wrap:anywhere]"><Rich text={t} /></p>
            ))}
            {s.ul && (
              <ul className="mt-3 space-y-2">
                {s.ul.map((t) => (
                  <li key={t} className="flex gap-3 text-[0.95rem] leading-relaxed text-navy/85">
                    <span className="mt-[0.7rem] h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    <span className="[overflow-wrap:anywhere]"><Rich text={t} /></span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
      <button type="button" className="btn btn-navy mt-10" onClick={onClose}>Fermer</button>
    </div>
  )
}
