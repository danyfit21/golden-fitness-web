"use client";

import { useEffect, useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { DUR, EASE, STAGGER, TRIGGER_CONTENIDO, prefiereMenosMovimiento } from "@/lib/motion";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/* ------------------------------------------------------------------ Lenis --
   Scroll suave sincronizado con ScrollTrigger. Con movimiento reducido no se
   instancia siquiera: el navegador hace su scroll nativo. */
export function ScrollSuave({ children }: { children: ReactNode }) {
  useIsomorphicLayoutEffect(() => {
    document.documentElement.classList.add("js-listo");
    if (prefiereMenosMovimiento()) return;

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.6 });
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // los anclas del nav pasan por Lenis para que el salto tambien sea suave
    const alClic = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      if (id.length < 2) return;
      const destino = document.querySelector(id);
      if (!destino) return;
      e.preventDefault();
      lenis.scrollTo(destino as HTMLElement, { offset: -72 });
      history.replaceState(null, "", id);
    };
    document.addEventListener("click", alClic);

    return () => {
      document.removeEventListener("click", alClic);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

/* ---------------------------------------------------------------- revelado --
   Toda entrada combina mascara + traslacion. Nunca un fundido solo. */
type RevelarProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Por letras: reservado al titular del hero, en ningun otro sitio. */
  porLetras?: boolean;
};

export function Revelar({ children, as = "div", className, delay = 0, porLetras }: RevelarProps) {
  const ref = useRef<HTMLDivElement>(null);
  // el cast concreto evita que TS expanda toda la union de etiquetas HTML
  const Tag = as as "div";

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefiereMenosMovimiento()) {
      gsap.set(el, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const split = SplitText.create(el, {
        type: porLetras ? "lines,chars" : "lines",
        mask: "lines",
        linesClass: "linea-split",
      });
      gsap.set(el, { opacity: 1 });
      gsap.from(porLetras ? split.chars : split.lines, {
        yPercent: 110,
        duration: DUR.slow,
        ease: EASE.out,
        stagger: porLetras ? 0.018 : STAGGER,
        delay,
        scrollTrigger: { trigger: el, ...TRIGGER_CONTENIDO },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, porLetras]);

  return (
    <Tag ref={ref} className={className} data-oculto-hasta-revelar>
      {children}
    </Tag>
  );
}

/* Entrada de bloques que no son texto: mascara vertical + desplazamiento. */
export function Aparecer({
  children,
  className,
  delay = 0,
  indice = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  indice?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefiereMenosMovimiento()) {
      gsap.set(el, { opacity: 1, clipPath: "none" });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.set(el, { opacity: 1 });
      gsap.from(el, {
        yPercent: 12,
        clipPath: "inset(100% 0% 0% 0%)",
        duration: DUR.slow,
        ease: EASE.out,
        delay: delay + indice * STAGGER,
        scrollTrigger: { trigger: el, ...TRIGGER_CONTENIDO },
      });
    }, el);
    return () => ctx.revert();
  }, [delay, indice]);

  return (
    <div ref={ref} className={className} data-oculto-hasta-revelar>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------- parallax ----
   Profundidad real: cada capa a su velocidad. Si solo se mueve el fondo, no
   se usa. */
export function Capa({
  velocidad,
  children,
  className,
}: {
  velocidad: number;
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefiereMenosMovimiento()) return;
    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: -12 * velocidad * 10,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, el);
    return () => ctx.revert();
  }, [velocidad]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------- contador ----
   Solo para datos verificables. */
export function Contador({ hasta, sufijo = "" }: { hasta: number; sufijo?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefiereMenosMovimiento()) {
      el.textContent = `${hasta}${sufijo}`;
      return;
    }
    const ctx = gsap.context(() => {
      const dato = { v: 0 };
      gsap.to(dato, {
        v: hasta,
        duration: DUR.slow,
        ease: EASE.power,
        onUpdate: () => {
          el.textContent = `${Math.round(dato.v)}${sufijo}`;
        },
        scrollTrigger: { trigger: el, ...TRIGGER_CONTENIDO },
      });
    }, el);
    return () => ctx.revert();
  }, [hasta, sufijo]);

  return <span ref={ref}>0{sufijo}</span>;
}
