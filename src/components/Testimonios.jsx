// Resumen fiel del juicio de expertos (5) y del focus group (6 usuarios) del documento POC/MVP.
// Son paráfrasis atribuidas por rol, no citas textuales. Reemplázalas por testimonios reales
// de clientes (con su autorización) cuando los tengas.
const voces = [
  { quien: 'Experta en comunicación interna', pidio: 'Confirmación de lectura en avisos críticos.', hace: 'Cada aviso se marca como visto, con la hora.', color: 'bg-blue' },
  { quien: 'Experta en retail, 6 años', pidio: 'Un resumen rápido al abrir el turno.', hace: 'Resumen del turno en la primera pantalla.', color: 'bg-green' },
  { quien: 'Experta en diseño de interfaces', pidio: 'Botones grandes y alto contraste.', hace: 'Lectura rápida y modo de alto contraste.', color: 'bg-orange' },
  { quien: 'Experta en desarrollo móvil', pidio: 'Sincronizar solo al volver la señal.', hace: 'Nada se pierde si falla la red.', color: 'bg-red' },
  { quien: 'Experto en logística e inventarios', pidio: 'Etiquetar incidencias por tipo y sucursal.', hace: 'Incidencias ordenadas para priorizar.', color: 'bg-yellow' },
  { quien: 'Trabajadores de piso y encargados', pidio: 'Reporte rápido y filtro de tareas.', hace: 'Botón flotante y búsqueda por estado o responsable.', color: 'bg-blue' },
]

const kpis = [
  ['90%', 'Utilidad y funcionalidad'],
  ['85%', 'Facilidad de uso'],
  ['85%', 'Diseño atractivo'],
  ['80%', 'Accesibilidad'],
]

export default function Testimonios() {
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="max-w-3xl font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Lo pidieron quienes trabajan en tienda, y Relevo ya lo incluye
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed">
          Validamos el diseño con 5 expertos y probamos el prototipo con 6 usuarios de minimarkets.
        </p>

        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {voces.map((v) => (
            <li key={v.quien} className="flex overflow-hidden rounded-2xl bg-white shadow-sm">
              <span className={`w-3 shrink-0 ${v.color}`} aria-hidden="true" />
              <div className="p-5">
                <p className="font-bold">{v.quien}</p>
                <p className="mt-2 text-ink/75">Pidió: {v.pidio}</p>
                <p className="mt-1 font-bold">En Relevo: {v.hace}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-14">
          <p className="font-bold">Aceptación en la prueba con usuarios (meta: 70% o más)</p>
          <ul className="mt-5 grid grid-cols-2 gap-6 md:grid-cols-4">
            {kpis.map(([v, l], i) => (
              <li key={l} className="border-t-8 pt-3" style={{ borderColor: ['#1b4dff', '#12b76a', '#ff7a00', '#e5173f'][i] }}>
                <span className="block font-display text-5xl font-extrabold">{v}</span>
                <span className="text-lg">{l}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
