import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Reveal } from '../hooks/useReveal'
import { faq } from '../data/site'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-ivory py-20 lg:py-28">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <Reveal><p className="eyebrow">FAQ</p></Reveal>
          <Reveal delay={80}><h2 id="faq-title" className="h-section mt-5">Questions fréquentes</h2></Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-sm text-navy/75">Les informations non confirmées sont signalées comme telles et seront mises à jour.</p>
          </Reveal>
        </div>
        <ul className="divide-y divide-navy/12 border-y border-navy/12">
          {faq.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q}>
                <h3 className="!font-sans">
                  <button
                    type="button"
                    id={`faq-btn-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group flex min-h-[4rem] w-full items-center justify-between gap-6 py-4 text-left"
                  >
                    <span className="font-serif text-[1.45rem] font-semibold leading-snug text-navy transition-colors group-hover:text-gold-deep">{f.q}</span>
                    <Plus size={22} strokeWidth={1.3} className={`shrink-0 text-gold-deep transition-transform duration-500 ${isOpen ? 'rotate-[135deg]' : ''}`} />
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-btn-${i}`}
                  className={`grid transition-all duration-500 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 text-[0.98rem] text-navy/80">{f.a}</p>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
