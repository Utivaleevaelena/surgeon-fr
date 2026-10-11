import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

export const GoldIcon = ({ name, size = 40, className = '' }) => (
  <img
    src={`/assets/icons/${name}.png`}
    alt=""
    aria-hidden="true"
    width={size}
    height={size}
    loading="lazy"
    decoding="async"
    className={`object-contain ${className}`}
    style={{ width: size, height: size }}
  />
)

/** Boîte de dialogue accessible basée sur <dialog> natif (focus piégé + Échap gérés par le navigateur). */
export function Modal({ open, onClose, label, children, className = '', tone = 'light', wide = false, overlayClose = false }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) {
      d.showModal()
      document.documentElement.style.overflow = 'hidden'
    }
    if (!open && d.open) d.close()
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={() => {
        document.documentElement.style.overflow = ''
        onClose()
      }}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close()
      }}
      className={`max-h-[92vh] overflow-auto rounded-2xl p-0 shadow-2xl ${
        tone === 'dark' ? 'bg-navy text-white' : 'bg-ivory text-navy'
      } ${className}`}
      style={{ width: `min(calc(100% - 1.5rem), ${wide ? '64rem' : '38rem'})` }}
    >
      {open && (
        <div className="relative">
          <button
            type="button"
            onClick={() => ref.current.close()}
            aria-label="Fermer"
            className={`absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full transition hover:rotate-90 ${
              overlayClose
                ? 'bg-navy/70 text-white shadow-lg ring-1 ring-white/30 backdrop-blur-md hover:bg-navy/90'
                : tone === 'dark'
                  ? 'text-white hover:bg-white/10'
                  : 'text-navy hover:bg-navy/5'
            }`}
          >
            <X size={22} />
          </button>
          {children}
        </div>
      )}
    </dialog>
  )
}

export const DemoBadge = ({ children = 'Visuel de démonstration', className = '' }) => (
  <span
    className={`inline-block rounded-full bg-white/85 px-3 py-1 text-[0.6875rem] sm:text-xs font-medium uppercase tracking-[0.18em] text-navy/80 backdrop-blur ${className}`}
  >
    {children}
  </span>
)
