"use client";

/**
 * Puentes hacia el navegador. Se resuelven con `useSyncExternalStore` en vez
 * de con `useState` + efecto: en el servidor devuelven el valor neutro, en el
 * cliente el real, y no provocan renders en cascada.
 */

import { useSyncExternalStore } from "react";

const sinSuscripcion = () => () => {};

/** Reloj que avisa cada `intervalo`. Devuelve null en el servidor. */
export function useReloj(intervalo = 60_000): number | null {
  return useSyncExternalStore(
    (avisar) => {
      const id = setInterval(avisar, intervalo);
      return () => clearInterval(id);
    },
    () => Math.floor(Date.now() / intervalo),
    () => null,
  );
}

/** true cuando el scroll vertical supera el umbral. */
export function usePasadoUmbral(umbral: number): boolean {
  return useSyncExternalStore(
    (avisar) => {
      window.addEventListener("scroll", avisar, { passive: true });
      window.addEventListener("resize", avisar, { passive: true });
      return () => {
        window.removeEventListener("scroll", avisar);
        window.removeEventListener("resize", avisar);
      };
    },
    () => window.scrollY > umbral,
    () => false,
  );
}

/** Evalua una condicion del entorno una sola vez, ya en el cliente. */
export function useCondicionCliente(condicion: () => boolean): boolean {
  return useSyncExternalStore(sinSuscripcion, condicion, () => false);
}
