/**
 * Disciplinas. El orden de este array es el orden de los paneles del scroll
 * horizontal. `prioridad: "alta"` marca las clases infrautilizadas que el
 * gimnasio necesita llenar: reciben el badge y el tratamiento dominante.
 */

export type Clase = {
  slug: string;
  nombre: string;
  que: string;
  paraQuien: string;
  foto: string;
  alt: string;
  prioridad: "alta" | "base";
};

export const clases: Clase[] = [
  {
    slug: "musculacion",
    nombre: "Musculación",
    que: "Sala de pesas completa con máquinas de placa y peso libre.",
    paraQuien: "Para quien entrena fuerza e hipertrofia con plan propio.",
    foto: "/fotos/musculacion.webp",
    alt: "Sala de pesas del gimnasio en Cuenca con máquinas de placa cargada y peso libre",
    prioridad: "base",
  },
  {
    slug: "spinning",
    nombre: "Spinning",
    que: "Sala dedicada, bicicletas Matrix y clase guiada de 60 minutos.",
    paraQuien: "Para quemar mucho en poco tiempo, sin impacto en las rodillas.",
    foto: "/fotos/spinning.webp",
    alt: "Sala de spinning en Cuenca con bicicletas Matrix bajo la parrilla de luz hexagonal",
    prioridad: "alta",
  },
  {
    slug: "bailoterapia",
    nombre: "Bailoterapia",
    que: "Estudio de piso flotante y espejo completo. Cardio bailando.",
    paraQuien: "Para quien odia la caminadora y quiere llegar sin darse cuenta.",
    foto: "/fotos/bailoterapia.webp",
    alt: "Estudio de bailoterapia del gimnasio en Cuenca, piso de madera y pared de espejos",
    prioridad: "alta",
  },
  {
    slug: "fitboxing",
    nombre: "Fitboxing",
    que: "Boxeo sin contacto: técnica, ritmo y acondicionamiento.",
    paraQuien: "Para descargar el día y salir con la cabeza en otro lado.",
    foto: "/fotos/fitboxing.webp",
    alt: "Área de fitboxing y cardio del gimnasio en Cuenca con el rótulo de neón dorado",
    prioridad: "alta",
  },
  {
    slug: "funcional",
    nombre: "Funcional",
    que: "Kettlebells, cuerdas y circuitos. Fuerza aplicada al movimiento.",
    paraQuien: "Para quien quiere rendir fuera del gimnasio, no solo dentro.",
    foto: "/fotos/funcional.webp",
    alt: "Entrenamiento funcional con kettlebell en Golden Fitness Cuenca",
    prioridad: "base",
  },
];

export const claseBySlug = (slug: string) => clases.find((c) => c.slug === slug);
