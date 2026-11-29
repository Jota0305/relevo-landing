import { BellIcon, ListIcon, ClockIcon, AlertIcon, BoltIcon, CloudOffIcon } from './Icons'

const items = [
  {
    Icon: BellIcon,
    title: 'Avisos que sí se leen',
    text: 'La confirmación de lectura en cambios de precio y promociones te dice que el mensaje llegó, sin perseguir a nadie.',
    tone: 'bg-blue text-white',
  },
  {
    Icon: ListIcon,
    title: 'Tareas con responsable',
    text: 'Cada pendiente tiene nombre, prioridad y estado. Filtra y busca cuando la tienda está llena.',
    tone: 'bg-green text-ink',
  },
  {
    Icon: ClockIcon,
    title: 'Relevos sin pendientes perdidos',
    text: 'La bitácora digital pasa al turno siguiente lo que quedó abierto. Menos malentendidos y menos tareas duplicadas.',
    tone: 'bg-orange text-ink',
  },
  {
    Icon: AlertIcon,
    title: 'Incidencias priorizadas',
    text: 'Quiebres de stock, errores de precio y fallas de caja se etiquetan por tipo y sucursal para atender primero lo urgente.',
    tone: 'bg-red text-white',
  },
  {
    Icon: BoltIcon,
    title: 'Reportes en segundos',
    text: 'Un botón siempre a la mano permite avisar un faltante en menos de diez segundos, sin salir de la pantalla principal.',
    tone: 'bg-yellow text-ink',
  },
  {
    Icon: CloudOffIcon,
    title: 'Funciona aunque falle la señal',
    text: 'En el almacén también registras. Todo se sincroniza solo al volver la señal y un ícono de nube te lo confirma.',
    tone: 'bg-night text-white',
  },
]

export default function Beneficios() {
  return (
    <section id="beneficios" className="scroll-mt-4">
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-20">
        <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Seis razones para que tu equipo trabaje mejor coordinado
        </h2>
      </div>
      <ul className="grid md:grid-cols-2 lg:grid-cols-3">
        {items.map(({ Icon, title, text, tone }) => (
          <li key={title} className={`p-8 md:p-10 ${tone}`}>
            <Icon className="h-10 w-10" />
            <h3 className="mt-5 font-display text-2xl font-bold leading-tight">{title}</h3>
            <p className="mt-3 text-lg leading-relaxed">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
