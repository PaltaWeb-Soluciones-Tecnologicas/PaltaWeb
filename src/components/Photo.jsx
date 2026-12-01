export default function Photo({ src, alt, className, eager = false }) {
  return (
    <img
      src={src}
      alt={alt}
      width={1200}
      height={800}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={className}
      onError={(event) => {
        event.currentTarget.onerror = null
        event.currentTarget.src =
          'https://placehold.co/1600x900/1A1A1A/FFFFFF?text=BarberShop'
      }}
    />
  )
}
