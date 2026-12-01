import { useCallback, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Welcome from './components/Welcome.jsx'
import Team from './components/Team.jsx'
import Prices from './components/Prices.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import MapSection from './components/MapSection.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import BookingModal from './components/BookingModal.jsx'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [booking, setBooking] = useState(null)

  const openBooking = useCallback((selection = {}) => {
    setMenuOpen(false)
    setBooking({
      serviceId: selection.serviceId ?? '',
      barberId: selection.barberId ?? '',
    })
  }, [])

  const closeBooking = useCallback(() => setBooking(null), [])

  return (
    <div className="min-h-screen bg-paper font-sans text-ink antialiased selection:bg-gold selection:text-white">
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero onBook={() => openBooking()} />
        <Welcome />
        <Team onSelectBarber={(barberId) => openBooking({ barberId })} />
        <Prices onSelectService={(serviceId) => openBooking({ serviceId })} />
        <Gallery />
        <Contact />
        <MapSection />
      </main>
      <WhatsAppButton />
      {booking && (
        <BookingModal
          serviceId={booking.serviceId}
          barberId={booking.barberId}
          onClose={closeBooking}
        />
      )}
    </div>
  )
}
