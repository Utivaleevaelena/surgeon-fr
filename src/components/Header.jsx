import { useEffect, useState } from 'react'
import { ContributionShort } from './ContributionNote'
import { ArrowRight, Menu, X } from 'lucide-react'
import { nav, event } from '../data/site'

export function Monogram({ light = false }) {
  return (
    <a href="#accueil" className="flex min-h-11 items-center gap-3" aria-label="Journées de la Main de Strasbourg — accueil">
      <span className={`font-serif text-[2rem] font-semibold italic leading-none tracking-tight ${light ? 'text-white' : 'text-navy'}`}>
        JMS
      </span>
      <span className={`h-9 w-px ${light ? 'bg-white/30' : 'bg-navy/25'}`} aria-hidden="true" />
      <span className={`font-serif text-[0.6875rem] sm:text-xs font-medium uppercase leading-[1.25] tracking-[0.2em] ${light ? 'text-white/85' : 'text-navy/85'}`}>
        Journées
        <br />de la Main
        <br />de Strasbourg
      </span>
    </a>
  )
}

export default function Header({ active, onRegister, onMenuChange }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    onMenuChange?.(open)
  }, [open, onMenuChange])

  return (
    <>
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-500 ${
        scrolled ? 'border-navy/10 bg-ivory/90 shadow-[0_8px_30px_-20px_rgba(16,42,66,0.4)] backdrop-blur-md' : 'border-transparent bg-ivory/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <Monogram />

        <nav aria-label="Navigation principale" className="hidden xl:block">
          <ul className="flex items-center gap-8">
            {nav.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  className={`relative py-2 text-[0.88rem] transition-colors ${
                    active === n.id ? 'text-navy' : 'text-navy/70 hover:text-navy'
                  } after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500 ${
                    active === n.id ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <button type="button" onClick={() => onRegister()} className="btn btn-gold hidden !min-h-11 !px-6 sm:inline-flex">
            S’inscrire <ArrowRight size={16} />
          </button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-lg text-navy xl:hidden"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

    </header>
      {open && (
      <div id="menu-mobile" className="fixed inset-x-0 bottom-0 top-[72px] z-30 overflow-y-auto overscroll-contain bg-ivory xl:hidden">
        <nav aria-label="Navigation mobile" className="mx-auto max-w-xl px-6 py-8">
          <ul>
            {nav.map((n, i) => (
              <li key={n.id} className="border-b border-navy/10">
                <a
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[3.6rem] items-center justify-between font-serif text-3xl font-semibold text-navy"
                >
                  <span>{n.label}</span>
                  <span className="font-sans text-xs tracking-[0.2em] text-gold-deep">{String(i + 1).padStart(2, '0')}</span>
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn-navy mt-8 w-full"
            onClick={() => {
              setOpen(false)
              onRegister()
            }}
          >
            S’inscrire <ArrowRight size={16} />
          </button>
          <ContributionShort className="mt-3" />
          <p className="mt-6 text-center text-sm text-muted">
            {event.dateLabel} · {event.venue.name}
          </p>
        </nav>
      </div>
    )}
    </>
  )
}
