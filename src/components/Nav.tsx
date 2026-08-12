"use client";

import { useEffect, useState } from "react";
import { Isotipo, Icono } from "./Marca";
import { BotonMagnetico } from "./Interaccion";
import { gimnasio } from "@/content/gimnasio";
import { MSG, waLink } from "@/lib/whatsapp";
import { EASE } from "@/lib/motion";

const ENLACES = [
  { href: "#clases", texto: "Clases" },
  { href: "#planes", texto: "Planes" },
  { href: "#suplementos", texto: "Suplementos" },
  { href: "#horarios", texto: "Horarios" },
  { href: "#ubicacion", texto: "Ubicación" },
];

export function Nav() {
  const [solido, setSolido] = useState(false);
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState<string>("");

  useEffect(() => {
    const alScroll = () => setSolido(window.scrollY > 24);
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  // el item activo se marca segun la seccion realmente visible
  useEffect(() => {
    const secciones = ENLACES.map((e) => document.querySelector(e.href)).filter(Boolean) as Element[];
    const obs = new IntersectionObserver(
      (entradas) => {
        const visible = entradas.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActivo(`#${visible.target.id}`);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.2, 0.6] },
    );
    secciones.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  // el overlay movil bloquea el scroll y se cierra con Esc
  useEffect(() => {
    if (!abierto) return;
    document.body.style.overflow = "hidden";
    const alTeclado = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", alTeclado);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", alTeclado);
    };
  }, [abierto]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
          solido ? "border-b border-white/10 bg-gf-black/80 backdrop-blur-md" : "border-b border-transparent"
        }`}
        style={{ transitionTimingFunction: EASE.css }}
      >
        <nav
          className="mx-auto flex h-16 max-w-[100rem] items-center justify-between px-5 md:h-[4.5rem] md:px-8"
          aria-label="Navegación principal"
        >
          <a href="#inicio" className="flex items-center gap-3" aria-label="Golden Fitness, inicio">
            <Isotipo className="h-6 w-auto text-gf-gold md:h-7" titulo="Golden Fitness" />
          </a>

          <ul className="hidden items-center gap-8 lg:flex">
            {ENLACES.map((e) => (
              <li key={e.href}>
                <a
                  href={e.href}
                  aria-current={activo === e.href ? "true" : undefined}
                  className="group relative block py-2 text-sm text-gf-bone/85 transition-colors hover:text-gf-bone"
                >
                  {e.texto}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px bg-gf-gold transition-[width] duration-300 ${
                      activo === e.href ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                    style={{ transitionTimingFunction: EASE.css }}
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <BotonMagnetico
              href={waLink(MSG.general())}
              cursor="Escribir"
              className="hidden bg-gf-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-gf-black transition-colors hover:bg-gf-gold-hi md:inline-block"
            >
              Empieza ahora
            </BotonMagnetico>

            <button
              type="button"
              onClick={() => setAbierto(true)}
              className="flex h-10 w-10 items-center justify-center lg:hidden"
              aria-label="Abrir menú"
              aria-expanded={abierto}
            >
              <span className="relative block h-3 w-6">
                <span className="absolute left-0 top-0 h-px w-full bg-gf-bone" />
                <span className="absolute bottom-0 left-0 h-px w-2/3 bg-gf-gold" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {/* Overlay movil a pantalla completa. Cerrado sale del árbol de
          accesibilidad y del orden de tabulación: un `aria-modal` en un diálogo
          oculto deja inerte el resto de la página para un lector de pantalla. */}
      <div
        className={`fixed inset-0 z-[60] bg-gf-black transition-[opacity,visibility] duration-400 lg:hidden ${
          abierto ? "visible opacity-100" : "invisible opacity-0"
        }`}
        style={{ transitionTimingFunction: EASE.css }}
        role={abierto ? "dialog" : undefined}
        aria-modal={abierto || undefined}
        aria-label="Menú"
        inert={!abierto}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <Isotipo className="h-6 w-auto text-gf-gold" />
          <button
            type="button"
            onClick={() => setAbierto(false)}
            className="meta text-gf-bone"
            aria-label="Cerrar menú"
          >
            Cerrar
          </button>
        </div>

        <ul className="mt-6 px-5">
          {ENLACES.map((e, i) => (
            <li
              key={e.href}
              className="border-b border-white/10 transition-[transform,opacity] duration-500"
              style={{
                transitionDelay: abierto ? `${80 + i * 55}ms` : "0ms",
                transform: abierto ? "translateY(0)" : "translateY(24px)",
                opacity: abierto ? 1 : 0,
                transitionTimingFunction: EASE.css,
              }}
            >
              <a
                href={e.href}
                onClick={() => setAbierto(false)}
                className="display block py-5 text-h2 text-gf-bone"
              >
                {e.texto}
              </a>
            </li>
          ))}
        </ul>

        <div className="absolute inset-x-0 bottom-0 area-segura px-5 pb-6">
          <a
            href={waLink(MSG.general())}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-4 flex items-center justify-center gap-2 bg-gf-gold px-5 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-gf-black"
          >
            <Icono nombre="whatsapp" className="h-5 w-5" />
            Empieza ahora
          </a>
          <a href={gimnasio.mapa} target="_blank" rel="noopener noreferrer" className="meta block text-gf-steel">
            {gimnasio.direccion}
          </a>
        </div>
      </div>
    </>
  );
}
