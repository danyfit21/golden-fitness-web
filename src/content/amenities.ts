/**
 * Servicios incluidos. Los iconos son propios (trazo fino, dibujados en
 * `components/Icono.tsx`); `icono` es la clave que los selecciona.
 */

export type Amenity = { nombre: string; icono: string; detalle: string };

export const amenities: Amenity[] = [
  { nombre: "Instalaciones completas", icono: "pesas", detalle: "Sala de pesas, cardio y estudio" },
  { nombre: "Entrenadores", icono: "silbato", detalle: "Acompañamiento en sala" },
  { nombre: "Bar nutricional", icono: "vaso", detalle: "Batidos y snacks en el local" },
  { nombre: "Parqueadero", icono: "auto", detalle: "Propio, sin costo" },
  { nombre: "Duchas", icono: "ducha", detalle: "Vestidores con duchas" },
];
