import Logo from './Logo'
import VisitCounter from './VisitCounter'
import { APP_NAME, SOCIALS } from '../config'

export default function Footer() {
  const socials = SOCIALS.filter((s) => s.url)
  return (
    <footer className="bg-night text-white">
      <div className="flex h-2" aria-hidden="true">
        <span className="flex-1 bg-blue" /><span className="flex-1 bg-green" />
        <span className="flex-1 bg-orange" /><span className="flex-1 bg-red" />
      </div>
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-white/85">Coordinación de turnos para minimarkets y tiendas de conveniencia.</p>
        </div>

        <div>
          {socials.length > 0 && (
            <>
              <p className="font-bold">Síguenos</p>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <VisitCounter />
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-8 text-sm text-white/70">
        © {new Date().getFullYear()} {APP_NAME}. Todos los derechos reservados.
      </p>
    </footer>
  )
}
