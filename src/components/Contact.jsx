import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { contact } from '../data.js'
import SectionTitle from './SectionTitle.jsx'

const items = [
  {
    icon: Clock,
    title: contact.hoursLabel,
    text: contact.hours,
  },
  {
    icon: Mail,
    title: 'Correo',
    text: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    icon: Phone,
    title: 'Teléfono',
    text: contact.phoneDisplay,
    href: `tel:${contact.phoneTel}`,
  },
  {
    icon: MapPin,
    title: 'Dirección',
    text: contact.address,
  },
]

export default function Contact() {
  return (
    <section id="contacto" className="scroll-mt-16 bg-paper px-4 pt-10 pb-14 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionTitle className="mb-10">Contacto</SectionTitle>

        <div className="grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                <div>
                  <span className="block text-[11px] font-extrabold tracking-wider text-ink uppercase">
                    {item.title}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-0.5 block text-xs text-neutral-600 transition hover:text-gold"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="mt-0.5 block text-xs text-neutral-600">{item.text}</span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
