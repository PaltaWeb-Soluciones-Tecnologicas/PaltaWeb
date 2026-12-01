import { Scissors } from 'lucide-react'
import { mapEmbedUrl } from '../data.js'

export default function MapSection() {
  return (
    <section className="relative h-56 w-full overflow-hidden border-t border-neutral-300 bg-neutral-200 sm:h-64">
      <iframe
        title="Mapa de la ubicación de BarberShop en Santiago"
        src={mapEmbedUrl}
        className="h-full w-full border-0 opacity-85 contrast-75 grayscale"
        loading="lazy"
      />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-gold text-white shadow-lg">
          <Scissors className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
