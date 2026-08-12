/**
 * Datos del negocio. Editar aqui cambia el sitio entero: nav, hero, ubicacion,
 * footer, JSON-LD y los mensajes de WhatsApp.
 */

export const gimnasio = {
  nombre: "Golden Fitness",
  nombreLargo: "Golden Fitness Cuenca",
  frase: "Construye tu mejor versión",
  ciudad: "Cuenca",
  provincia: "Azuay",
  pais: "Ecuador",
  paisIso: "EC",
  direccion: "Av. de las Américas y Camino Viejo a Baños",
  direccionCompleta: "Av. de las Américas y Camino Viejo a Baños — Cuenca, Ecuador",
  mapa: "https://maps.app.goo.gl/V3inVVn1iuPmVvrJ9",
  zonaHoraria: "America/Guayaquil",
  telefono: "+593 98 434 9717",
  telefonoE164: "+593984349717",
  whatsapp: "593984349717",
  email: "goldenfitness24@gmail.com",
  anios: 2,
  sedes: 1,
  redes: {
    instagram: "https://www.instagram.com/goldenfitnesscuenca",
    tiktok: "https://www.tiktok.com/@goldenfitnesscuenca",
    facebook: "https://www.facebook.com/share/1DWTQjo9av/",
  },
  metodosPago: ["Visa", "American Express", "Diners Club", "Mastercard"],
  sitio: "https://golden-fitness-web.vercel.app",
} as const;

export const redes = [
  { nombre: "Instagram", url: gimnasio.redes.instagram },
  { nombre: "TikTok", url: gimnasio.redes.tiktok },
  { nombre: "Facebook", url: gimnasio.redes.facebook },
] as const;
