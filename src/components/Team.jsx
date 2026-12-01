import { barbers } from '../data.js'
import Photo from './Photo.jsx'
import SectionTitle from './SectionTitle.jsx'

export default function Team({ onSelectBarber }) {
  return (
    <section id="equipo" className="scroll-mt-16 bg-paper px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <SectionTitle className="mb-10">Nuestro equipo</SectionTitle>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 sm:gap-6 md:grid-cols-5">
          {barbers.map((barber, index) => {
            const isLast = index === barbers.length - 1
            return (
              <button
                key={barber.id}
                type="button"
                onClick={() => onSelectBarber(barber.id)}
                className={`group cursor-pointer text-center ${
                  isLast
                    ? 'col-span-2 mx-auto w-full max-w-[180px] sm:col-span-1 sm:max-w-none'
                    : ''
                }`}
              >
                <div className="mb-3 aspect-square overflow-hidden bg-neutral-200">
                  <Photo
                    src={barber.image}
                    alt={barber.name}
                    className="h-full w-full object-cover object-[center_18%] contrast-125 grayscale transition duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="text-[11px] font-bold tracking-[0.12em] text-ink uppercase transition group-hover:text-gold">
                  {barber.name}
                </h3>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
