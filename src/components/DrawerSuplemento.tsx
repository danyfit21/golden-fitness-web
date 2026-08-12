"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { EASE } from "@/lib/motion";
import { Icono } from "./Marca";
import { costoPorToma, avisoLegal, type Suplemento } from "@/content/suplementos";
import { linkSuplemento } from "@/lib/whatsapp";
import { formatearPrecio, precioUnitario } from "@/lib/formato";

/**
 * Detalle del producto en panel lateral: no cambia de pagina, no recarga.
 * Se cierra con Esc, con clic fuera y con el boton, y el foco queda atrapado
 * dentro mientras esta abierto.
 */
export function DrawerSuplemento({
  producto,
  onCerrar,
}: {
  producto: Suplemento | null;
  onCerrar: () => void;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const cerrar = useRef<HTMLButtonElement>(null);
  const previo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!producto) return;

    previo.current = document.activeElement as HTMLElement;
    document.body.style.overflow = "hidden";
    cerrar.current?.focus();

    const alTeclado = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onCerrar();
        return;
      }
      if (e.key !== "Tab") return;
      const foco = panel.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!foco?.length) return;
      const primero = foco[0];
      const ultimo = foco[foco.length - 1];
      if (e.shiftKey && document.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    };

    window.addEventListener("keydown", alTeclado);
    return () => {
      window.removeEventListener("keydown", alTeclado);
      document.body.style.overflow = "";
      previo.current?.focus?.();
    };
  }, [producto, onCerrar]);

  const abierto = Boolean(producto);
  const coste = producto ? costoPorToma(producto) : null;

  return (
    <div className={`fixed inset-0 z-[80] ${abierto ? "visible" : "invisible"}`} inert={!abierto}>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Cerrar detalle"
        onClick={onCerrar}
        className={`absolute inset-0 h-full w-full cursor-default bg-gf-black/70 backdrop-blur-sm transition-opacity duration-400 ${
          abierto ? "opacity-100" : "opacity-0"
        }`}
        style={{ transitionTimingFunction: EASE.css }}
      />

      <div
        ref={panel}
        role={abierto ? "dialog" : undefined}
        aria-modal={abierto || undefined}
        aria-label={producto ? `${producto.nombre} de ${producto.marca}` : undefined}
        className={`absolute right-0 top-0 flex h-full w-full max-w-[34rem] flex-col border-l border-white/10 bg-gf-carbon transition-transform duration-500 ${
          abierto ? "translate-x-0" : "translate-x-full"
        }`}
        style={{ transitionTimingFunction: EASE.css }}
      >
        {producto && (
          <>
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <p className="meta text-gf-gold">{producto.marca}</p>
              <button ref={cerrar} type="button" onClick={onCerrar} className="meta text-gf-bone hover:text-gf-gold-hi">
                Cerrar
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain">
              <div className="halo-oro relative flex h-64 items-center justify-center bg-gf-black">
                <Image
                  src={producto.imagen}
                  alt={producto.alt}
                  width={520}
                  height={520}
                  sizes="34rem"
                  className="packshot relative z-10 h-56 w-auto object-contain"
                />
              </div>

              <div className="px-6 py-7">
                <h2 className="display text-h2 text-gf-bone">{producto.nombre}</h2>
                <p className="mt-2 text-body text-gf-gold-hi">{producto.titular}</p>
                <p className="mt-4 text-sm leading-relaxed text-gf-bone/75">{producto.descripcion}</p>

                <div className="mt-7 flex flex-wrap items-baseline gap-x-5 gap-y-1">
                  <p className="display text-h1 oro-metal leading-none">{formatearPrecio(producto.precio)}</p>
                  {coste && (
                    <p className="meta text-gf-steel">
                      {precioUnitario(coste)} por {producto.unidadToma}
                    </p>
                  )}
                </div>

                <Bloque titulo="Ficha técnica" items={producto.specs} />
                <Bloque titulo="Beneficios" items={producto.beneficios} />
                {producto.paraQuien && <Bloque titulo="Para quién es" items={producto.paraQuien} />}

                {producto.ingredientes && (
                  <section className="mt-7">
                    <p className="meta text-gf-steel">Ingredientes</p>
                    <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                      {producto.ingredientes.map((i) => (
                        <div key={i.nombre} className="border-b border-white/5 pb-2">
                          <dt className="text-sm text-gf-bone">{i.nombre}</dt>
                          <dd className="meta text-gf-steel">{i.funcion}</dd>
                        </div>
                      ))}
                    </dl>
                  </section>
                )}

                <section className="mt-7">
                  <p className="meta text-gf-steel">Modo de uso</p>
                  <p className="mt-2 text-sm text-gf-bone/80">{producto.modoDeUso}</p>
                </section>

                {producto.alergenos && <p className="meta mt-4 text-gf-steel">{producto.alergenos}</p>}
                {producto.nota && (
                  <p className="mt-6 border-l-2 border-gf-gold pl-4 text-sm text-gf-bone/70">{producto.nota}</p>
                )}

                <p className="meta mt-8 leading-relaxed text-gf-steel">{avisoLegal}</p>
              </div>
            </div>

            <div className="area-segura border-t border-white/10 bg-gf-carbon px-6 pt-4">
              <a
                href={linkSuplemento(producto)}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center justify-center gap-2 px-6 py-4 text-sm font-semibold uppercase tracking-[0.12em] transition-colors ${
                  producto.disponible
                    ? "bg-gf-gold text-gf-black hover:bg-gf-gold-hi"
                    : "border border-gf-bone/30 text-gf-bone hover:border-gf-gold"
                }`}
              >
                <Icono nombre="whatsapp" className="h-4 w-4" />
                {producto.disponible ? "Comprar por WhatsApp" : "Avísame cuando llegue"}
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Bloque({ titulo, items }: { titulo: string; items: string[] }) {
  return (
    <section className="mt-7">
      <p className="meta text-gf-steel">{titulo}</p>
      <ul className="mt-3 space-y-2">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-sm text-gf-bone/80">
            <span className="mt-2 h-px w-3 shrink-0 bg-gf-gold" aria-hidden />
            {i}
          </li>
        ))}
      </ul>
    </section>
  );
}
