import { heroImage } from '../data.js'
import Photo from './Photo.jsx'

export default function Hero({ onBook }) {
  return (
    <section className="relative flex h-[min(88svh,920px)] min-h-[560px] w-full items-center justify-center overflow-hidden bg-neutral-900 text-center">
      <Photo
        src={heroImage.src}
        alt={heroImage.alt}
        eager
        className="absolute inset-0 h-full w-full object-cover object-[center_18%] brightness-75 contrast-125 grayscale sm:object-[center_22%]"
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center px-4">
        <div className="mb-1 text-white/90">
          <svg
            className="mx-auto h-8 w-8 stroke-current"
            fill="none"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 5 5 19M19 5c-2.5-1.5-6 0-8 2l-4 4m12-6-6 6"
            />
          </svg>
        </div>

        <h1 className="select-none font-script text-[clamp(3.25rem,11vw,6.5rem)] leading-none text-white drop-shadow-md">
          BarberShop
        </h1>

        <div className="mt-3 mb-7 flex items-center gap-3">
          <span className="h-px w-8 bg-white/70 sm:w-12" />
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white sm:text-xs">
            Cortes masculinos
          </span>
          <span className="h-px w-8 bg-white/70 sm:w-12" />
        </div>

        <button
          type="button"
          onClick={onBook}
          className="rounded-sm bg-gold px-8 py-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-gold-dark"
        >
          Reservar hora online
        </button>
      </div>

      <a
        href="#bienvenidos"
        aria-label="Bajar a bienvenidos"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/80 transition hover:text-white"
      >
        <div className="flex h-8 w-5 justify-center rounded-full border border-white/70 pt-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-white" />
        </div>
      </a>
    </section>
  )
}
