import { useState } from 'react'

const encode = (data) => new URLSearchParams(data).toString()

export default function ContactForm() {
  const [status, setStatus] = useState('idle')

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'contacto', ...data }),
      })
      if (!res.ok) throw new Error('bad status')
      e.currentTarget.reset()
      setStatus('ok')
    } catch {
      setStatus('error')
    }
  }

  const field =
    'mt-1.5 min-h-12 w-full rounded-xl border-2 border-ink bg-white px-4 text-base placeholder:text-ink/50'

  return (
    <section id="contacto" className="scroll-mt-4 bg-yellow">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Cuéntanos de tu minimarket y te mostramos Relevo en acción.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed">
            Déjanos tus datos. Te escribimos para coordinar una demo y resolver tus dudas.
          </p>
        </div>

        <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 shadow-xl sm:p-8" aria-describedby="form-estado">
          <input type="hidden" name="form-name" value="contacto" />
          <p className="hidden">
            <label>No llenar este campo <input name="bot-field" tabIndex={-1} autoComplete="off" /></label>
          </p>

          <label className="block font-bold">
            Nombre
            <input name="nombre" required autoComplete="name" className={field} placeholder="Tu nombre" />
          </label>
          <label className="mt-4 block font-bold">
            Nombre de tu negocio
            <input name="negocio" autoComplete="organization" className={field} placeholder="Ej. Minimarket El Sol" />
          </label>
          <label className="mt-4 block font-bold">
            Correo
            <input name="correo" type="email" required autoComplete="email" className={field} placeholder="nombre@correo.com" />
          </label>
          <label className="mt-4 block font-bold">
            ¿Cuántas sucursales y turnos manejas?
            <textarea name="mensaje" rows={3} className={`${field} py-3`} placeholder="Ej. 3 sucursales, 2 turnos por día" />
          </label>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="mt-6 min-h-14 w-full rounded-2xl bg-blue text-lg font-bold text-white disabled:opacity-60"
          >
            {status === 'sending' ? 'Enviando...' : 'Quiero mi demo'}
          </button>

          <p id="form-estado" role="status" aria-live="polite" className="mt-4 min-h-6 font-bold">
            {status === 'ok' && <span className="text-[#0b7a47]">Listo, recibimos tu mensaje. Te escribimos pronto al correo que dejaste.</span>}
            {status === 'error' && (
              <span className="text-red">
                No pudimos enviar tu mensaje. Revisa tu conexión e inténtalo de nuevo.
              </span>
            )}
          </p>
        </form>
      </div>
    </section>
  )
}
