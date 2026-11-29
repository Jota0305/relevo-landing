export default function CTABanner() {
  return (
    <section className="bg-red text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center">
        <p className="max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
          Tu equipo puede empezar el próximo turno con todo claro.
        </p>
        <a href="#contacto" className="shrink-0 rounded-2xl bg-yellow px-8 py-4 text-lg font-bold text-ink">
          Pedir mi demo
        </a>
      </div>
    </section>
  )
}
