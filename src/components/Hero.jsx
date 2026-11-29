import Logo from './Logo'
import PhoneMock from './PhoneMock'

export default function Hero() {
  return (
    <section className="bg-blue text-white">
      <div className="flex h-2" aria-hidden="true">
        <span className="flex-1 bg-green" /><span className="flex-1 bg-orange" />
        <span className="flex-1 bg-red" /><span className="flex-1 bg-yellow" />
      </div>

      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <Logo />
        <a href="#contacto" className="rounded-full bg-yellow px-5 py-2.5 font-bold text-ink">
          Pedir demo
        </a>
      </header>

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 pb-20 pt-8 lg:grid-cols-[1.15fr_0.85fr] lg:pb-28 lg:pt-14">
        <div>
          <h1 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Que ningún cambio de turno se pierda en el camino.
          </h1>
          <p className="mt-7 max-w-xl text-xl leading-relaxed text-white/95">
            Relevo reúne los avisos, las tareas y las incidencias de tu minimarket en una sola pantalla. El turno que
            entra sabe qué pasó, qué falta y quién lo hace.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#contacto" className="rounded-2xl bg-yellow px-7 py-4 text-lg font-bold text-ink">
              Quiero ver una demo
            </a>
            <a href="#beneficios" className="rounded-2xl border-2 border-white px-7 py-4 text-lg font-bold">
              Ver beneficios
            </a>
          </div>
        </div>
        <PhoneMock />
      </div>
    </section>
  )
}
