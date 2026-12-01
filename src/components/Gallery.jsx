import { useEffect, useState } from 'react'
import { gallery } from '../data.js'
import Photo from './Photo.jsx'

export default function Gallery() {
  const initialIndex = Math.max(
    0,
    gallery.findIndex((item) => item.id === 'salon'),
  )
  const [active, setActive] = useState(initialIndex)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    if (visible) return undefined
    const timeout = window.setTimeout(() => setVisible(true), 150)
    return () => window.clearTimeout(timeout)
  }, [visible, active])

  function selectImage(index) {
    if (index === active) return
    setVisible(false)
    setActive(index)
  }

  const current = gallery[active]

  return (
    <section id="galeria" className="scroll-mt-16 bg-paper pt-4 pb-12">
      <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-900 sm:aspect-[16/9] lg:aspect-[3/2]">
        <Photo
          src={current.src}
          alt={current.alt}
          className={`h-full w-full object-cover object-center contrast-125 grayscale transition-opacity duration-300 ${
            visible ? 'opacity-100' : 'opacity-40'
          }`}
        />
      </div>

      <div className="mx-auto mt-5 max-w-5xl px-4 sm:px-6">
        <div className="grid grid-cols-5 gap-2.5 sm:gap-4">
          {gallery.map((item, index) => {
            const isActive = index === active
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectImage(index)}
                aria-label={item.alt}
                aria-pressed={isActive}
                className={`aspect-[16/10] overflow-hidden border-2 transition focus:outline-none focus-visible:border-gold ${
                  isActive ? 'border-gold' : 'border-transparent hover:border-gold'
                }`}
              >
                <Photo
                  src={item.thumb}
                  alt=""
                  className="h-full w-full object-cover object-center contrast-125 grayscale"
                />
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
