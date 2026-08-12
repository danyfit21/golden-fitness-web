/**
 * Horarios reales del gimnasio. Reconstruidos en HTML: la pieza grafica de
 * Instagram es solo la fuente del dato.
 *
 * Formato de hora: "HH:MM" en 24h, hora de Cuenca (America/Guayaquil).
 * dias: 1 = lunes ... 7 = domingo (ISO).
 */

export type Franja = { inicio: string; fin: string };
export type BloqueClase = {
  clase: string;
  slug: string;
  dias: number[];
  franjas: Franja[];
  nota?: string;
};

export const horarioGeneral = [
  { etiqueta: "Lunes a viernes", dias: [1, 2, 3, 4, 5], inicio: "05:00", fin: "23:00" },
  { etiqueta: "Sábados y domingos", dias: [6, 7], inicio: "08:00", fin: "18:00" },
] as const;

/** Clases de lunes a jueves (el viernes tiene horario propio, ver abajo). */
export const horarioClases: BloqueClase[] = [
  {
    clase: "Bailoterapia",
    slug: "bailoterapia",
    dias: [1, 2, 3, 4],
    franjas: [
      { inicio: "07:00", fin: "08:00" },
      { inicio: "18:30", fin: "19:30" },
      { inicio: "19:30", fin: "20:30" },
    ],
  },
  {
    clase: "Spinning",
    slug: "spinning",
    dias: [1, 2, 3, 4],
    franjas: [
      { inicio: "06:00", fin: "07:00" },
      { inicio: "19:00", fin: "20:00" },
      { inicio: "20:00", fin: "21:00" },
    ],
  },
  {
    clase: "Fitboxing",
    slug: "fitboxing",
    dias: [1, 2, 3, 4],
    franjas: [{ inicio: "20:30", fin: "21:30" }],
  },
  {
    clase: "Funcional",
    slug: "funcional",
    dias: [1, 2, 3, 4],
    franjas: [{ inicio: "06:00", fin: "07:00" }],
  },
];

/** Los viernes cambian de horario: es un dato que la gente pregunta siempre. */
export const horarioViernes: BloqueClase[] = [
  {
    clase: "Bailoterapia",
    slug: "bailoterapia",
    dias: [5],
    franjas: [{ inicio: "19:00", fin: "20:00" }],
  },
  {
    clase: "Spinning",
    slug: "spinning",
    dias: [5],
    franjas: [{ inicio: "19:00", fin: "20:00" }],
  },
  {
    clase: "Fitboxing",
    slug: "fitboxing",
    dias: [5],
    franjas: [{ inicio: "20:00", fin: "21:00" }],
  },
];

export const casaAbierta = {
  titulo: "Entrena gratis todos los domingos",
  inicio: "08:00",
  fin: "18:00",
  dia: "Domingo",
};

/** Devuelve todas las franjas de un dia ISO, ya ordenadas por hora. */
export function clasesDelDia(diaIso: number): { clase: string; slug: string; franja: Franja }[] {
  const fuente = diaIso === 5 ? horarioViernes : horarioClases;
  return fuente
    .filter((b) => b.dias.includes(diaIso))
    .flatMap((b) => b.franjas.map((franja) => ({ clase: b.clase, slug: b.slug, franja })))
    .sort((a, b) => a.franja.inicio.localeCompare(b.franja.inicio));
}
