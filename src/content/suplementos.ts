/**
 * Catalogo de suplementos.
 *
 * Todos los datos salen de las etiquetas e infografias de los propios envases.
 * NO se inventa ninguna spec. Si un producto no esta en esta lista, no se
 * publica ni se le pone precio.
 *
 * Para marcar un producto agotado: `disponible: false`. La ficha queda en
 * escala de grises y el boton cambia a "Avísame cuando llegue". No hace falta
 * borrarla.
 *
 * El costo por toma NO se escribe a mano: se calcula con `costoPorToma()`.
 */

export type Suplemento = {
  slug: string;
  nombre: string;
  marca: string;
  titular: string;
  descripcion: string;
  precio: number;
  moneda: "USD";
  disponible: boolean;
  /** Texto corto que viaja en el mensaje de WhatsApp. */
  presentacion: string;
  /** Numero de tomas segun etiqueta; null si la etiqueta no lo declara. */
  tomas: number | null;
  /** Como se llama una toma en este producto ("toma de 2,5 g", "scoop"). */
  unidadToma: string;
  specs: string[];
  beneficios: string[];
  paraQuien?: string[];
  modoDeUso: string;
  alergenos?: string;
  /** Nota de honestidad comercial que se muestra en la ficha. */
  nota?: string;
  ingredientes?: { nombre: string; funcion: string }[];
  imagen: string;
  alt: string;
  /** "heroe" ocupa doble altura y rompe el borde del contenedor. */
  escala: "heroe" | "ficha";
};

