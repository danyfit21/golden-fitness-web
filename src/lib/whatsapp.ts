import { gimnasio } from "@/content/gimnasio";
import { formatearPrecio } from "./formato";
import type { Suplemento } from "@/content/suplementos";
import type { Plan } from "@/content/planes";

const PHONE = gimnasio.whatsapp;

export function waLink(message: string) {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

/**
 * Plantillas de mensaje. El objetivo es que el equipo reciba el mensaje tan
 * completo que solo tenga que responder con la disponibilidad y la forma de
 * pago. Nada de "Hola, información".
 */
export const MSG = {
  general: () =>
    "Hola Golden Fitness 👋 Vengo desde la página web y quiero empezar a entrenar. ¿Me ayudan con la información para inscribirme?",

  plan: (nombre: string, precio: string) =>
    `Hola Golden Fitness 👋 Vengo desde la página web y quiero afiliarme al ${nombre} (${precio}). ¿Me ayudan a completar mi inscripción?`,

  familiar: () =>
    "Hola Golden Fitness 👋 Vengo desde la página web y me interesa la Promoción Familiar ($30 mensual por persona desde 3 familiares). ¿Qué necesito para aplicar?",

  clase: (clase: string, horario: string) =>
    `Hola Golden Fitness 👋 Vengo desde la página web y quiero reservar un cupo en ${clase} (${horario}). ¿Tienen disponibilidad?`,

  domingo: () =>
    "Hola Golden Fitness 👋 Vengo desde la página web y quiero ir a entrenar gratis este domingo. ¿Qué debo llevar?",

  suplemento: (producto: string, presentacion: string, precio: string) =>
    `Hola Golden Fitness 👋 Vengo desde la página web y quiero comprar ${producto} (${presentacion}) — ${precio}. ¿Me confirman disponibilidad y la forma de pago para cerrar la compra?`,

  reposicion: (producto: string) =>
    `Hola Golden Fitness 👋 Vengo desde la página web y quiero que me avisen cuando vuelva a haber ${producto}.`,

  ubicacion: () =>
    "Hola Golden Fitness 👋 Quiero confirmar cómo llegar al gimnasio y los horarios de hoy.",
};

/* -- Envoltorios tipados: la vista no arma strings, solo pasa el dato -------- */

export const linkPlan = (plan: Plan) =>
  waLink(MSG.plan(`${plan.nombre} de ${plan.etiqueta}`, formatearPrecio(plan.precio)));

export const linkSuplemento = (s: Suplemento) =>
  s.disponible
    ? waLink(
        MSG.suplemento(
          `${s.nombre} de ${s.marca}`,
          s.presentacion,
          formatearPrecio(s.precio),
        ),
      )
    : waLink(MSG.reposicion(`${s.nombre} de ${s.marca}`));

export const linkClase = (clase: string, horario: string) => waLink(MSG.clase(clase, horario));
