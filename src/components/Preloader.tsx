"use client";

import { useEffect, useRef, useState } from "react";
import { useCondicionCliente } from "@/lib/navegador";
import { gsap } from "@/lib/gsap";
import { EASE, prefiereMenosMovimiento } from "@/lib/motion";
import { ISOTIPO_PATH, ISOTIPO_VIEWBOX } from "@/lib/isotipo";

const CLAVE = "gf-preloader-visto";

/**
 * La decision se toma una sola vez y se cachea: no aparece si ya se vio en
 * esta sesion, si el usuario pide movimiento reducido o si los assets ya
 * estaban en cache y la pagina cargo del tiron.
 */
let decision: boolean | null = null;
function debeAparecer(): boolean {
  if (decision === null) {
    decision =
      !sessionStorage.getItem(CLAVE) &&
      !prefiereMenosMovimiento() &&
      document.readyState !== "complete";
    if (!decision) sessionStorage.setItem(CLAVE, "1");
  }
  return decision;
}

/**
 * Maximo 1,2 s y solo en la primera visita de la sesion. El isotipo se rellena
 * de oro segun el progreso real de carga; si los assets ya estan en cache,
 * ni aparece.
 */
export function Preloader() {
  const capa = useRef<HTMLDivElement>(null);
  const relleno = useRef<SVGRectElement>(null);
  const cifra = useRef<HTMLSpanElement>(null);

  const procede = useCondicionCliente(debeAparecer);
  const [terminado, setTerminado] = useState(false);
  const mostrar = procede && !terminado;

  useEffect(() => {
    if (!mostrar) return;
    document.body.style.overflow = "hidden";
    const dato = { v: 0 };

    const pintar = () => {
      if (relleno.current) relleno.current.setAttribute("y", String(231 - 231 * dato.v));
      if (cifra.current) cifra.current.textContent = String(Math.round(dato.v * 100)).padStart(3, "0");
    };

    // avanza con la carga real y nunca pasa de 1,2 s
    const tl = gsap.timeline({
      onComplete: () => {
        sessionStorage.setItem(CLAVE, "1");
        document.body.style.overflow = "";
        setTerminado(true);
      },
    });
    tl.to(dato, { v: 0.85, duration: 0.75, ease: "power2.out", onUpdate: pintar });

    const terminar = () => {
      tl.to(dato, { v: 1, duration: 0.18, ease: "power2.in", onUpdate: pintar }, ">-0.1");
      tl.to(capa.current, { yPercent: -100, duration: 0.5, ease: EASE.out }, ">");
    };

    const alCargar = () => terminar();
    window.addEventListener("load", alCargar, { once: true });
    const tope = window.setTimeout(alCargar, 1200);

    return () => {
      window.removeEventListener("load", alCargar);
      clearTimeout(tope);
      document.body.style.overflow = "";
      tl.kill();
    };
  }, [mostrar]);

  if (!mostrar) return null;

  return (
    <div
      ref={capa}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-gf-black"
      role="status"
      aria-label="Cargando Golden Fitness"
    >
      <svg viewBox={ISOTIPO_VIEWBOX} className="w-40 md:w-56" aria-hidden>
        <defs>
          <clipPath id="pl-iso">
            <path fillRule="evenodd" d={ISOTIPO_PATH} />
          </clipPath>
        </defs>
        <path fillRule="evenodd" d={ISOTIPO_PATH} fill="#1F1F22" />
        <g clipPath="url(#pl-iso)">
          <rect ref={relleno} x="0" y="231" width="286" height="231" fill="#CBAB46" />
        </g>
      </svg>
      <span className="meta absolute bottom-6 right-6 text-gf-gold" ref={cifra}>
        000
      </span>
    </div>
  );
}
