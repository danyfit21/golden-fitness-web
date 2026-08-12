/**
 * Hora real de Cuenca. Todo lo que diga "abierto ahora" o "próxima clase" se
 * calcula aqui, en zona America/Guayaquil, para que el dato sea el mismo lo
 * mire quien lo mire y desde donde lo mire.
 */

import { gimnasio } from "@/content/gimnasio";
import { horarioGeneral, clasesDelDia, type Franja } from "@/content/horarios";

const TZ = gimnasio.zonaHoraria;

export type AhoraCuenca = { diaIso: number; minutos: number; hhmm: string };

/** Momento actual traducido a la zona del gimnasio. */
export function ahoraEnCuenca(base = new Date()): AhoraCuenca {
  const partes = new Intl.DateTimeFormat("en-GB", {
    timeZone: TZ,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(base);

  const get = (t: string) => partes.find((p) => p.type === t)?.value ?? "";
  const dias: Record<string, number> = { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 };
  const diaIso = dias[get("weekday")] ?? 1;
  const h = parseInt(get("hour"), 10);
  const m = parseInt(get("minute"), 10);

  return { diaIso, minutos: h * 60 + m, hhmm: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}` };
}

export const aMinutos = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

const NOMBRE_DIA = ["", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];

function franjaGeneral(diaIso: number) {
  return horarioGeneral.find((h) => (h.dias as readonly number[]).includes(diaIso))!;
}

export type EstadoApertura = {
  abierto: boolean;
  /** "ABIERTO AHORA · Cierra 23:00" o "CERRADO · Abre mañana 05:00" */
  texto: string;
};

export function estadoApertura(ahora = ahoraEnCuenca()): EstadoApertura {
  const hoy = franjaGeneral(ahora.diaIso);
  const abre = aMinutos(hoy.inicio);
  const cierra = aMinutos(hoy.fin);

  if (ahora.minutos >= abre && ahora.minutos < cierra) {
    return { abierto: true, texto: `Abierto ahora · Cierra ${hoy.fin}` };
  }
  if (ahora.minutos < abre) {
    return { abierto: false, texto: `Cerrado · Abre hoy ${hoy.inicio}` };
  }
  const manana = franjaGeneral((ahora.diaIso % 7) + 1);
  return { abierto: false, texto: `Cerrado · Abre mañana ${manana.inicio}` };
}

export type ProximaClase = { clase: string; slug: string; franja: Franja; dia: string; hoy: boolean };

/**
 * La proxima clase que empieza. Si hoy ya no queda ninguna, busca en los dias
 * siguientes. Devuelve null si no hay clases programadas en toda la semana.
 */
export function proximaClase(ahora = ahoraEnCuenca()): ProximaClase | null {
  for (let salto = 0; salto < 7; salto++) {
    const dia = ((ahora.diaIso - 1 + salto) % 7) + 1;
    for (const c of clasesDelDia(dia)) {
      const inicio = aMinutos(c.franja.inicio);
      if (salto > 0 || inicio > ahora.minutos) {
        return { ...c, dia: NOMBRE_DIA[dia], hoy: salto === 0 };
      }
    }
  }
  return null;
}

/** Franja de clase que esta ocurriendo en este momento, si la hay. */
export function claseEnCurso(ahora = ahoraEnCuenca()) {
  return (
    clasesDelDia(ahora.diaIso).find(
      (c) => ahora.minutos >= aMinutos(c.franja.inicio) && ahora.minutos < aMinutos(c.franja.fin),
    ) ?? null
  );
}
