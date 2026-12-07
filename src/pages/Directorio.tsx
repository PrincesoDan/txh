import { Link } from 'react-router-dom'
import { CtaFinal } from '../components/CtaFinal'
import { Kicker } from '../components/Section'
import { directorio, equipo } from '../content'

/**
 * Página del directorio. En el landing, "Quiénes somos" solo enlaza acá.
 */
export function Directorio() {
  return (
    <>
      <section className="paper-grain bg-ink text-paper torn-bottom relative overflow-hidden px-5 pt-32 pb-24 sm:px-8 sm:pt-40 sm:pb-28">
        <div
          aria-hidden="true"
          className="bg-red/20 pointer-events-none absolute -top-40 -right-32 h-[30rem] w-[30rem] rounded-full blur-3xl"
        />
        <div className="relative mx-auto max-w-4xl">
          <Link
            to="/"
            className="text-paper/60 hover:text-amber mb-8 inline-block text-lg transition-colors"
          >
            ← Volver a todoxhacer
          </Link>
          <h1 className="font-display text-5xl leading-[0.95] tracking-tight uppercase sm:text-7xl">
            {directorio.titulo}
          </h1>
          <p className="mt-7 text-2xl leading-tight sm:text-3xl">
            <span className="destacador-amber">{directorio.bajada}</span>
          </p>
        </div>
      </section>

      <section className="paper-grain bg-paper px-5 py-20 sm:px-8 sm:py-28">
        <ul className="mx-auto max-w-5xl space-y-24">
          {equipo.map((persona, i) => (
            <li
              key={persona.nombre}
              className="grid items-start gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
            >
              {/* Alterna el lado de la foto para que la página no sea una lista plana. */}
              <img
                src={persona.foto}
                alt={`Retrato de ${persona.nombre}`}
                width={600}
                height={750}
                loading={i === 0 ? 'eager' : 'lazy'}
                className={`aspect-[4/5] w-full object-cover ${i % 2 === 1 ? 'md:order-2' : ''}`}
              />
              <div>
                <h2 className="font-display text-3xl leading-tight sm:text-5xl">{persona.nombre}</h2>
                <p className="mt-4">
                  <span className="bg-red text-paper px-3 py-1 text-xl sm:text-2xl">{persona.cargo}</span>
                </p>
                {persona.detalle ? (
                  <Kicker className="text-ink/60 mt-4 mb-0">{persona.detalle}</Kicker>
                ) : null}
                {persona.bio.map((parrafo) => (
                  <p key={parrafo.slice(0, 32)} className="text-ink/80 mt-5 text-lg leading-snug sm:text-xl">
                    {parrafo}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CtaFinal />
    </>
  )
}
