import { useEffect, useState } from 'react'

// Servicio gratuito y sin registro. Para cambiarlo, edita BASE_URL.
// Las claves y los valores son públicos: no guardes nada sensible aquí.
const BASE_URL = 'https://countapi.mileshilliard.com/api/v1'
const KEY = 'jota-relevo-landing-visitas'
const FLAG = 'relevo:visita-contada'

let request = null // evita contar dos veces por el doble efecto de StrictMode en desarrollo

function loadCount() {
  if (request) return request
  let counted = false
  try {
    counted = sessionStorage.getItem(FLAG) === '1'
  } catch {
    /* sin sessionStorage */
  }
  request = fetch(`${BASE_URL}/${counted ? 'get' : 'hit'}/${KEY}`)
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error('bad status'))))
    .then((d) => {
      const n = Number(d.value)
      if (!Number.isFinite(n)) throw new Error('bad value')
      try {
        sessionStorage.setItem(FLAG, '1')
      } catch {
        /* ignorar */
      }
      return n
    })
    .catch((err) => {
      request = null
      throw err
    })
  return request
}

const tones = ['bg-blue text-white', 'bg-green text-ink', 'bg-orange text-ink', 'bg-red text-white', 'bg-yellow text-ink']

export default function VisitCounter() {
  const [count, setCount] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    loadCount()
      .then((n) => active && setCount(n))
      .catch(() => active && setFailed(true))
    return () => {
      active = false
    }
  }, [])

  // Si el servicio no responde, el contador se oculta y la página sigue igual
  if (failed) return null

  const digits = (count === null ? '-----' : String(count).padStart(5, '0')).split('')

  return (
    <div className="flex flex-col items-start gap-2">
      <span className="font-bold">Visitas a esta página</span>
      <div
        className="flex gap-1.5"
        role="img"
        aria-label={count === null ? 'Cargando visitas' : `${count} visitas`}
      >
        {digits.map((d, i) => (
          <span
            key={i}
            className={`grid h-12 w-9 place-items-center rounded-lg font-display text-2xl font-extrabold ${tones[i % tones.length]}`}
          >
            {d}
          </span>
        ))}
      </div>
    </div>
  )
}
