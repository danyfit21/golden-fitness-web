import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Archivo, JetBrains_Mono } from "next/font/google";
import { gimnasio } from "@/content/gimnasio";
import { horarioGeneral } from "@/content/horarios";
import "./globals.css";

/* Tipografia de marca: la fuente real del logotipo. Solo titulares, cifras
   grandes y etiquetas de seccion. */
const display = localFont({
  src: "../fuentes/FCFast-Bold.woff2",
  weight: "700",
  style: "normal",
  display: "swap",
  variable: "--fuente-display",
  preload: true,
  fallback: ["Arial Narrow", "sans-serif"],
  adjustFontFallback: false,
});

const texto = Archivo({
  subsets: ["latin"],
  display: "swap",
  variable: "--fuente-texto",
  preload: false,
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--fuente-mono",
  weight: ["400", "500"],
  preload: false,
});

const titulo = "Golden Fitness Cuenca | Gimnasio en Av. de las Américas";
const descripcion =
  "Gimnasio en Cuenca con musculación, spinning, bailoterapia, fitboxing y funcional. Planes desde $23 al mes, suplementos y entrenamiento gratis los domingos. Av. de las Américas y Camino Viejo a Baños.";

export const metadata: Metadata = {
  metadataBase: new URL(gimnasio.sitio),
  title: { default: titulo, template: "%s | Golden Fitness Cuenca" },
  description: descripcion,
  applicationName: gimnasio.nombre,
  keywords: [
    "gimnasio en Cuenca",
    "Golden Fitness Cuenca",
    "spinning Cuenca",
    "bailoterapia Cuenca",
    "fitboxing Cuenca",
    "entrenamiento funcional Cuenca",
    "suplementos deportivos Cuenca",
    "Av. de las Américas Cuenca",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_EC",
    url: gimnasio.sitio,
    siteName: gimnasio.nombreLargo,
    title: titulo,
    description: descripcion,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Golden Fitness Cuenca — Construye tu mejor versión" }],
  },
  twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: ["/og.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  colorScheme: "dark",
};

/** Ficha del negocio para buscadores: horarios, mapa, redes y contacto. */
function datosEstructurados() {
  const dias = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  return {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    name: gimnasio.nombreLargo,
    description: descripcion,
    url: gimnasio.sitio,
    telephone: gimnasio.telefonoE164,
    email: gimnasio.email,
    image: `${gimnasio.sitio}/og.png`,
    logo: `${gimnasio.sitio}/marca/logo-completo.png`,
    priceRange: "$",
    currenciesAccepted: "USD",
    paymentAccepted: gimnasio.metodosPago.join(", "),
    address: {
      "@type": "PostalAddress",
      streetAddress: gimnasio.direccion,
      addressLocality: gimnasio.ciudad,
      addressRegion: gimnasio.provincia,
      addressCountry: gimnasio.paisIso,
    },
    hasMap: gimnasio.mapa,
    sameAs: [gimnasio.redes.instagram, gimnasio.redes.tiktok, gimnasio.redes.facebook],
    openingHoursSpecification: horarioGeneral.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dias.map((d) => dias[d - 1]),
      opens: h.inicio,
      closes: h.fin,
    })),
    amenityFeature: ["Parqueadero", "Duchas", "Bar nutricional", "Entrenadores"].map((n) => ({
      "@type": "LocationFeatureSpecification",
      name: n,
      value: true,
    })),
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-EC" className={`${display.variable} ${texto.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(datosEstructurados()) }}
        />
        {children}
      </body>
    </html>
  );
}
