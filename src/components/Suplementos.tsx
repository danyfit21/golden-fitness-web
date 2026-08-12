"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { MarcaSeccion } from "./Marca";
import { Aparecer, Revelar } from "./Movimiento";
import { EASE } from "@/lib/motion";
import { suplementos, costoPorToma, avisoLegal, type Suplemento } from "@/content/suplementos";
import { formatearPrecio, precioUnitario } from "@/lib/formato";

const DrawerSuplemento = dynamic(
  () => import("./DrawerSuplemento").then((m) => m.DrawerSuplemento),
  { ssr: false },
);

/**
 * SUPLEMENTOS — la conversion mas importante del sitio.
 *
 * Tratamiento editorial, no e-commerce generico: dos escalas, composicion
 * asimetrica y el mismo halo dorado para los cinco packshots, que es lo que
 * hace que tres marcas distintas se lean como una sola familia.
 */
export function Suplementos() {
  const [abierto, setAbierto] = useState<Suplemento | null>(null);

  const abrir = useCallback((s: Suplemento) => {
    setAbierto(s);
    history.replaceState(null, "", `#suplemento-${s.slug}`);
  }, []);

  const cerrar = useCallback(() => {
    setAbierto(null);
    history.replaceState(null, "", "#suplementos");
  }, []);

  // enlace directo desde Instagram o desde el chat: la ficha se abre sola
  useEffect(() => {
    const slug = location.hash.match(/^#suplemento-(.+)$/)?.[1];
    if (!slug) return;
    const s = suplementos.find((x) => x.slug === slug);
    if (s) setTimeout(() => setAbierto(s), 400);
  }, []);

  const heroes = suplementos.filter((s) => s.escala === "heroe");
  const fichas = suplementos.filter((s) => s.escala === "ficha");

  return (
    <section id="suplementos" className="relative mx-auto w-full max-w-[100rem] px-5 py-24 md:px-8 md:py-32">
      <MarcaSeccion numero="05" texto="SUPLEMENTOS" />

      <div className="lg:ml-16">
        <p className="meta text-gf-gold">05 — Suplementos</p>
        <Revelar as="h2" className="display mt-3 max-w-4xl text-h1 text-gf-bone">
          La otra mitad del resultado
        </Revelar>
        <p className="mt-4 max-w-xl text-body text-gf-bone/70">
          Cinco productos, elegidos uno por uno. Se compran aquí mismo: eliges y cierras por WhatsApp.
        </p>

        {/* heroes: mayor ticket, doble altura, el envase rompe el borde */}
        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {heroes.map((s, i) => (
            <Aparecer
              key={s.slug}
              indice={i}
              className={i === 0 ? "lg:col-span-7" : "lg:col-span-5"}
            >
              <Ficha s={s} alto="h-[34rem] md:h-[36rem]" grande onAbrir={abrir} />
            </Aparecer>
          ))}

          {fichas.map((s, i) => (
            <Aparecer key={s.slug} indice={i} className="lg:col-span-4">
              <Ficha s={s} alto="h-[24rem]" onAbrir={abrir} />
            </Aparecer>
          ))}
        </div>

        <p className="meta mt-8 max-w-3xl leading-relaxed text-gf-steel">{avisoLegal}</p>
      </div>

      <DrawerSuplemento producto={abierto} onCerrar={cerrar} />
    </section>
  );
}

function Ficha({
  s,
  alto,
  grande,
  onAbrir,
}: {
  s: Suplemento;
  alto: string;
  grande?: boolean;
  onAbrir: (s: Suplemento) => void;
}) {
  const coste = costoPorToma(s);

  return (
    <article
      id={`suplemento-${s.slug}`}
      className={`group relative flex ${alto} scroll-mt-24 flex-col justify-end overflow-hidden border border-white/10 bg-gf-carbon transition-colors hover:border-gf-gold/40 ${
        s.disponible ? "" : "grayscale"
      }`}
    >
      {/* ambiente solo en el green juice, recortado para que el protagonista
          sea el producto del catalogo */}
      {s.slug === "vivify-green-juice" && (
        <Image
          src="/fotos/vivify-2.webp"
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover opacity-20"
        />
      )}

      {/* fresas del sabor: unico acento decorativo permitido */}
      {s.slug === "hydro-protein-professional-beverly" && (
        <Image
          src="/productos/acento-fresas.webp"
          alt=""
          width={420}
          height={420}
          sizes="420px"
          className="pointer-events-none absolute right-[6%] top-[8%] w-[38%] max-w-[16rem] rotate-6 opacity-45 blur-[1px] transition-transform duration-500 group-hover:-translate-y-2"
          style={{ transitionTimingFunction: EASE.css }}
        />
      )}

      <div className="halo-oro pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[46%] items-center justify-center md:h-[58%]">
        <Image
          src={s.imagen}
          alt={s.alt}
          width={620}
          height={620}
          sizes={grande ? "(max-width: 1024px) 70vw, 30rem" : "(max-width: 1024px) 60vw, 18rem"}
          className={`packshot relative z-10 w-auto object-contain transition-transform duration-500 group-hover:-translate-y-2 ${
            grande ? "h-[100%] md:h-[112%]" : "h-[94%] md:h-[104%]"
          }`}
          style={{ transitionTimingFunction: EASE.css }}
        />
      </div>

      <div className="relative z-10 mt-auto bg-gradient-to-t from-gf-carbon via-gf-carbon/95 to-transparent p-5 pt-10 md:p-6 md:pt-12">
        <p className="meta text-gf-steel">{s.marca}</p>
        <h3 className={`display mt-1 text-gf-bone ${grande ? "text-h2" : "text-h3"}`}>{s.nombre}</h3>
        {grande && <p className="mt-2 max-w-md text-sm text-gf-bone/70">{s.titular}</p>}

        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
          <p className={`display oro-metal leading-none ${grande ? "text-h1" : "text-h2"}`}>
            {formatearPrecio(s.precio)}
          </p>
          <p className="meta text-gf-steel">
            {s.presentacion}
            {coste ? ` · ${precioUnitario(coste)}/${s.unidadToma}` : ""}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAbrir(s)}
          data-cursor={s.disponible ? "Comprar" : "Ver"}
          className="mt-5 inline-flex items-center gap-2 border border-gf-bone/25 px-4 py-2.5 text-xs uppercase tracking-[0.12em] text-gf-bone transition-colors hover:border-gf-gold hover:text-gf-gold-hi"
          aria-label={`Ver ${s.nombre} de ${s.marca}`}
        >
          {s.disponible ? "Ver y comprar" : "Agotado · avísame"}
          <span aria-hidden>→</span>
        </button>
      </div>
    </article>
  );
}
