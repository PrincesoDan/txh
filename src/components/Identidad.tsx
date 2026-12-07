import { Link } from 'react-router-dom'
import { directorio, equipo, identidad } from '../content'
import { Kicker, Section, SectionTitle } from './Section'

export function Identidad() {
  return (
    <Section
      id="identidad"
      width="wide"
      className="paper-grain bg-ink text-paper torn-top torn-bottom"
    >
      <Kicker className="text-amber">Nuestra identidad</Kicker>
      <SectionTitle>
        Quiénes <span className="text-red">somos</span>
      </SectionTitle>

      <dl className="mt-12 grid gap-px sm:grid-cols-3">
        {identidad.map((bloque) => (
          <div key={bloque.etiqueta} className="bg-paper/5 p-7">
            <dt className="text-amber mb-4 text-sm tracking-[0.25em] uppercase">
              {bloque.etiqueta}
            </dt>
            <dd className="text-paper/90 text-lg leading-snug sm:text-xl">{bloque.texto}</dd>
          </div>
        ))}
      </dl>

      <div id="equipo" className="mt-20">
        <Kicker className="text-amber">El equipo</Kicker>
        <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {equipo.map((persona) => {
            const [primero, ...resto] = persona.bio
            return (
              <li key={persona.nombre} className="flex flex-col">
                <img
                  src={persona.foto}
                  alt={`Retrato de ${persona.nombre}`}
                  width={600}
                  height={750}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <h3 className="font-display mt-6 text-2xl leading-tight sm:text-3xl">
                  {persona.nombre}
                </h3>
                <p className="mt-2 self-start">
                  <span className="bg-red text-paper px-3 py-1 text-base">{persona.cargo}</span>
                </p>
                <p className="text-paper/85 mt-5 text-lg leading-snug">{primero}</p>
                {resto.length > 0 ? (
                  <details className="group mt-4">
                    <summary className="text-amber hover:text-paper cursor-pointer list-none text-lg transition-colors">
                      <span className="group-open:hidden">Leer más ↓</span>
                      <span className="hidden group-open:inline">Leer menos ↑</span>
                    </summary>
                    {resto.map((parrafo) => (
                      <p key={parrafo.slice(0, 32)} className="text-paper/85 mt-4 text-lg leading-snug">
                        {parrafo}
                      </p>
                    ))}
                  </details>
                ) : null}
              </li>
            )
          })}
        </ul>
        <Link
          to={directorio.ruta}
          className="text-amber hover:text-paper mt-12 inline-block text-xl transition-colors"
        >
          Conoce al directorio →
        </Link>
      </div>
    </Section>
  )
}
