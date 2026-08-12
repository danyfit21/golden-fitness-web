/**
 * Planes y promociones. Los precios de esta lista son los unicos que se
 * publican en el sitio. El ahorro NO se escribe a mano: se calcula en
 * `ahorroAnual` / `ahorroPlan` a partir de `mensualReferencia`.
 */

export type Plan = {
  slug: string;
  nombre: string;
  etiqueta: string;
  meses: number;
  precio: number;
  /** Precio mostrado tal cual debe leerse, por si el /mes no es exacto. */
  mensualTexto: string;
  mensual: number;
  inscripcion: number;
  beneficios: string[];
  nota?: string;
  destacado?: "principal" | "secundario" | "terciario";
};

/** Referencia contra la que se calcula todo ahorro: la mensualidad suelta. */
export const mensualReferencia = 35;

export const planesLargos: Plan[] = [
  {
    slug: "gold-12-meses",
    nombre: "Plan GOLD",
    etiqueta: "12 meses",
    meses: 12,
    precio: 276,
    mensual: 23,
    mensualTexto: "$23/mes",
    inscripcion: 0,
    beneficios: [
      "12 meses de acceso completo",
      "Inscripción $0",
      "IVA incluido",
      "Acceso a todas las clases: spinning, bailoterapia, fitboxing y funcional",
    ],
    nota: "Aplican restricciones",
    destacado: "principal",
  },
  {
    slug: "black-6-meses",
    nombre: "Plan BLACK",
    etiqueta: "6 meses",
    meses: 6,
    precio: 152,
    mensual: 152 / 6,
    mensualTexto: "$25,33/mes",
    inscripcion: 0,
    beneficios: [
      "6 meses de acceso completo",
      "Inscripción $0",
      "Tarjeta de 4 sesiones para un amigo",
      "10 días gratis",
      "30 % de descuento en profilaxis (Dentalcor)",
    ],
    destacado: "secundario",
  },
  {
    slug: "fit-3-meses",
    nombre: "Plan FIT",
    etiqueta: "3 meses",
    meses: 3,
    precio: 84,
    mensual: 28,
    mensualTexto: "$28/mes",
    inscripcion: 0,
    beneficios: [
      "3 meses de acceso completo",
      "Inscripción $0",
      "Tarjeta de 4 sesiones para un amigo",
    ],
    destacado: "terciario",
  },
];

export const promociones: Plan[] = [
  {
    slug: "promo-4x100",
    nombre: "Promo 4x100",
    etiqueta: "4 meses",
    meses: 4,
    precio: 100,
    mensual: 25,
    mensualTexto: "$25/mes",
    inscripcion: 0,
    beneficios: [
      "4 meses pagando $25 mensuales",
      "Tarjeta de 4 sesiones",
      "Consulta odontológica y profilaxis dental (ARU Dental Studio)",
    ],
  },
  {
    slug: "promo-3x2",
    nombre: "Promo 3x2",
    etiqueta: "3 meses",
    meses: 3,
    precio: 90,
    mensual: 30,
    mensualTexto: "$45 x 2",
    inscripcion: 0,
    beneficios: ["Pagas 2 meses y el tercero es gratis", "$45 x 2 = $90"],
  },
];

export const planFamiliar = {
  slug: "promocion-familiar",
  nombre: "Promoción Familiar",
  precioPorPersona: 30,
  precioTexto: "$30/mes por persona",
  desde: 3,
  inscripcion: 0,
  resumen: "Desde 3 miembros de la familia. Inscripción $0.",
  condiciones: [
    "Aplica para familiares directos",
    "Los pagos deben realizarse el mismo día",
    "Válida mientras los 3 miembros mantengan su mensualidad activa",
  ],
};

/** Opciones sueltas: visibles, pero claramente subordinadas a los planes largos. */
export const otrasOpciones = [
  { nombre: "Mensual", precio: 35, detalle: "Inscripción $10" },
  { nombre: "Tarjeta 4 sesiones", precio: 12, detalle: "" },
  { nombre: "Sesión diaria", precio: 5, detalle: "" },
] as const;

/** Cuanto ahorra el plan frente a pagar la mensualidad suelta cada mes. */
export function ahorroPlan(plan: Plan): number {
  return Math.round(mensualReferencia * plan.meses - plan.precio);
}

/** Ahorro proyectado a un ano, para comparar planes de distinta duracion. */
export function ahorroAnual(plan: Plan): number {
  return Math.round((mensualReferencia - plan.precio / plan.meses) * 12);
}
