"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { DUR, EASE, prefiereMenosMovimiento } from "@/lib/motion";
import { MarcaSeccion } from "./Marca";

/**
 * Manifiesto. Es el tramo en el que el metal del elemento firma se pule.
 * Tres afirmaciones cortas, una por vez. Sin parrafos largos.
 */
const AFIRMACIONES = [
  { n: "01", texto: "La disciplina no se siente. Se construye repetición a repetición." },
  { n: "02", texto: "Nadie levanta solo. Aquí entrenas rodeado, no observado." },
  { n: "03", texto: "El resultado llega cuando el plan dura más que las ganas." },
];

export function Manifiesto() {
  const raiz = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = raiz.current;
    if (!el || prefiereMenosMovimiento()) return;

    const ctx = gsap.context(() => {
      const frases = gsap.utils.toArray<HTMLElement>("[data-frase]");
      frases.forEach((f) => {
        gsap.from(f, {
          yPercent: 40,
          opacity: 0,
          duration: DUR.base,
          ease: EASE.out,
          scrollTrigger: { trigger: f, start: "top 78%", once: true },
        });
      });

      gsap.from("[data-cierre]", {
        yPercent: 60,
        opacity: 0,
        duration: DUR.slow,
        ease: EASE.out,
        scrollTrigger: { trigger: "[data-cierre]", start: "top 85%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={raiz}
      id="manifiesto"
      className="relative z-[3] mx-auto min-h-[150vh] w-full max-w-[100rem] px-5 py-32 md:px-8"
      aria-label="Manifiesto"
    >
      <MarcaSeccion numero="01" texto="MANIFIESTO" />

      <div className="ml-0 max-w-3xl lg:ml-16">
        <ol className="space-y-24 md:space-y-40">
          {AFIRMACIONES.map((a) => (
            <li key={a.n} data-frase className="flex gap-5 md:gap-8">
              <span className="meta mt-3 shrink-0 text-gf-gold">{a.n}</span>
              <p className="display text-h2 text-gf-bone" style={{ textWrap: "balance" }}>
                {a.texto}
              </p>
            </li>
          ))}
        </ol>

        <div data-cierre className="mt-32 md:mt-48">
          <p className="display text-h1 oro-metal">Construye tu mejor versión</p>
          <a
            href="#planes"
            className="meta mt-6 inline-flex items-center gap-2 text-gf-steel transition-colors hover:text-gf-gold-hi"
          >
            Ver planes
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
