"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { MarcaSeccion, Icono, Isotipo } from "./Marca";
import { Aparecer, Contador, Revelar } from "./Movimiento";
import { EASE } from "@/lib/motion";
import { gimnasio, redes } from "@/content/gimnasio";
import { amenities } from "@/content/amenities";
import { casaAbierta, horarioGeneral } from "@/content/horarios";
import { testimonios } from "@/content/testimonios";
import { clases } from "@/content/clases";
import { MSG, waLink } from "@/lib/whatsapp";
import blur from "@/content/blur.json";

const b = blur as Record<string, string>;

/* ------------------------------------------------------- casa abierta ----- */
export function CasaAbierta() {
  return (
    <section id="domingo" className="relative mx-auto w-full max-w-[100rem] scroll-mt-20 px-5 py-24 md:px-8 md:py-32">
      <MarcaSeccion numero="06" texto="PRUEBA GRATIS" />

      <Aparecer className="relative overflow-hidden border border-white/10 bg-gf-carbon lg:ml-16">
        <Image
          src="/fotos/bailoterapia.webp"
          alt=""
          fill
          sizes="100vw"
          placeholder="blur"
          blurDataURL={b["/fotos/bailoterapia.webp"]}
          className="object-cover opacity-25"
        />
        <div className="relative grid gap-10 p-7 md:grid-cols-[1.1fr_0.9fr] md:p-12">
          <div>
            <p className="meta text-gf-gold">Casa abierta</p>
            <h2 className="display mt-3 text-h1 text-gf-bone">{casaAbierta.titulo}</h2>
            <p className="display mt-5 text-h2 oro-metal">
              {casaAbierta.inicio} — {casaAbierta.fin}
            </p>
            <p className="mt-4 max-w-md text-body text-gf-bone/75">
              Vienes, entrenas y decides después. Sin inscripción y sin compromiso.
            </p>
            <a
              href={waLink(MSG.domingo())}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Escribir"
              className="mt-7 inline-flex items-center gap-2 bg-gf-gold px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-gf-black transition-colors hover:bg-gf-gold-hi"
            >
              <Icono nombre="whatsapp" className="h-4 w-4" />
              Vengo este domingo
            </a>
          </div>

          <div>
            <p className="meta text-gf-steel">Incluye</p>
            <ul className="mt-4 space-y-4">
              {amenities.map((a) => (
                <li key={a.nombre} className="flex items-start gap-4">
                  <Icono nombre={a.icono} className="mt-0.5 h-6 w-6 shrink-0 text-gf-gold" />
                  <span>
                    <span className="block text-sm text-gf-bone">{a.nombre}</span>
                    <span className="meta text-gf-steel">{a.detalle}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Aparecer>
    </section>
  );
}

/* ---------------------------------------------------------- comunidad ----- */
export function Comunidad() {
  const horasEntreSemana =
    Number(horarioGeneral[0].fin.slice(0, 2)) - Number(horarioGeneral[0].inicio.slice(0, 2));

  const datos = [
    { valor: gimnasio.anios, sufijo: "", texto: `años en ${gimnasio.ciudad}` },
    { valor: gimnasio.sedes, sufijo: "", texto: "sede, la de siempre" },
    { valor: clases.length, sufijo: "", texto: "disciplinas incluidas" },
    { valor: horasEntreSemana, sufijo: "h", texto: "abiertos entre semana" },
  ];

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-gf-carbon py-24 md:py-32">
      <Image
        src="/fotos/comunidad.webp"
        alt=""
        fill
        sizes="100vw"
        placeholder="blur"
        blurDataURL={b["/fotos/comunidad.webp"]}
        className="object-cover object-center opacity-20"
      />

      <div className="relative mx-auto max-w-[100rem] px-5 md:px-8">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="lg:ml-16">
            <p className="meta text-gf-gold">07 — Comunidad</p>
            <Revelar as="h2" className="display mt-3 max-w-3xl text-h1 text-gf-bone">
              Dos años siendo el gimnasio al que la gente vuelve
            </Revelar>

            <dl className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
              {datos.map((d) => (
                <div key={d.texto}>
                  <dt className="display text-h1 oro-metal leading-none">
                    <Contador hasta={d.valor} sufijo={d.sufijo} />
                  </dt>
                  <dd className="meta mt-2 text-gf-steel">{d.texto}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative hidden justify-self-end lg:block">
            <Image
              src="/gente/mujer.webp"
              alt=""
              width={872}
              height={1300}
              sizes="26vw"
              className="h-auto w-[22rem] drop-shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------- testimonios ----- */
export function Testimonios() {
  // Sin testimonios reales, la seccion no existe. No se inventan.
  if (testimonios.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-[100rem] px-5 py-24 md:px-8">
      <p className="meta text-gf-gold">Lo que dicen</p>
      <ul className="mt-8 grid gap-6 md:grid-cols-3">
        {testimonios.map((t) => (
          <li key={t.nombre} className="border border-white/10 bg-gf-carbon p-6">
            <p className="text-body text-gf-bone/85">“{t.texto}”</p>
            <p className="meta mt-4 text-gf-gold">{t.nombre}</p>
            <p className="meta text-gf-steel">{t.detalle}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------------------------------------------------------- ubicacion ----- */
export function Ubicacion() {
  const [mapa, setMapa] = useState(false);

  return (
    <section id="ubicacion" className="relative mx-auto w-full max-w-[100rem] scroll-mt-20 px-5 py-24 md:px-8 md:py-32">
      <MarcaSeccion numero="08" texto="UBICACIÓN" />

      <div className="lg:ml-16">
        <p className="meta text-gf-gold">08 — Ubicación</p>
        <Revelar as="h2" className="display mt-3 max-w-6xl text-h1 text-gf-bone">
          {gimnasio.direccion}
        </Revelar>
        <p className="mt-3 text-body text-gf-bone/70">
          {gimnasio.ciudad}, {gimnasio.pais}. Con parqueadero propio.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.4fr_0.6fr]">
          {/* el mapa no se carga hasta que lo pides: ni peso ni cookies de
              terceros sin que el usuario haga nada */}
          <div className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-gf-carbon">
            {mapa ? (
              <iframe
                title={`Mapa de ${gimnasio.nombreLargo}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full grayscale-[0.3]"
                src="https://www.google.com/maps?q=Golden+Fitness+Av.+de+las+Am%C3%A9ricas+y+Camino+Viejo+a+Ba%C3%B1os,+Cuenca,+Ecuador&output=embed"
              />
            ) : (
              <button
                type="button"
                onClick={() => setMapa(true)}
                className="group relative flex h-full w-full flex-col items-center justify-center gap-4"
                aria-label="Cargar el mapa de Google"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 opacity-40"
                  style={{
                    backgroundImage:
                      "linear-gradient(var(--borde-sutil) 1px, transparent 1px), linear-gradient(90deg, var(--borde-sutil) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                />
                <span
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(60% 50% at 50% 50%, color-mix(in srgb, var(--color-gf-gold) 16%, transparent), transparent 70%)",
                  }}
                />
                <Icono nombre="pin" className="relative h-10 w-10 text-gf-gold" />
                <span className="meta relative text-gf-bone">{gimnasio.direccion}</span>
                <span className="relative border border-gf-bone/30 px-5 py-3 text-xs uppercase tracking-[0.12em] text-gf-bone transition-colors group-hover:border-gf-gold group-hover:text-gf-gold-hi">
                  Ver mapa
                </span>
              </button>
            )}
          </div>

          <div className="flex flex-col justify-between gap-6 border border-white/10 p-6">
            <div>
              <p className="meta text-gf-steel">Datos prácticos</p>
              <ul className="mt-4 space-y-3">
                {[
                  "Parqueadero propio, sin costo",
                  "Duchas y vestidores",
                  "Bar nutricional en el local",
                  `Lunes a viernes ${horarioGeneral[0].inicio}–${horarioGeneral[0].fin}`,
                  `Fines de semana ${horarioGeneral[1].inicio}–${horarioGeneral[1].fin}`,
                ].map((d) => (
                  <li key={d} className="flex gap-3 text-sm text-gf-bone/80">
                    <span className="mt-2 h-px w-3 shrink-0 bg-gf-gold" aria-hidden />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <a
                href={gimnasio.mapa}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-gf-gold px-6 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-gf-black transition-colors hover:bg-gf-gold-hi"
              >
                Cómo llegar
                <span aria-hidden>→</span>
              </a>
              <a
                href={waLink(MSG.ubicacion())}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 border border-gf-bone/30 px-6 py-4 text-xs uppercase tracking-[0.12em] text-gf-bone transition-colors hover:border-gf-gold hover:text-gf-gold-hi"
              >
                Preguntar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- footer ----- */
export function Footer() {
  const ENLACES = [
    { href: "#clases", texto: "Clases" },
    { href: "#planes", texto: "Planes" },
    { href: "#suplementos", texto: "Suplementos" },
    { href: "#horarios", texto: "Horarios" },
    { href: "#ubicacion", texto: "Ubicación" },
  ];

  return (
    <footer className="border-t border-white/10 bg-gf-black pb-28 pt-16 md:pb-16">
      <div className="mx-auto max-w-[100rem] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.6fr_0.6fr_0.8fr]">
          <div>
            <Isotipo className="h-10 w-auto text-gf-gold" titulo="Golden Fitness" />
            <p className="display mt-5 text-h3 text-gf-bone">{gimnasio.frase}</p>
            <p className="meta mt-4 max-w-xs text-gf-steel">
              Gimnasio en {gimnasio.ciudad}. {gimnasio.direccion}.
            </p>
          </div>

          <nav aria-label="Pie de página">
            <p className="meta text-gf-gold">Navegación</p>
            <ul className="mt-4 space-y-2">
              {ENLACES.map((e) => (
                <li key={e.href}>
                  <a href={e.href} className="text-sm text-gf-bone/75 transition-colors hover:text-gf-gold-hi">
                    {e.texto}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="meta text-gf-gold">Horario</p>
            <ul className="mt-4 space-y-2">
              {horarioGeneral.map((h) => (
                <li key={h.etiqueta} className="text-sm text-gf-bone/75">
                  {h.etiqueta}
                  <span className="meta mt-0.5 block text-gf-steel">
                    {h.inicio} — {h.fin}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="meta text-gf-gold">Contacto</p>
            <ul className="mt-4 space-y-2">
              <li>
                <a
                  href={waLink(MSG.general())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gf-bone/75 transition-colors hover:text-gf-gold-hi"
                >
                  WhatsApp {gimnasio.telefono}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${gimnasio.email}`}
                  className="text-sm text-gf-bone/75 transition-colors hover:text-gf-gold-hi"
                >
                  {gimnasio.email}
                </a>
              </li>
              <li>
                <a
                  href={gimnasio.mapa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-gf-bone/75 transition-colors hover:text-gf-gold-hi"
                >
                  Cómo llegar
                </a>
              </li>
            </ul>

            <ul className="mt-6 flex gap-3">
              {redes.map((r) => (
                <li key={r.nombre}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={r.nombre}
                    className="flex h-10 w-10 items-center justify-center border border-white/15 text-gf-bone transition-colors hover:border-gf-gold hover:text-gf-gold-hi"
                  >
                    <Icono nombre={r.nombre.toLowerCase()} className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="meta text-gf-steel">
            © {new Date().getFullYear()} {gimnasio.nombreLargo}
          </p>
          <p className="meta text-gf-steel">{gimnasio.metodosPago.join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------- CTAs persistentes ------ */
export function CtasPersistentes() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const alScroll = () => setVisible(window.scrollY > window.innerHeight * 0.85);
    alScroll();
    window.addEventListener("scroll", alScroll, { passive: true });
    return () => window.removeEventListener("scroll", alScroll);
  }, []);

  return (
    <>
      {/* desktop: discreto, aparece despues del hero */}
      <a
        href={waLink(MSG.general())}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp"
        className={`fixed bottom-6 right-6 z-40 hidden h-14 w-14 items-center justify-center border border-gf-gold/50 bg-gf-black/85 text-gf-gold backdrop-blur transition-[opacity,transform] duration-500 hover:bg-gf-gold hover:text-gf-black md:flex ${
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
        }`}
        style={{ transitionTimingFunction: EASE.css }}
      >
        <Icono nombre="whatsapp" className="h-6 w-6" />
      </a>

      {/* movil: es el que convierte en este negocio */}
      <div className="area-segura fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-white/10 bg-white/10 pt-px md:hidden">
        <a
          href="#suplementos"
          className="flex items-center justify-center gap-2 bg-gf-black px-4 py-4 text-xs uppercase tracking-[0.12em] text-gf-bone"
        >
          Suplementos
        </a>
        <a
          href={waLink(MSG.general())}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-gf-gold px-4 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-gf-black"
        >
          <Icono nombre="whatsapp" className="h-4 w-4" />
          Empieza ahora
        </a>
      </div>
    </>
  );
}
