import { useEffect, useId, useState } from 'react'
import { Check, X } from 'lucide-react'
import { barbers, services, timeSlots } from '../data.js'

function todayISO() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function formatDate(iso) {
  const [year, month, day] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat('es-CL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

const fieldClass =
  'w-full border border-neutral-300 bg-white p-2.5 text-xs font-medium text-ink focus:border-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/40'

export default function BookingModal({ serviceId, barberId, onClose }) {
  const titleId = useId()
  const [confirmed, setConfirmed] = useState(null)
  const [form, setForm] = useState(() => ({
    serviceId: services.some((service) => service.id === serviceId)
      ? serviceId
      : services[0].id,
    barberId: barbers.some((barber) => barber.id === barberId) ? barberId : 'cualquiera',
    date: todayISO(),
    time: timeSlots[0],
    name: '',
    phone: '',
  }))

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function confirmBooking(event) {
    event.preventDefault()
    const name = form.name.trim()
    const phone = form.phone.trim()
    if (!name || !phone) return

    const service = services.find((item) => item.id === form.serviceId)
    const barber = barbers.find((item) => item.id === form.barberId)

    setConfirmed({
      name,
      phone,
      service: service ? `${service.name} — ${service.price}` : form.serviceId,
      barber: barber ? barber.name : 'Primer barbero disponible',
      date: form.date,
      time: form.time,
    })
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="max-h-[calc(100vh-2rem)] w-full max-w-md overflow-y-auto border border-neutral-200 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between bg-ink px-6 py-4 text-white">
          <div>
            <span className="block text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
              Barbershop Santiago
            </span>
            <h3 id={titleId} className="mt-0.5 text-sm font-extrabold tracking-widest uppercase">
              Reservar sillón
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-neutral-400 transition hover:text-white"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {confirmed ? (
          <div className="space-y-4 p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
              <Check className="h-6 w-6" aria-hidden="true" />
            </div>
            <h4 className="text-sm font-extrabold tracking-widest text-ink uppercase">
              ¡Hora reservada!
            </h4>
            <div className="space-y-1.5 border border-neutral-200 bg-paper p-4 text-left text-xs text-neutral-700">
              <p>
                <strong className="text-ink">Cliente:</strong> {confirmed.name}
              </p>
              <p>
                <strong className="text-ink">Servicio:</strong> {confirmed.service}
              </p>
              <p>
                <strong className="text-ink">Barbero:</strong> {confirmed.barber}
              </p>
              <p>
                <strong className="text-ink">Fecha y hora:</strong> {formatDate(confirmed.date)} —{' '}
                {confirmed.time} hrs
              </p>
              <p>
                <strong className="text-ink">Teléfono:</strong> {confirmed.phone}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full bg-ink py-3 text-xs font-bold tracking-widest text-white uppercase"
            >
              Cerrar
            </button>
          </div>
        ) : (
          <form onSubmit={confirmBooking} className="space-y-4 p-6">
            <div>
              <label htmlFor="service" className="mb-1.5 block text-[11px] font-extrabold tracking-wider text-ink uppercase">
                Servicio
              </label>
              <select
                id="service"
                value={form.serviceId}
                onChange={(event) => update('serviceId', event.target.value)}
                className={fieldClass}
              >
                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} — {service.price}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="barber" className="mb-1.5 block text-[11px] font-extrabold tracking-wider text-ink uppercase">
                Barbero
              </label>
              <select
                id="barber"
                value={form.barberId}
                onChange={(event) => update('barberId', event.target.value)}
                className={fieldClass}
              >
                <option value="cualquiera">Primer barbero disponible</option>
                {barbers.map((barber) => (
                  <option key={barber.id} value={barber.id}>
                    {barber.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="date" className="mb-1.5 block text-[11px] font-extrabold tracking-wider text-ink uppercase">
                  Fecha
                </label>
                <input
                  id="date"
                  type="date"
                  required
                  min={todayISO()}
                  value={form.date}
                  onChange={(event) => update('date', event.target.value)}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="time" className="mb-1.5 block text-[11px] font-extrabold tracking-wider text-ink uppercase">
                  Hora
                </label>
                <select
                  id="time"
                  value={form.time}
                  onChange={(event) => update('time', event.target.value)}
                  className={fieldClass}
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot} hrs
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-[11px] font-extrabold tracking-wider text-ink uppercase">
                  Tu nombre
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  maxLength={60}
                  autoComplete="name"
                  placeholder="Ej: Felipe Soto"
                  value={form.name}
                  onChange={(event) => update('name', event.target.value)}
                  className={fieldClass}
                />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-[11px] font-extrabold tracking-wider text-ink uppercase">
                  Teléfono
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  maxLength={20}
                  autoComplete="tel"
                  placeholder="+56 9 1234 5678"
                  value={form.phone}
                  onChange={(event) => update('phone', event.target.value)}
                  className={fieldClass}
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-2 w-full bg-gold py-3.5 text-xs font-bold tracking-[0.2em] text-white uppercase transition hover:bg-gold-dark"
            >
              Confirmar reserva
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
