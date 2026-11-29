import { CheckIcon, CloudCheckIcon, PlusIcon, AlertIcon, ListIcon } from './Icons'

export default function PhoneMock() {
  return (
    <div className="relative mx-auto w-[300px] sm:w-[330px]" role="img" aria-label="Vista de la aplicación Relevo con resumen del turno, avisos y tareas">
      <div className="overflow-hidden rounded-[2.2rem] border-[9px] border-ink bg-ground shadow-2xl">
        <div className="flex items-center justify-between bg-white px-4 pb-2 pt-3">
          <span className="font-display text-lg font-extrabold">Relevo</span>
          <span className="flex items-center gap-1 text-xs font-bold text-green"><CloudCheckIcon className="h-6 w-6" /></span>
        </div>
        <div className="flex h-1.5" aria-hidden="true">
          <span className="flex-1 bg-blue" /><span className="flex-1 bg-green" />
          <span className="flex-1 bg-orange" /><span className="flex-1 bg-red" />
        </div>

        <div className="space-y-3 p-3 pb-5">
          <div className="rounded-2xl bg-white p-3">
            <p className="font-display text-base font-bold">Resumen del turno</p>
            <p className="text-xs text-ink/60">Turno mañana | Sucursal Centro</p>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-sm">Tareas completadas</span>
              <span className="font-display text-xl font-extrabold">75%</span>
            </div>
            <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-ink/10">
              <div className="h-full w-3/4 rounded-full bg-green" />
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-white p-3">
            <span className="h-10 w-1.5 shrink-0 rounded-full bg-orange" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold leading-tight">Cambio de precios: lácteos</p>
              <p className="text-xs text-ink/60">Etiquetas nuevas desde las 08:00</p>
            </div>
            <span className="flex flex-col items-center text-[10px] font-bold text-blue">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-blue text-white"><CheckIcon className="h-4 w-4" /></span>
              Visto
            </span>
          </div>

          <div className="flex items-center gap-2 rounded-2xl bg-white p-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-red text-white"><AlertIcon className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold leading-tight">Cierre de caja mañana</p>
              <p className="text-xs">Luis | <span className="font-bold text-red">Urgente</span></p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-white p-2">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue text-white"><ListIcon className="h-5 w-5" /></span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold leading-tight">Reposición pasillo 1</p>
              <p className="text-xs">Ana | <span className="font-bold text-blue">Alta</span></p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="grid h-12 flex-1 place-items-center rounded-2xl bg-blue text-sm font-bold text-white">Crear incidencia</span>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-yellow text-ink"><PlusIcon className="h-6 w-6" /></span>
          </div>
        </div>
      </div>

      <span className="absolute -left-4 top-24 rotate-[-4deg] rounded-xl bg-green px-3 py-2 text-sm font-bold text-ink shadow-lg sm:-left-10">
        Lectura confirmada 08:12
      </span>
      <span className="absolute -right-3 bottom-28 rotate-3 rounded-xl bg-orange px-3 py-2 text-sm font-bold text-ink shadow-lg sm:-right-10">
        Sin señal: se envía al volver
      </span>
    </div>
  )
}
