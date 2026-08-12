"use client";

import { useRef } from "react";
import { Hero } from "./Hero";
import { Manifiesto } from "./Manifiesto";
import { Forja } from "./Forja";

/**
 * Hero y manifiesto comparten un mismo contenedor porque comparten una misma
 * escena: el elemento firma queda pegado a lo largo de los dos y su progreso
 * de pulido es el progreso de scroll de este bloque. El acero entra en el
 * hero y sale hecho oro justo cuando aparece la frase de marca.
 */
export function BloqueForja() {
  const contenedor = useRef<HTMLDivElement>(null);

  return (
    <div ref={contenedor} className="relative">
      <Forja contenedor={contenedor} />
      <Hero />
      <Manifiesto />
    </div>
  );
}
