import { services } from '../data.js'
import SectionTitle from './SectionTitle.jsx'

const columns = [services.slice(0, 3), services.slice(3)]

export default function Prices({ onSelectService }) {
  return (
    <section id="precios" className="scroll-mt-16 bg-paper px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <SectionTitle className="mb-10">Lista de precios</SectionTitle>

        <div className="grid gap-x-16 gap-y-5 md:grid-cols-2">
          {columns.map((column) => (
            <div key={column[0].id} className="space-y-5">
              {column.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className="group flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="shrink-0 text-xs font-extrabold tracking-[0.12em] text-ink uppercase transition group-hover:text-gold">
                    {service.name}
                  </span>
                  <span className="h-px flex-1 bg-gold/70" />
                  <span className="shrink-0 text-xs font-extrabold tracking-[0.12em] text-ink uppercase">
                    {service.price}
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
