"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, type RefObject } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { puedeCargar3D, prefiereMenosMovimiento } from "@/lib/motion";
import { useCondicionCliente } from "@/lib/navegador";
import { ISOTIPO_ALTO, ISOTIPO_ANCHO, ISOTIPO_PATH } from "@/lib/isotipo";

const ForjaEscena = dynamic(() => import("./ForjaEscena"), { ssr: false });

/** Holgura alrededor del isotipo para que quepan el canto y el filo de neon. */
const AIRE = 14;
const VIEWBOX = `${-AIRE} ${-AIRE} ${ISOTIPO_ANCHO + AIRE * 2} ${ISOTIPO_ALTO + AIRE * 2}`;

/**
 * Fallback sin WebGL: el mismo relato contado con un frente de pulido.
 * El acero se vuelve oro de abajo hacia arriba con el scroll. Es lo que ven
 * movil, las maquinas modestas, los navegadores sin WebGL y quien pide
 * movimiento reducido.
 *
 * Se pinta desde su propio ScrollTrigger, no en un bucle de animacion
 * permanente: fuera de la seccion no gasta ni un frame.
 */
function ForjaPlana({ contenedor }: { contenedor: RefObject<HTMLElement | null> }) {
  const paradas = useRef<(SVGStopElement | null)[]>([]);

  useEffect(() => {
    const el = contenedor.current;
    if (!el) return;

    // `offset` es un atributo SVG: no admite calc() ni variables CSS, asi que
    // el frente de pulido se escribe como numero.
    const pintar = (p: number) => {
      const frente = Math.max(0, Math.min(1, p)) * 1.4 - 0.2; // entra por abajo, sale por arriba
      const offsets = [frente - 0.26, frente, frente + 0.14];
      paradas.current.forEach((s, i) => {
        s?.setAttribute("offset", String(Math.max(0, Math.min(1, offsets[i]))));
      });
    };

    if (prefiereMenosMovimiento()) {
      pintar(1);
      return;
    }

    pintar(0);
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => pintar(self.progress),
    });
    return () => st.kill();
  }, [contenedor]);

  return (
    <svg viewBox={VIEWBOX} className="h-auto w-[min(64vw,26rem)]" aria-hidden>
      <defs>
        {/* acero en bruto: no es un gris plano, tiene direccion de luz */}
        <linearGradient id="forja-acero" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#63636B" />
          <stop offset="0.42" stopColor="#3A3A41" />
          <stop offset="1" stopColor="#26262B" />
        </linearGradient>

        {/* el frente de pulido: sus paradas las mueve el scroll */}
        <linearGradient id="forja-metal" x1="0" y1="1" x2="0.35" y2="0">
          <stop ref={(n) => void (paradas.current[0] = n)} offset="0" stopColor="#EFC056" />
          <stop ref={(n) => void (paradas.current[1] = n)} offset="0" stopColor="#CBAB46" />
          <stop
            ref={(n) => void (paradas.current[2] = n)}
            offset="0.02"
            stopColor="#7A5C10"
            stopOpacity="0"
          />
          <stop offset="1" stopColor="#7A5C10" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="forja-brillo" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* canto extruido: cuatro copias escalonadas hacen el espesor del metal */}
      {[
        [10, "#131317"],
        [7.5, "#17171C"],
        [5, "#1C1C22"],
        [2.5, "#212128"],
      ].map(([d, color]) => (
        <path
          key={d}
          fillRule="evenodd"
          d={ISOTIPO_PATH}
          fill={color as string}
          transform={`translate(${d} ${(d as number) * 1.15})`}
        />
      ))}

      {/* cara: acero, encima el oro que avanza, encima el especular */}
      <path fillRule="evenodd" d={ISOTIPO_PATH} fill="url(#forja-acero)" />
      <path fillRule="evenodd" d={ISOTIPO_PATH} fill="url(#forja-metal)" />
      <path fillRule="evenodd" d={ISOTIPO_PATH} fill="url(#forja-brillo)" />

      {/* filo frio: la luz de neon de la sala pegando en el canto */}
      <path
        fillRule="evenodd"
        d={ISOTIPO_PATH}
        fill="none"
        stroke="#5854D3"
        strokeWidth="1.5"
        opacity="0.75"
        transform="translate(-1.5 -1.5)"
      />
    </svg>
  );
}

/**
 * ELEMENTO FIRMA — la forja.
 *
 * Va pegada (sticky) a lo largo del bloque hero → manifiesto, que es
 * exactamente el tramo en el que el metal se pule: el acero entra en el hero
 * y sale hecho oro cuando aparece la frase de marca.
 */
export function Forja({ contenedor }: { contenedor: RefObject<HTMLElement | null> }) {
  const progreso = useRef(0);

  // la puerta de rendimiento se evalua ya en el cliente: en el servidor
  // siempre gana el fallback, que es lo que debe verse sin JS
  const con3D = useCondicionCliente(puedeCargar3D);

  // avance del pulido que consume la escena 3D
  useEffect(() => {
    const el = contenedor.current;
    if (!el || !con3D) return;
    if (prefiereMenosMovimiento()) {
      progreso.current = 1;
      return;
    }
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => void (progreso.current = self.progress),
    });
    return () => st.kill();
  }, [contenedor, con3D]);

  return (
    <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden>
      <div className="sticky top-0 flex h-[100svh] items-center justify-end overflow-hidden">
        <div className="relative h-[70vh] w-[min(62vw,46rem)] translate-x-[14%] lg:translate-x-[10%]">
          {con3D ? (
            <ForjaEscena progreso={progreso} />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <ForjaPlana contenedor={contenedor} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
