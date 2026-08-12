"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, SplitText } from "@/lib/gsap";
import { DUR, EASE, prefiereMenosMovimiento } from "@/lib/motion";
import { BotonMagnetico } from "./Interaccion";
import { Icono } from "./Marca";
import { gimnasio } from "@/content/gimnasio";
import { MSG, waLink } from "@/lib/whatsapp";
import { estadoApertura } from "@/lib/tiempo";
import blur from "@/content/blur.json";

const b = blur as Record<string, string>;

/** Estado real del local, en hora de Cuenca. Se calcula en cliente para que
 *  el dato sea el correcto tambien si la pagina esta cacheada. */
function EstadoEnVivo() {
  const [estado, setEstado] = useState<{ abierto: boolean; texto: string } | null>(null);

  useEffect(() => {
    const calcular = () => setEstado(estadoApertura());
    calcular();
    const id = setInterval(calcular, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!estado) return <span className="meta text-gf-steel">Horarios</span>;

  return (
    <span className="meta flex items-center gap-2 text-gf-bone">
      <span
        className={`h-1.5 w-1.5 rounded-full ${estado.abierto ? "bg-gf-gold-hi" : "bg-gf-steel"}`}
        aria-hidden
      />
      {estado.texto}
    </span>
  );
}

export function Hero() {
  const raiz = useRef<HTMLElement>(null);
  const foto = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = raiz.current;
    if (!el) return;
    if (prefiereMenosMovimiento()) return;

    const ctx = gsap.context(() => {
      // titular: unico sitio del sitio donde el reveal es por letras
      const titular = el.querySelector<HTMLElement>("[data-titular]")!;
      const split = SplitText.create(titular, { type: "lines,chars", mask: "lines" });
      gsap.set(titular, { opacity: 1 });

      const tl = gsap.timeline({ delay: 0.12 });
      tl.from(split.chars, { yPercent: 115, duration: DUR.slow, ease: EASE.out, stagger: 0.014 })
        .from(
          el.querySelectorAll("[data-recorte]"),
          { yPercent: 18, clipPath: "inset(100% 0 0 0)", duration: DUR.slow, ease: EASE.out, stagger: 0.08 },
          "-=0.55",
        )
        .from(
          el.querySelectorAll("[data-entra]"),
          { y: 18, opacity: 0, duration: DUR.base, ease: EASE.out, stagger: 0.07 },
          "-=0.45",
        );

      // la foto entra con un zoom-out corto: da peso, no efecto
      gsap.from(foto.current, { scale: 1.06, duration: 1.4, ease: EASE.power });

      // parallax de 4 velocidades reales
      const escena = { trigger: el, start: "top top", end: "bottom top", scrub: 1 } as const;
      gsap.to(foto.current, { yPercent: 15, ease: "none", scrollTrigger: escena });
      gsap.to(el.querySelector("[data-recorte='mujer']"), { yPercent: -60, ease: "none", scrollTrigger: escena });
      gsap.to(el.querySelector("[data-recorte='hombre']"), { yPercent: -34, ease: "none", scrollTrigger: escena });
      gsap.to(titular, { yPercent: -100, ease: "none", scrollTrigger: escena });

      // transicion al manifiesto: la foto se va bajo una mascara, sin corte seco
      gsap.to(foto.current, {
        clipPath: "inset(0% 0% 100% 0%)",
        ease: "none",
        scrollTrigger: { trigger: el, start: "bottom 90%", end: "bottom top", scrub: 1 },
      });
    }, el);

    return () => {
      ctx.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={raiz}
      id="inicio"
      className="relative flex h-[100svh] min-h-[38rem] flex-col justify-end overflow-hidden"
    >
      {/* 1 — fotografia real del local */}
      <div ref={foto} className="absolute inset-0 z-0" style={{ clipPath: "inset(0% 0% 0% 0%)" }}>
        <Image
          src="/fotos/hero-musculacion.webp"
          alt="Sala de pesas de Golden Fitness en Av. de las Américas, Cuenca"
          fill
          priority
          sizes="100vw"
          placeholder="blur"
          blurDataURL={b["/fotos/hero-musculacion.webp"]}
          className="object-cover object-center"
        />
        {/* Oscurecido direccional, no una capa plana: la izquierda se apaga
            para que el titular tenga contraste y la derecha se mantiene viva,
            que es donde estan la fotografia y el isotipo. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(10,10,10,0.94) 0%, rgba(10,10,10,0.72) 32%, rgba(10,10,10,0.30) 62%, rgba(10,10,10,0.12) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(10,10,10,0.8) 0%, rgba(10,10,10,0) 24%, rgba(10,10,10,0) 52%, rgba(10,10,10,0.88) 100%)",
          }}
        />
      </div>

      {/* 3 — recortes reales, composicion asimetrica (nunca simetricos ni centrados) */}
      <div
        data-recorte="mujer"
        className="pointer-events-none absolute bottom-0 right-[-6%] z-[3] w-[62vw] max-w-[34rem] sm:right-[2%] sm:w-[42vw] lg:right-[8%] lg:w-[26vw]"
      >
        <Image
          src="/gente/mujer.webp"
          alt=""
          width={872}
          height={1300}
          sizes="(max-width: 640px) 62vw, 30vw"
          className="h-auto w-full drop-shadow-[0_-10px_60px_rgba(88,84,211,0.35)]"
        />
      </div>
      <div
        data-recorte="hombre"
        className="pointer-events-none absolute bottom-[-8%] left-[-9%] z-[3] hidden w-[40vw] max-w-[34rem] opacity-80 lg:block"
      >
        <Image
          src="/gente/hombre.webp"
          alt=""
          width={1300}
          height={750}
          sizes="46vw"
          className="h-auto w-full drop-shadow-[0_-10px_60px_rgba(0,0,0,0.6)]"
        />
      </div>

      {/* 4/5/6 — titular monumental, subtitulo y doble CTA */}
      <div className="relative z-[4] mx-auto w-full max-w-[100rem] px-5 pb-[clamp(1.5rem,5vh,4rem)] md:px-8">
        <h1
          data-titular
          data-oculto-hasta-revelar
          className="display text-display text-gf-bone"
        >
          {/* cada linea es un bloque: asi el titular conserva sus tres lineas
              y SplitText no las reparte a su antojo */}
          <span className="block">Construye</span>
          <span className="block">tu mejor</span>
          <span className="block text-gf-gold-hi">versión</span>
        </h1>

        <p data-entra className="mt-5 max-w-2xl text-body text-gf-bone/80">
          Gimnasio en Cuenca. Musculación, spinning, bailoterapia y fitboxing.{" "}
          <span className="text-gf-bone">{gimnasio.direccion}.</span>
        </p>

        <div data-entra className="mt-6 flex flex-wrap items-center gap-3">
          <BotonMagnetico
            href={waLink(MSG.general())}
            cursor="Escribir"
            className="inline-flex items-center gap-2 bg-gf-gold px-7 py-4 text-sm font-semibold uppercase tracking-[0.12em] text-gf-black transition-colors hover:bg-gf-gold-hi"
          >
            <Icono nombre="whatsapp" className="h-4 w-4" />
            Empieza ahora
          </BotonMagnetico>

          <BotonMagnetico
            href="#domingo"
            externo={false}
            className="inline-flex items-center gap-2 border border-gf-bone/35 px-7 py-4 text-sm uppercase tracking-[0.12em] text-gf-bone transition-colors hover:border-gf-gold hover:text-gf-gold-hi"
          >
            Entrena gratis el domingo
          </BotonMagnetico>
        </div>
      </div>

      {/* 7 — barra de utilidad: estado real, direccion y avance de scroll */}
      <div className="relative z-[4] border-t border-white/10 bg-gf-black/45 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[100rem] items-center justify-between gap-4 px-5 py-3 md:px-8">
          <EstadoEnVivo />
          <a
            href={gimnasio.mapa}
            target="_blank"
            rel="noopener noreferrer"
            className="meta hidden items-center gap-2 text-gf-steel transition-colors hover:text-gf-gold-hi sm:flex"
          >
            <Icono nombre="pin" className="h-4 w-4" />
            {gimnasio.direccion}
          </a>
          <span className="relative block h-8 w-px shrink-0 bg-white/15" aria-hidden>
            <span className="absolute inset-x-0 top-0 h-3 animate-[bajar_2.2s_ease-in-out_infinite] bg-gf-gold" />
          </span>
        </div>
      </div>

      <style>{`@keyframes bajar { 0%{transform:translateY(-100%)} 60%,100%{transform:translateY(266%)} }`}</style>
    </section>
  );
}
