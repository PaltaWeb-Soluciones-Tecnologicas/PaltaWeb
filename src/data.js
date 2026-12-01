export const contact = {
  phoneDisplay: '+56 9 8765 4321',
  phoneTel: '+56987654321',
  email: 'contacto@barbershopchile.cl',
  address: 'Av. Providencia 2145, Santiago',
  hoursLabel: 'Todos los días',
  hours: 'de 10:00 a 21:00 hrs',
  whatsappUrl:
    'https://wa.me/56987654321?text=' +
    encodeURIComponent(
      'Hola BarberShop, me gustaría reservar una hora para corte o barba.',
    ),
}

export const heroImage = {
  src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1600&q=85',
  alt: 'Barbero trabajando con navaja en blanco y negro',
}

export const barbers = [
  {
    id: 'mateo',
    name: 'Mateo Riquelme',
    image:
      'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'alejandro',
    name: 'Alejandro Castro',
    image:
      'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'arturo',
    name: 'Arturo Valdivia',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'sebastian',
    name: 'Sebastián Paredes',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'ignacio',
    name: 'Ignacio Mendoza',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=80',
  },
]

export const services = [
  { id: 'corte-masculino', name: 'Corte Masculino', price: '$14.000 CLP' },
  { id: 'corte-nino', name: 'Corte Niño', price: '$11.000 CLP' },
  { id: 'corte-maquina', name: 'Corte a Máquina', price: '$9.000 CLP' },
  { id: 'barba', name: 'Barba y Bigote', price: '$10.000 CLP' },
  { id: 'afeitado', name: 'Afeitado a Navaja', price: '$12.000 CLP' },
  { id: 'corte-afeitado', name: 'Corte + Afeitado', price: '$20.000 CLP' },
]

export const timeSlots = ['10:30', '12:00', '15:00', '16:30', '18:00', '19:30']

export const gallery = [
  {
    id: 'herramientas',
    alt: 'Herramientas de barbería',
    src: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1600&q=85',
    thumb:
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'corte',
    alt: 'Barbero realizando un corte',
    src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1600&q=85',
    thumb:
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'salon',
    alt: 'Interior de la barbería en acción',
    src: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1600&q=85',
    thumb:
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'detalle',
    alt: 'Detalle de un corte clásico',
    src: 'https://images.unsplash.com/photo-1593702288056-7927b442d0fa?auto=format&fit=crop&w=1600&q=85',
    thumb:
      'https://images.unsplash.com/photo-1593702288056-7927b442d0fa?auto=format&fit=crop&w=500&q=80',
  },
  {
    id: 'sillones',
    alt: 'Sillones clásicos de barbería',
    src: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1600&q=85',
    thumb:
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=500&q=80',
  },
]

export const mapEmbedUrl =
  'https://www.openstreetmap.org/export/embed.html?bbox=-70.6180%2C-33.4265%2C-70.6020%2C-33.4185&layer=mapnik&marker=-33.4225%2C-70.6100'
