const steps = [
  {
    n: '1',
    title: 'Avisa',
    text: 'El encargado publica cambios de precios y promociones. Cada persona confirma que leyó.',
    bg: 'bg-blue text-white',
  },
  {
    n: '2',
    title: 'Asigna',
    text: 'Cada tarea tiene responsable, prioridad y estado. Todos ven qué sigue y quién lo hace.',
    bg: 'bg-green text-ink',
  },
  {
    n: '3',
    title: 'Entrega',
    text: 'Al cerrar el turno, la bitácora le pasa al siguiente lo que quedó pendiente.',
    bg: 'bg-orange text-ink',
  },
]

export default function Servicio() {
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Qué es Relevo
          </h2>
          <p className="text-xl leading-relaxed">
            Un aplicativo móvil que centraliza la comunicación entre turnos y sucursales de minimarkets y tiendas de
            conveniencia. Tiene módulos que se reconocen al instante, así que tu equipo lo usa sin capacitaciones
            largas.
          </p>
        </div>

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className={`rounded-3xl p-7 ${s.bg}`}>
              <span className="font-display text-5xl font-extrabold">{s.n}</span>
              <h3 className="mt-3 font-display text-3xl font-bold">{s.title}</h3>
              <p className="mt-2 text-lg leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
