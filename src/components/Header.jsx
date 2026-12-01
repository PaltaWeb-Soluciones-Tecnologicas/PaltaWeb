import { useEffect, useState } from 'react'
import { Menu, Scissors, X } from 'lucide-react'
import { contact } from '../data.js'

const links = [
  { id: 'bienvenidos', label: 'Salón' },
  { id: 'equipo', label: 'Equipo' },
  { id: 'precios', label: 'Precios' },
  { id: 'galeria', label: 'Galería' },
  { id: 'contacto', label: 'Contacto' },
]

export default function Header({ menuOpen, setMenuOpen }) {
  const [active, setActive] = useState('bienvenidos')

  useEffect(() => {
    const nodes = links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visible?.target?.id) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.15, 0.4] },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  function goTo(id) {
    setActive(id)
    setMenuOpen(false)
  }

  return (
    <header
      id="inicio"
      className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 text-[11px] font-bold uppercase tracking-[0.15em] backdrop-blur-sm"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#inicio"
          className="flex items-center gap-2 text-ink transition hover:text-gold"
          aria-label="Inicio"
        >
          <Scissors className="h-4 w-4 text-gold" aria-hidden="true" />
          <span className="hidden font-extrabold tracking-widest sm:inline">
            Barbershop
          </span>
        </a>

        <nav className="hidden items-center gap-8 text-neutral-700 md:flex" aria-label="Principal">
          {links.map((link) => {
            const isActive = active === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => goTo(link.id)}
                className={`border-b-2 pb-1 transition hover:border-gold hover:text-ink ${
                  isActive ? 'border-gold text-ink' : 'border-transparent'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <a
            href={`tel:${contact.phoneTel}`}
            className="text-[10px] whitespace-nowrap tracking-wider text-neutral-700 transition hover:text-gold sm:text-[11px]"
          >
            {contact.phoneDisplay}
          </a>
          <button
            type="button"
            className="p-1.5 text-ink md:hidden"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="space-y-3 border-t border-neutral-200 bg-white px-6 py-4 text-xs font-bold tracking-widest md:hidden"
          aria-label="Móvil"
        >
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => goTo(link.id)}
              className={`block py-1.5 ${
                active === link.id ? 'text-gold' : 'text-neutral-700'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}