export const suplementos: Suplemento[] = [
  {
    slug: "hydro-protein-professional-beverly",
    nombre: "Hydro Protein Professional",
    marca: "Beverly Nutrition",
    titular: "Proteína hidrolizada. Absorción rápida, digestión ligera.",
    descripcion:
      "Proteína de suero hidrolizada de alta pureza, predigerida para una asimilación más rápida y un estómago tranquilo. Formulada con el complejo enzimático DigeZyme® (amilasa, celulasa, lactasa, lipasa y proteasa) y Tolerase® L.",
    precio: 115,
    moneda: "USD",
    disponible: true,
    presentacion: "2 kg, sabor fresa",
    tomas: 57,
    unidadToma: "toma de 35 g",
    specs: [
      "2000 g (2 kg)",
      "57 tomas · ~2 meses de consumo",
      "35 g por toma",
      "Por 100 g: 80 g proteína · 6 g carbohidratos · 4 g grasas",
      "Sabor fresa",
      "Sin azúcar · Sin gluten · Sin GMO · Halal",
    ],
    beneficios: [
      "Asimilación más rápida que una proteína concentrada",
      "Complejo enzimático DigeZyme® para una digestión ligera",
      "Tolerase® L para la tolerancia a la lactosa",
      "80 g de proteína por cada 100 g de producto",
    ],
    paraQuien: [
      "Sensibilidad o intolerancia digestiva",
      "Entrenamiento intenso con alta demanda de recuperación",
      "Quien busca digestión ligera y cómoda a diario",
    ],
    modoDeUso: "1 scoop (35 g) en agua, leche o bebida vegetal después de entrenar.",
    imagen: "/productos/hydro-protein-professional-beverly.webp",
    alt: "Bote de Hydro Protein Professional 2 kg de Beverly Nutrition",
    escala: "heroe",
  },
  {
    slug: "king-mass-xl-ronnie-coleman",
    nombre: "King Mass XL",
    marca: "Ronnie Coleman Signature Series",
    titular: "Sube de volumen. Recupera más fuerte.",
    descripcion:
      "Ganador de masa para quien necesita más calorías, proteína y carbohidratos de los que alcanza a comer. Mezcla multi-fuente de proteína (whey concentrado, whey aislado, aislado de proteína láctea y caseína micelar) con creatina y glutamina añadidas.",
    precio: 120,
    moneda: "USD",
    disponible: true,
    presentacion: "6 lb / 2,75 kg, chocolate oscuro con trozos de galleta",
    tomas: 44,
    unidadToma: "scoop",
    specs: [
      "6 lb (2,75 kg) · 44 scoops",
      "Sabor chocolate oscuro con trozos reales de galleta",
      "Porción completa (4 scoops, 250 g): 1.000+ kcal · 60 g proteína · 178 g carbohidratos · 5,5 g BCAA",
      "Porción de 2 scoops (125 g): 500 kcal · 30 g proteína · 89 g carbohidratos",
    ],
    beneficios: [
      "Apoya el aumento de masa y peso",
      "Carbohidratos de rendimiento para reponer glucógeno",
      "Creatina para fuerza y recuperación",
      "BCAA y glutamina para reducir la degradación muscular",
    ],
    modoDeUso:
      "2 a 4 scoops en 600–1200 ml de agua o leche, 20–30 segundos en licuadora.",
    alergenos: "Contiene leche, coco y soya.",
    imagen: "/productos/king-mass-xl-ronnie-coleman.webp",
    alt: "Envase de King Mass XL de Ronnie Coleman Signature Series, 6 libras",
    escala: "heroe",
  },
  {
    slug: "creatine-xs-ronnie-coleman",
    nombre: "Creatine XS",
    marca: "Ronnie Coleman Signature Series",
    titular: "Fuerza pura. Rendimiento probado.",
    descripcion:
      "Monohidrato de creatina 100 % puro y micronizado, sin sabor, sin rellenos, sin colorantes. Se disuelve sin grumos en agua, batido o jugo.",
    precio: 60,
    moneda: "USD",
    disponible: true,
    presentacion: "300 g, sin sabor",
    tomas: 120,
    unidadToma: "toma de 2,5 g",
    specs: [
      "300 g (10,6 oz)",
      "Scoop de 2,5 g",
      "120 tomas de 2,5 g (60 tomas si usas la dosis estándar de 5 g)",
      "Cero calorías · cero carbohidratos · cero azúcar",
      "Sin sabor",
    ],
    beneficios: [
      "Apoya fuerza y potencia",
      "Promueve crecimiento de masa magra",
      "Mejora la producción de ATP",
      "Mejora recuperación y resistencia",
    ],
    modoDeUso:
      "5 g (2 scoops) al día, de preferencia después de entrenar. Mantén buena hidratación.",
    nota: "El envase rinde 120 tomas de 2,5 g. Con la dosis estándar de 5 g al día son 60 tomas, unos 2 meses.",
    imagen: "/productos/creatine-xs-ronnie-coleman.webp",
    alt: "Envase de Creatine XS de Ronnie Coleman Signature Series, 300 gramos",
    escala: "ficha",
  },
  {
    slug: "creatine-monohydrate-beverly",
    nombre: "Creatine Monohydrate 300 g",
    marca: "Beverly Nutrition",
    titular: "Solo creatina. El suplemento con más evidencia científica.",
    descripcion:
      "100 % monohidrato de creatina micronizado, sin sabor. Sin azúcares añadidos, apto para veganos y de absorción rápida. Frente a la Creatine XS, esta es la opción vegana, halal y más económica por toma.",
    precio: 49.9,
    moneda: "USD",
    disponible: true,
    presentacion: "300 g, sin sabor",
    tomas: 100,
    unidadToma: "toma de 3 g",
    specs: [
      "300 g · 100 tomas",
      "3 g (3000 mg) por toma",
      "~3 meses de consumo",
      "Sin sabor · Vegano · Sin gluten · Sin GMO",
      "Certificado Halal (HFQ-164/19/M)",
    ],
    beneficios: [
      "Aumenta la potencia muscular",
      "Mejora el rendimiento anaeróbico",
      "Reduce la fatiga física",
      "Mejora la recuperación",
      "Aporta volumen muscular",
      "Apoya la salud ósea y cognitiva",
    ],
    modoDeUso: "3 g al día, en cualquier momento, mezclada con agua o tu batido.",
    imagen: "/productos/creatine-monohydrate-beverly.webp",
    alt: "Envase de Creatine Monohydrate 300 g de Beverly Nutrition",
    escala: "ficha",
  },
  {
    slug: "vivify-green-juice",
    nombre: "Superfood Green Juice",
    marca: "Vivify Nutrition",
    titular: "Empieza el día ligero.",
    descripcion:
      "Jugo verde en polvo a base de nueve vegetales y plantas. Nutrición para tu salud digestiva.",
    precio: 25,
    moneda: "USD",
    disponible: true,
    presentacion: "350 g",
    // La etiqueta no declara el numero de tomas: no se inventa, y por eso esta
    // ficha no muestra costo por toma.
    tomas: null,
    unidadToma: "toma",
    specs: [
      "350 g",
      "Sin gluten · Sin azúcar · Sin soya",
      "Sin colorantes artificiales",
      "Keto friendly",
    ],
    beneficios: ["Mejora la salud intestinal", "Ayuda al sistema inmune", "Ayuda a desintoxicar"],
    ingredientes: [
      { nombre: "Alcachofa", funcion: "Favorece la digestión" },
      { nombre: "Apio", funcion: "Reduce niveles de colesterol" },
      { nombre: "Brócoli", funcion: "Rico en fibra soluble" },
      { nombre: "Pepino", funcion: "Ayuda con la retención de líquidos" },
      { nombre: "Espinaca", funcion: "Rica en vitaminas y minerales" },
      { nombre: "Espárragos", funcion: "Previene el estreñimiento" },
      { nombre: "Té verde", funcion: "Apoya la quema de grasa" },
      { nombre: "Limón", funcion: "Aporta vitamina C" },
      { nombre: "Hierbabuena", funcion: "Alivia dolores y espasmos" },
    ],
    modoDeUso: "Disuelve una toma en agua fría y bébela en la mañana.",
    imagen: "/productos/vivify-green-juice.webp",
    alt: "Bolsa de Superfood Green Juice de Vivify Nutrition, 350 gramos",
    escala: "ficha",
  },
];

export const avisoLegal =
  "Los suplementos alimenticios no son medicamentos. No sustituyen una alimentación equilibrada. Consulta a un profesional de la salud antes de iniciar su consumo.";

/** Costo por toma derivado del precio y las tomas de la etiqueta. */
export function costoPorToma(s: Suplemento): number | null {
  if (!s.tomas) return null;
  return s.precio / s.tomas;
}

export const suplementoBySlug = (slug: string) => suplementos.find((s) => s.slug === slug);
