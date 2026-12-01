import SectionTitle from './SectionTitle.jsx'

export default function Welcome() {
  return (
    <section id="bienvenidos" className="scroll-mt-16 bg-paper px-4 pt-16 pb-12 sm:px-6">
      <div className="mx-auto max-w-3xl text-center">
        <SectionTitle>¡Bienvenidos!</SectionTitle>
        <p className="mt-5 text-xs leading-relaxed font-medium text-neutral-600 sm:text-[13px]">
          BarberShop es una barbería auténtica, no un salón de belleza convencional. Es un
          espacio pensado exclusivamente para el hombre moderno en Santiago. No nos importa si
          nuestros barberos llevan barba o tatuajes, ni si atendemos a un estudiante universitario
          o a un ejecutivo. No gastamos dinero en lujos innecesarios ni en decoraciones
          ostentosas: aquí no tenemos manicura ni camuflamos canas. Simplemente cortamos el
          cabello y arreglamos barbas como nadie más lo hace.
        </p>
      </div>
    </section>
  )
}
