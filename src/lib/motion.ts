/**
 * Sistema de movimiento. Un solo lenguaje para todo el sitio.
 *
 * La regla: entradas rapidas, salidas cortas. El movimiento tiene que leerse
 * como fuerza y precision, no como un fundido lento.
 * Ningun componente escribe duraciones ni easings sueltos.
 */

export const EASE = {
  out: "expo.out", // entradas
  power: "power4.out", // desplazamientos
  css: "cubic-bezier(0.16, 1, 0.3, 1)", // transiciones CSS
} as const;

export const DUR = { fast: 0.35, base: 0.6, slow: 0.9 } as const;

export const STAGGER = 0.06;

/** Punto de disparo estandar para contenido que aparece una sola vez. */
export const TRIGGER_CONTENIDO = { start: "top 80%", once: true } as const;

/** Velocidades de parallax por capa. Nunca se mueve una sola capa. */
export const PARALLAX = {
  fondo: 0.15,
  textura: 0.35,
  sujeto: 0.6,
  tipografia: 1.0,
} as const;

/** Estado de entrada por defecto: mascara + traslacion, nunca opacidad sola. */
export const ENTRADA_DESDE = {
  yPercent: 110,
  opacity: 1,
} as const;

export function prefiereMenosMovimiento(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** ¿Este navegador puede crear un contexto WebGL? Se comprueba una sola vez. */
let soporteWebGL: boolean | null = null;
function hayWebGL(): boolean {
  if (soporteWebGL !== null) return soporteWebGL;
  try {
    const lienzo = document.createElement("canvas");
    soporteWebGL = Boolean(
      lienzo.getContext("webgl2") ?? lienzo.getContext("webgl"),
    );
  } catch {
    soporteWebGL = false;
  }
  return soporteWebGL;
}

/**
 * Puerta de rendimiento del elemento firma en 3D: solo en pantallas grandes,
 * sin preferencia de movimiento reducido, con CPU suficiente y con WebGL
 * realmente disponible (hay navegadores y politicas que lo bloquean). Si no
 * pasa, el sitio cuenta la misma historia con el fallback en SVG.
 *
 * El resultado se cachea porque lo consume `useSyncExternalStore`, que exige
 * que la lectura devuelva siempre el mismo valor entre renders.
 */
let decision3D: boolean | null = null;
export function puedeCargar3D(): boolean {
  if (typeof window === "undefined") return false;
  if (decision3D !== null) return decision3D;
  decision3D =
    !prefiereMenosMovimiento() &&
    window.innerWidth >= 1024 &&
    (navigator.hardwareConcurrency ?? 0) >= 4 &&
    hayWebGL();
  return decision3D;
}
