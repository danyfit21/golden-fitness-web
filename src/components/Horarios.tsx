"use client";

import { useEffect, useMemo, useState } from "react";
import { MarcaSeccion } from "./Marca";
import { Aparecer, Revelar } from "./Movimiento";
import { horarioGeneral, horarioClases, horarioViernes } from "@/content/horarios";
import { proximaClase, claseEnCurso, type ProximaClase } from "@/lib/tiempo";
import { linkClase } from "@/lib/whatsapp";

const FILAS = horarioClases.map((c) => ({
  ...c,
  viernes: horarioViernes.find((v) => v.slug === c.slug)?.franjas ?? [],
}));

/**
 * Horarios reconstruidos en HTML real. La pieza de Instagram fue solo la
 * fuente del dato: aqui son texto, filtrables y legibles por un lector de
 * pantalla.
 */
export function Horarios() {
  const [filtro, setFiltro] = useState<string | null>(null);
  const [proxima, setProxima] = useState<ProximaClase | null>(null);
  const [enCurso, setEnCurso] = useState<{ clase: string; slug: string } | null>(null);

  // hora real de Cuenca: se calcula en cliente y se refresca cada minuto
  useEffect(() => {
    const calcular = () => {
      setProxima(proximaClase());
      setEnCurso(claseEnCurso());
    };
    calcular();
    const id = setInterval(calcular, 60_000);
    return () => clearInterval(id);
  }, []);

  const filas = useMemo(() => (filtro ? FILAS.filter((f) => f.slug === filtro) : FILAS), [filtro]);

  return (
    <section id="horarios" className="relative mx-auto w-full max-w-[100rem] px-5 py-24 md:px-8 md:py-32">
      <MarcaSeccion numero="03" texto="HORARIOS" />

      <div className="lg:ml-16">
        <p className="meta text-gf-gold">03 — Horarios</p>
        <Revelar as="h2" className="display mt-3 max-w-3xl text-h1 text-gf-bone">
          Abierto 18 horas entre semana
        </Revelar>

        {/* horario general */}
        <Aparecer className="mt-10 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
          {horarioGeneral.map((h) => (
            <div key={h.etiqueta} className="bg-gf-black p-6">
              <p className="meta text-gf-steel">{h.etiqueta}</p>
              <p className="display mt-2 text-h2 text-gf-bone">
                {h.inicio} <span className="text-gf-steel">—</span> {h.fin}
              </p>
            </div>
          ))}
        </Aparecer>

        {/* proxima clase: dato util, no adorno */}
        <div className="mt-6 flex flex-wrap items-center gap-3 border-l-2 border-gf-gold bg-gf-carbon px-5 py-4">
          {enCurso ? (
            <p className="meta text-gf-gold-hi">
              Ahora mismo · {enCurso.clase} en sala
            </p>
          ) : proxima ? (
            <p className="meta text-gf-bone">
              Próxima clase ·{" "}
              <span className="text-gf-gold-hi">
                {proxima.clase} {proxima.hoy ? "hoy" : proxima.dia} {proxima.franja.inicio}
              </span>
            </p>
          ) : (
            <p className="meta text-gf-steel">Consulta el horario de hoy</p>
          )}
          {proxima && (
            <a
              href={linkClase(proxima.clase, `${proxima.franja.inicio}–${proxima.franja.fin}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="meta text-gf-steel underline decoration-gf-gold/50 underline-offset-4 transition-colors hover:text-gf-gold-hi"
            >
              Reservar
            </a>
          )}
        </div>

        {/* filtro por clase */}
        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filtrar horarios por clase">
          <button
            type="button"
            onClick={() => setFiltro(null)}
            aria-pressed={filtro === null}
            className={`meta border px-3 py-2 transition-colors ${
              filtro === null
                ? "border-gf-gold bg-gf-gold text-gf-black"
                : "border-white/15 text-gf-steel hover:border-gf-gold/60 hover:text-gf-bone"
            }`}
          >
            Todas
          </button>
          {FILAS.map((f) => (
            <button
              key={f.slug}
              type="button"
              onClick={() => setFiltro(filtro === f.slug ? null : f.slug)}
              aria-pressed={filtro === f.slug}
              className={`meta border px-3 py-2 transition-colors ${
                filtro === f.slug
                  ? "border-gf-gold bg-gf-gold text-gf-black"
                  : "border-white/15 text-gf-steel hover:border-gf-gold/60 hover:text-gf-bone"
              }`}
            >
              {f.clase}
            </button>
          ))}
        </div>

        {/* panel de control: denso, mono, sin bordes de tabla */}
        <div className="mt-6 overflow-hidden border border-white/10">
          <div className="meta hidden grid-cols-[10rem_1fr_1fr] gap-4 border-b border-white/10 bg-gf-carbon px-5 py-3 text-gf-steel md:grid">
            <span>Clase</span>
            <span>Lunes a jueves</span>
            <span>Viernes</span>
          </div>

          <ul>
            {filas.map((f) => {
              const activa = proxima?.slug === f.slug || enCurso?.slug === f.slug;
              return (
                <li
                  key={f.slug}
                  className={`grid grid-cols-1 gap-2 border-b border-white/10 px-5 py-4 last:border-b-0 md:grid-cols-[10rem_1fr_1fr] md:gap-4 md:items-baseline ${
                    activa ? "bg-gf-gold/10" : ""
                  }`}
                >
                  <span className="display text-h3 text-gf-bone">{f.clase}</span>

                  <span className="meta flex flex-wrap gap-x-3 gap-y-1 text-gf-bone/85">
                    {f.franjas.map((fr) => (
                      <span key={fr.inicio}>
                        {fr.inicio}–{fr.fin}
                      </span>
                    ))}
                  </span>

                  <span className="meta flex flex-wrap gap-x-3 gap-y-1 text-gf-steel">
                    <span className="md:hidden">Viernes:</span>
                    {f.viernes.length ? (
                      f.viernes.map((fr) => (
                        <span key={fr.inicio} className="text-gf-gold-hi">
                          {fr.inicio}–{fr.fin}
                        </span>
                      ))
                    ) : (
                      <span>—</span>
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="meta mt-4 text-gf-steel">
          Los viernes las clases cambian de horario. Domingos: entrenamiento libre 08:00–18:00.
        </p>
      </div>
    </section>
  );
}
