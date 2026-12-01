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
                  className="group grid w-full grid-cols-[minmax(0,auto)_minmax(1.5rem,1fr)_auto] items-center gap-3 text-left sm:gap-4"
                >
                  <span className="min-w-0 text-[10px] leading-tight font-extrabold tracking-[0.08em] text-ink uppercase transition group-hover:text-gold sm:text-xs sm:tracking-[0.12em]">
                    {service.name}
                  </span>
                  <span className="h-px bg-gold/70" />
                  <span className="text-[10px] font-extrabold tracking-[0.08em] text-ink uppercase sm:text-xs sm:tracking-[0.12em]">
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
