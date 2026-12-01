export default function SectionTitle({ children, className = '' }) {
  return (
    <h2
      className={`text-center text-base font-extrabold uppercase tracking-[0.18em] text-ink sm:text-lg ${className}`}
    >
      {children}
    </h2>
  )
}
