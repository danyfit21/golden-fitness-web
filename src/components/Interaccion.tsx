"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useCondicionCliente } from "@/lib/navegador";
import { gsap } from "@/lib/gsap";
import { DUR, EASE, prefiereMenosMovimiento } from "@/lib/motion";

/* ------------------------------------------------------- boton magnetico ---
   Solo los dos CTA primarios. Radio 60 px, desplazamiento maximo 8 px.
   En ningun otro elemento del sitio. */
export function BotonMagnetico({
  href,
  children,
  className = "",
  externo = true,
  onClick,
  cursor,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  externo?: boolean;
  onClick?: () => void;
  /** Etiqueta que muestra el cursor fino al pasar por encima. */
  cursor?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefiereMenosMovimiento()) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const RADIO = 60;
    const MAX = 8;
    const mover = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);
      const limite = Math.max(r.width, r.height) / 2 + RADIO;
      if (dist > limite) {
        gsap.to(el, { x: 0, y: 0, duration: DUR.base, ease: EASE.out });
        return;
      }
      const f = Math.min(1, 1 - dist / limite) * MAX;
      gsap.to(el, { x: (dx / dist || 0) * f, y: (dy / dist || 0) * f, duration: DUR.fast, ease: EASE.out });
    };

    window.addEventListener("mousemove", mover, { passive: true });
    return () => {
      window.removeEventListener("mousemove", mover);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, []);

  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(cursor ? { "data-cursor": cursor } : {})}
      className={className}
    >
      {children}
    </a>
  );
}

/* ------------------------------------------------------------- cursor ------
   Puntero fino en desktop. Solo cambia sobre elementos accionables, que se
   marcan con data-cursor="Comprar" | "Reservar" | "Arrastra". En touch no
   existe. */
export function CursorFino() {
  const punto = useRef<HTMLDivElement>(null);
  const [etiqueta, setEtiqueta] = useState<string | null>(null);

  // puntero fino y sin movimiento reducido: si no, este componente no existe
  const activo = useCondicionCliente(
    () => !prefiereMenosMovimiento() && !window.matchMedia("(pointer: coarse)").matches,
  );

  useEffect(() => {
    if (!activo) return;

    const el = punto.current;
    if (!el) return;
    const posicionar = gsap.quickTo(el, "x", { duration: 0.18, ease: "power3.out" });
    const posicionarY = gsap.quickTo(el, "y", { duration: 0.18, ease: "power3.out" });

    const mover = (e: MouseEvent) => {
      posicionar(e.clientX);
      posicionarY(e.clientY);
      const objetivo = (e.target as HTMLElement)?.closest?.("[data-cursor]") as HTMLElement | null;
      setEtiqueta(objetivo?.dataset.cursor ?? null);
    };
    window.addEventListener("mousemove", mover, { passive: true });
    return () => window.removeEventListener("mousemove", mover);
  }, [activo]);

  if (!activo) return null;

  return (
    <div
      ref={punto}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden -translate-x-1/2 -translate-y-1/2 lg:block"
    >
      <div
        className="flex items-center justify-center rounded-full border border-gf-gold-hi bg-gf-black/60 backdrop-blur-sm transition-[width,height] duration-300"
        style={{
          width: etiqueta ? 74 : 10,
          height: etiqueta ? 74 : 10,
          transitionTimingFunction: EASE.css,
        }}
      >
        <span
          className="meta text-[0.625rem] text-gf-gold-hi transition-opacity duration-200"
          style={{ opacity: etiqueta ? 1 : 0 }}
        >
          {etiqueta}
        </span>
      </div>
    </div>
  );
}
