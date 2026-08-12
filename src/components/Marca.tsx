import { ISOTIPO_PATH, ISOTIPO_VIEWBOX } from "@/lib/isotipo";

/** Isotipo G/F vectorizado del logotipo original. */
export function Isotipo({ className, titulo }: { className?: string; titulo?: string }) {
  return (
    <svg
      viewBox={ISOTIPO_VIEWBOX}
      className={className}
      fill="currentColor"
      role={titulo ? "img" : "presentation"}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
    >
      <path fillRule="evenodd" d={ISOTIPO_PATH} />
    </svg>
  );
}

/**
 * Numero de seccion en vertical. Aqui el orden significa algo: la pagina es un
 * recorrido de decision, del "qué hay" al "cómo pago".
 */
export function MarcaSeccion({ numero, texto }: { numero: string; texto: string }) {
  return (
    <div
      className="meta pointer-events-none absolute left-0 top-0 hidden select-none items-center gap-3 lg:flex"
      style={{ writingMode: "vertical-rl" }}
      aria-hidden
    >
      <span className="text-gf-gold">{numero}</span>
      <span className="h-10 w-px bg-current opacity-40" />
      <span>{texto}</span>
    </div>
  );
}

/* --------------------------------------------------------------- iconos ----
   Trazo fino, dibujados a mano. Nada de packs genericos ni emojis de interfaz. */

const props = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function Icono({ nombre, className }: { nombre: string; className?: string }) {
  const trazos: Record<string, React.ReactNode> = {
    pesas: (
      <>
        <path d="M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10" {...props} />
      </>
    ),
    silbato: (
      <>
        <circle cx="9" cy="13" r="5" {...props} />
        <path d="M14 11h7l-2 3h-5M9 5v3" {...props} />
      </>
    ),
    vaso: (
      <>
        <path d="M7 6h10l-1.2 13a1.5 1.5 0 0 1-1.5 1.4h-4.6A1.5 1.5 0 0 1 8.2 19zM7.6 11h8.8" {...props} />
        <path d="M12 3v3" {...props} />
      </>
    ),
    auto: (
      <>
        <path d="M4 15v3M20 15v3M3 15l1.6-5.2A2 2 0 0 1 6.5 8.4h11a2 2 0 0 1 1.9 1.4L21 15v2H3z" {...props} />
        <path d="M6.5 12.5h11" {...props} />
      </>
    ),
    ducha: (
      <>
        <path d="M6 20V7a3 3 0 0 1 6 0M10 8h9l-2 3h-7" {...props} />
        <path d="M13 15v1M16 14v2M19 15v1" {...props} />
      </>
    ),
    reloj: (
      <>
        <circle cx="12" cy="12" r="8" {...props} />
        <path d="M12 7.5V12l3 2" {...props} />
      </>
    ),
    pin: (
      <>
        <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" {...props} />
        <circle cx="12" cy="10" r="2.6" {...props} />
      </>
    ),
    whatsapp: (
      <>
        <path d="M3.8 20.2 5 16.5A7.8 7.8 0 1 1 8 19.3z" {...props} />
        <path d="M8.9 9.2c.3 2.3 2.4 4.4 4.7 4.7l.9-1.3 1.9.9c-.2 1-1 1.6-2 1.6-2.9 0-6.4-3.5-6.4-6.4 0-1 .6-1.8 1.6-2l.9 1.9z" {...props} />
      </>
    ),
    instagram: (
      <>
        <rect x="4" y="4" width="16" height="16" rx="4.5" {...props} />
        <circle cx="12" cy="12" r="3.6" {...props} />
        <circle cx="16.8" cy="7.2" r="0.9" fill="currentColor" />
      </>
    ),
    tiktok: (
      <>
        <path d="M14 4v10.2a3.3 3.3 0 1 1-2.6-3.2" {...props} />
        <path d="M14 4c.4 2.2 1.9 3.6 4.2 3.8" {...props} />
      </>
    ),
    facebook: (
      <>
        <path d="M14.5 8.4h2.2M14.5 8.4V6.9c0-1 .6-1.6 1.6-1.6h1.1" {...props} />
        <path d="M14.5 8.4V19M11 11.6h6" {...props} />
      </>
    ),
    flecha: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" {...props} />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      {trazos[nombre] ?? trazos.flecha}
    </svg>
  );
}
