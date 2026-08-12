"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { prefiereMenosMovimiento } from "@/lib/motion";
import { MarcaSeccion } from "./Marca";
import { Aparecer, Revelar } from "./Movimiento";
import {
  planesLargos,
  promociones,
  otrasOpciones,
  planFamiliar,
  mensualReferencia,
  ahorroPlan,
  type Plan,
} from "@/content/planes";
import { gimnasio } from "@/content/gimnasio";
import { linkPlan, MSG, waLink } from "@/lib/whatsapp";
import { precioCorto } from "@/lib/formato";

function Tarjeta({ plan, indice }: { plan: Plan; indice: number }) {
  const ahorro = ahorroPlan(plan);
  const principal = plan.destacado === "principal";
  const secundario = plan.destacado === "secundario";

  return (
    <article
      data-plan={indice}
      className={`relative bg-gf-carbon ${principal ? "borde-metal corte-logo" : "border border-white/10"} ${
        principal ? "p-7 md:p-10" : secundario ? "p-6 md:p-8" : "p-6"
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <div>
          <p className="meta text-gf-gold">{plan.etiqueta}</p>
          <h3 className={`display mt-1 text-gf-bone ${principal ? "text-h1" : "text-h2"}`}>{plan.nombre}</h3>
        </div>
        {ahorro > 0 && (
          <span className="meta border border-gf-gold/50 px-2.5 py-1 text-gf-gold-hi">
            Ahorras ${ahorro}
            {plan.meses === 12 ? " al año" : ""}
          </span>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <p className={`display ${principal ? "text-display" : "text-h1"} oro-metal leading-none`}>
          {precioCorto(plan.precio)}
        </p>
        <p className="meta text-gf-steel">{plan.mensualTexto}</p>
      </div>

      <ul className="mt-6 space-y-2">
        {plan.beneficios.map((b) => (
          <li key={b} className="flex gap-3 text-sm text-gf-bone/80">
            <span className="mt-2 h-px w-3 shrink-0 bg-gf-gold" aria-hidden />
            {b}
          </li>
        ))}
      </ul>

      {plan.nota && <p className="meta mt-5 text-gf-steel">{plan.nota}</p>}

      <a
        href={linkPlan(plan)}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="Escribir"
        className={`mt-7 inline-flex w-full items-center justify-center gap-2 px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] transition-colors ${
          principal
            ? "bg-gf-gold text-gf-black hover:bg-gf-gold-hi"
            : "border border-gf-bone/30 text-gf-bone hover:border-gf-gold hover:text-gf-gold-hi"
        }`}
      >
        Quiero este plan
        <span aria-hidden>→</span>
      </a>
    </article>
  );
}

export function Planes() {
  const raiz = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(0);

  // la columna izquierda reacciona al plan que se esta mirando
  useLayoutEffect(() => {
    const el = raiz.current;
    if (!el || prefiereMenosMovimiento()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-plan]").forEach((p, i) => {
        gsap.to(p, {
          scrollTrigger: {
            trigger: p,
            start: "top 60%",
            end: "bottom 40%",
            onToggle: (self) => self.isActive && setVisible(i),
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  const plan = planesLargos[Math.min(visible, planesLargos.length - 1)];
  const ahorro = ahorroPlan(plan);

  return (
    <section ref={raiz} id="planes" className="relative mx-auto w-full max-w-[100rem] px-5 py-24 md:px-8 md:py-32">
      <MarcaSeccion numero="04" texto="PLANES" />

      <div className="lg:ml-16">
        <p className="meta text-gf-gold">04 — Planes</p>

        <div className="mt-3 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* columna fija: el argumento y el ahorro calculado en vivo */}
          <div className="lg:sticky lg:top-28 lg:h-fit lg:self-start">
            <Revelar as="h2" className="display max-w-xl text-h2 text-gf-bone">
              Mientras más tiempo, más barato tu mes. Y más probable tu resultado.
            </Revelar>

            <div className="mt-8 border-l-2 border-gf-gold pl-5">
              <p className="meta text-gf-steel">Estás viendo</p>
              <p className="display mt-1 text-h3 text-gf-bone">
                {plan.nombre} <span className="text-gf-steel">·</span> {plan.etiqueta}
              </p>
              <p className="mt-3 text-sm text-gf-bone/70">
                Frente a pagar {precioCorto(mensualReferencia)} cada mes por separado, este plan te ahorra
              </p>
              <p className="display mt-2 text-h2 oro-metal leading-none">${ahorro}</p>
              <p className="meta mt-2 text-gf-steel">
                {plan.meses} meses · {plan.mensualTexto} · inscripción ${plan.inscripcion}
              </p>
            </div>

            <p className="meta mt-8 text-gf-steel">
              Aceptamos {gimnasio.metodosPago.join(" · ")}
            </p>
          </div>

          {/* columna que avanza */}
          <div className="space-y-6">
            {planesLargos.map((p, i) => (
              <Tarjeta key={p.slug} plan={p} indice={i} />
            ))}

            {/* promociones vigentes */}
            <div className="grid gap-6 sm:grid-cols-2">
              {promociones.map((p) => (
                <Aparecer key={p.slug} className="border border-white/10 bg-gf-carbon p-6">
                  <p className="meta text-gf-gold">{p.etiqueta}</p>
                  <h3 className="display mt-1 text-h3 text-gf-bone">{p.nombre}</h3>
                  <p className="display mt-3 text-h2 oro-metal leading-none">{precioCorto(p.precio)}</p>
                  <ul className="mt-4 space-y-1.5">
                    {p.beneficios.map((b) => (
                      <li key={b} className="text-sm text-gf-bone/75">
                        {b}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={linkPlan(p)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="meta mt-5 inline-block text-gf-bone underline decoration-gf-gold/50 underline-offset-4 hover:text-gf-gold-hi"
                  >
                    Quiero esta promo
                  </a>
                </Aparecer>
              ))}
            </div>

            {/* otras opciones: visibles, pero subordinadas */}
            <div className="border border-white/10 p-6">
              <p className="meta text-gf-steel">Otras opciones</p>
              <ul className="mt-4 divide-y divide-white/10">
                {otrasOpciones.map((o) => (
                  <li key={o.nombre} className="flex items-baseline justify-between gap-4 py-3">
                    <span className="meta text-gf-bone">{o.nombre}</span>
                    <span className="meta flex items-baseline gap-3">
                      {o.detalle && <span className="text-gf-steel">{o.detalle}</span>}
                      <span className="text-gf-gold-hi">{precioCorto(o.precio)}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* promocion familiar: bloque propio, condiciones a la vista */}
        <Aparecer className="mt-16 border border-gf-gold/30 bg-gradient-to-br from-gf-carbon to-gf-black p-7 md:mt-24 md:p-12">
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <p className="meta text-gf-gold">Promoción familiar</p>
              <h3 className="display mt-2 text-h1 text-gf-bone">Entrenen juntos, paguen menos</h3>
              <p className="mt-4 text-body text-gf-bone/75">{planFamiliar.resumen}</p>
              <p className="display mt-6 text-display oro-metal leading-none">
                ${planFamiliar.precioPorPersona}
              </p>
              <p className="meta mt-1 text-gf-steel">al mes por persona · desde {planFamiliar.desde} familiares</p>
            </div>

            <div>
              <p className="meta text-gf-steel">Condiciones</p>
              <ul className="mt-4 space-y-3">
                {planFamiliar.condiciones.map((c) => (
                  <li key={c} className="flex gap-3 text-sm text-gf-bone/80">
                    <span className="mt-2 h-px w-3 shrink-0 bg-gf-gold" aria-hidden />
                    {c}
                  </li>
                ))}
              </ul>
              <a
                href={waLink(MSG.familiar())}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 bg-gf-gold px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-gf-black transition-colors hover:bg-gf-gold-hi"
              >
                Aplicar a la promoción familiar
                <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        </Aparecer>
      </div>
    </section>
  );
}
