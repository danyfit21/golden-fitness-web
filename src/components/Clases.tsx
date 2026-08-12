"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { EASE, prefiereMenosMovimiento } from "@/lib/motion";
import { MarcaSeccion } from "./Marca";
import { clases } from "@/content/clases";
import { horarioClases, horarioViernes, horarioGeneral } from "@/content/horarios";
import { linkClase } from "@/lib/whatsapp";
import blur from "@/content/blur.json";

const b = blur as Record<string, string>;

/** Horarios reales de la clase, leidos del contenido. */
function horasDe(slug: string) {
  const semana = horarioClases.find((h) => h.slug === slug);
  const viernes = horarioViernes.find((h) => h.slug === slug);
  return {
    semana: semana?.franjas.map((f) => f.inicio) ?? [],
    viernes: viernes?.franjas.map((f) => f.inicio) ?? [],
    resumen:
      semana?.franjas.map((f) => `${f.inicio}–${f.fin}`).join(" · ") ??
      `${horarioGeneral[0].inicio}–${horarioGeneral[0].fin}`,
  };
}

/**
 * EL BLOQUE AZUL.
 *
 * Territorio visual aparte: fondo carbon y acento neon, el unico sitio del
 * sitio donde aparece el azul. Esa frontera de temperatura es lo que hace que
 * las clases infrautilizadas dejen de parecer una tarjeta mas del gimnasio.
 */
export function Clases() {
  const raiz = useRef<HTMLElement>(null);
  const pista = useRef<HTMLDivElement>(null);
  const [avance, setAvance] = useState(0);

  useLayoutEffect(() => {
    const el = raiz.current;
    const track = pista.current;
    if (!el || !track) return;
    if (prefiereMenosMovimiento()) return;

    const mm = gsap.matchMedia();

    // Solo en desktop se fija la seccion y el scroll vertical se traduce en
    // horizontal. En movil se usa scroll horizontal nativo con snap: no se
    // secuestra el gesto del dedo.
    mm.add("(min-width: 1024px)", () => {
      const recorrido = () => track.scrollWidth - window.innerWidth;

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: () => `+=${recorrido()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          gsap.set(track, { x: -recorrido() * self.progress });
          setAvance(self.progress);
        },
      });

      // el foco por teclado arrastra la seccion hasta el panel enfocado
      const alEnfocar = (e: FocusEvent) => {
        const panel = (e.target as HTMLElement).closest<HTMLElement>("[data-panel]");
        if (!panel) return;
        const i = Number(panel.dataset.panel);
        const total = clases.length - 1;
        const destino = st.start + (st.end - st.start) * (total ? i / total : 0);
        window.scrollTo({ top: destino, behavior: "smooth" });
      };
      track.addEventListener("focusin", alEnfocar);

      return () => {
        track.removeEventListener("focusin", alEnfocar);
        st.kill();
        gsap.set(track, { x: 0 });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={raiz}
      id="clases"
      className="relative overflow-hidden bg-gf-carbon py-20 lg:h-[100svh] lg:py-0"
      style={{ ["--color-acento" as string]: "var(--color-gf-neon)" }}
    >
      {/* tipografia en contorno: la palabra de fondo, no decoracion gratuita.
          Es lo que sostiene el bloque cuando los paneles se mueven. */}
      <span
        aria-hidden
        className="display contorno pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[26vw] leading-none text-gf-neon/45"
      >
        CLASES CLASES CLASES
      </span>

      <div className="relative z-10 mx-auto flex h-full max-w-[100rem] flex-col justify-center px-5 md:px-8">
        <MarcaSeccion numero="02" texto="CLASES" />

        <header className="mb-8 max-w-2xl lg:mb-10 lg:ml-16">
          <p className="meta text-gf-neon-hi">02 — Clases y áreas</p>
          <h2 className="display mt-3 text-h2 text-gf-bone">Lo que casi nadie sabe que tenemos</h2>
          <p className="mt-3 text-body text-gf-bone/70">
            Spinning, bailoterapia y fitboxing están incluidos en tu plan. Sin costo extra.
          </p>
        </header>

        {/* En movil: scroll horizontal nativo, con snap y sin pin. */}
        <div className="-mx-5 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:-mx-8 md:px-8 lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          <div
            ref={pista}
            className="flex snap-x snap-mandatory gap-4 lg:snap-none lg:will-change-transform"
            role="list"
          >
            {clases.map((c, i) => {
              const h = horasDe(c.slug);
              const destacada = c.prioridad === "alta";
              return (
                <article
                  key={c.slug}
                  data-panel={i}
                  role="listitem"
                  data-cursor="Reservar"
                  className={`group relative flex shrink-0 snap-start flex-col justify-end overflow-hidden ${
                    destacada ? "w-[78vw] sm:w-[58vw] lg:w-[34rem]" : "w-[70vw] sm:w-[46vw] lg:w-[26rem]"
                  } h-[26rem] lg:h-[27rem]`}
                >
                  <Image
                    src={c.foto}
                    alt={c.alt}
                    fill
                    sizes="(max-width: 1024px) 78vw, 34rem"
                    placeholder="blur"
                    blurDataURL={b[c.foto]}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{ transitionTimingFunction: EASE.css }}
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      destacada
                        ? "bg-gradient-to-t from-gf-black via-gf-black/55 to-transparent"
                        : "bg-gradient-to-t from-gf-black via-gf-black/70 to-gf-black/25"
                    }`}
                  />
                  {destacada && (
                    <div
                      aria-hidden
                      className="absolute inset-0 opacity-60 mix-blend-screen transition-opacity duration-500 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(120% 80% at 50% 110%, color-mix(in srgb, var(--color-gf-neon) 55%, transparent), transparent 62%)",
                      }}
                    />
                  )}

                  <div className="relative p-5 md:p-6">
                    {destacada && (
                      <span className="meta mb-3 inline-block border border-gf-neon-hi/60 px-2 py-1 text-gf-neon-hi">
                        Nuevo para ti
                      </span>
                    )}
                    <h3 className="display text-h2 text-gf-bone">{c.nombre}</h3>
                    <p className="mt-2 max-w-sm text-sm text-gf-bone/75">{c.que}</p>
                    <p className="mt-1 max-w-sm text-sm text-gf-bone/50">{c.paraQuien}</p>

                    <p className="meta mt-4 text-gf-bone/80">
                      {h.semana.length ? `L–J ${h.resumen}` : `L–V ${h.resumen}`}
                    </p>
                    {h.viernes.length > 0 && (
                      <p className="meta mt-1 text-gf-neon-hi">Vie {h.viernes.join(" · ")}</p>
                    )}

                    <a
                      href={linkClase(c.nombre, h.semana.length ? h.resumen : "horario general")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-2 border border-gf-bone/30 px-4 py-2.5 text-xs uppercase tracking-[0.12em] text-gf-bone transition-colors hover:border-gf-neon-hi hover:text-gf-neon-hi"
                    >
                      Reservar mi clase
                      <span aria-hidden>→</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* indicador de avance del recorrido horizontal */}
        <div className="mt-6 hidden items-center gap-4 lg:ml-16 lg:flex">
          <span className="meta text-gf-steel">Arrastra o baja</span>
          <span className="relative h-px w-56 bg-white/15" aria-hidden>
            <span
              className="absolute left-0 top-0 h-px bg-gf-neon-hi transition-[width] duration-150"
              style={{ width: `${Math.round(avance * 100)}%` }}
            />
          </span>
          <span className="meta text-gf-neon-hi">{String(Math.round(avance * 100)).padStart(2, "0")}%</span>
        </div>
      </div>
    </section>
  );
}
