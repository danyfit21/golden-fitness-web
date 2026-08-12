# Golden Fitness Cuenca — sitio web

Sitio de una sola página para Golden Fitness (Av. de las Américas y Camino Viejo a Baños, Cuenca).
Next.js 16 (App Router) + TypeScript + Tailwind v4 + GSAP. Todo el sitio es estático.

---

## Lo único que necesitas saber para editar el sitio

**Todo el contenido vive en `src/content/`.** No hace falta tocar ningún componente para
cambiar precios, horarios, productos o datos de contacto.

| Quiero cambiar… | Archivo |
|---|---|
| Precios y beneficios de los planes | `src/content/planes.ts` |
| Horarios del gimnasio y de las clases | `src/content/horarios.ts` |
| Productos, precios y fichas de suplementos | `src/content/suplementos.ts` |
| Descripción de las clases y sus fotos | `src/content/clases.ts` |
| Dirección, teléfono, email, redes, mapa | `src/content/gimnasio.ts` |
| Servicios incluidos (duchas, parqueadero…) | `src/content/amenities.ts` |
| Testimonios de socios | `src/content/testimonios.ts` |

Después de editar, guarda y publica (ver *Publicar cambios*).

---

### Cambiar un precio

Abre `src/content/planes.ts` y edita el campo `precio`. Por ejemplo, para subir el Plan GOLD:

```ts
{
  slug: "gold-12-meses",
  nombre: "Plan GOLD",
  precio: 276,        // ← este número
  mensual: 23,
  mensualTexto: "$23/mes",   // ← y este texto, para que coincida
  ...
}
```

**El ahorro que muestra la web (“AHORRAS $144 AL AÑO”) se calcula solo** a partir del precio
y de `mensualReferencia` (la mensualidad suelta, hoy $35). No lo escribas a mano: si cambias
un precio, el ahorro se actualiza en la página sin que hagas nada más.

### Cambiar horarios

`src/content/horarios.ts`. Las horas se escriben en formato 24 h (`"19:30"`).

- `horarioGeneral` → apertura y cierre del local.
- `horarioClases` → clases de lunes a jueves.
- `horarioViernes` → el horario especial de los viernes.

La web calcula sola cuál es la **próxima clase** y si el gimnasio está **abierto ahora**,
usando la hora real de Cuenca. Con solo cambiar la tabla, se actualiza todo.

### Cambiar o agregar un suplemento

`src/content/suplementos.ts`.

- `precio` → el número, sin símbolo (`115` = $115,00).
- `tomas` → cuántas tomas rinde el envase según la etiqueta. **El costo por toma que se
  muestra al lado del precio se calcula solo** (`precio / tomas`). Si la etiqueta no declara
  las tomas, pon `tomas: null` y la web no muestra ese dato en vez de inventarlo.
- `disponible: false` → marca el producto como agotado: la ficha se ve en gris y el botón
  cambia a “Avísame cuando llegue”. **No borres la ficha**, así se recupera con un solo cambio.
- `presentacion` → este texto viaja dentro del mensaje de WhatsApp del cliente.

### Subir la foto de un producto nuevo

1. Consigue el packshot con **fondo transparente** (PNG con canal alfa).
2. Guárdalo en `assets-src/productos/`.
3. Ejecuta `python3 scripts/build_assets.py`. El script recorta, normaliza el tamaño para que
   todos los productos se vean a la misma escala y lo exporta a `public/productos/`.
4. En `suplementos.ts`, apunta `imagen` a `/productos/tu-producto.webp`.

Si prefieres no ejecutar el script, deja el archivo directamente en `public/productos/` como
`.webp` con fondo transparente y de 1000×1000 px.

### Agregar testimonios

`src/content/testimonios.ts` está **vacío a propósito**: no se inventan testimonios.
Cuando tengas los reales, agrégalos así y la sección aparece sola en la web:

```ts
export const testimonios: Testimonio[] = [
  { nombre: "María Pérez", detalle: "Socia desde 2024", texto: "Lo que quiera decir." },
];
```

Mientras la lista esté vacía, esa sección simplemente no se muestra.

### Cambiar el número de WhatsApp

`src/content/gimnasio.ts`, campo `whatsapp` (sin `+` ni espacios: `593984349717`).
Los mensajes predefinidos están en `src/lib/whatsapp.ts`.

---

## Publicar cambios

```bash
git add -A && git commit -m "actualiza precios" && git push
```

Vercel publica solo, en aproximadamente un minuto.

## Trabajar en local

```bash
npm install && npm run dev
```

Abre http://localhost:3001

```bash
npm run build
```

---

## Cómo está hecho

- **`src/content/`** — todos los datos. Ningún texto ni precio está escrito dentro de un componente.
- **`src/lib/`** — cálculos: hora de Cuenca (`tiempo.ts`), mensajes de WhatsApp (`whatsapp.ts`),
  el sistema de movimiento (`motion.ts`) y el trazo del isotipo (`isotipo.ts`).
- **`src/components/`** — las secciones.
- **`scripts/`** — preparación de los materiales de marca, se ejecutan a mano:
  - `trace_logo.py` vectoriza el isotipo G/F a partir del logotipo original.
  - `reparar_fuente.py` repara la tipografía de marca (ver más abajo) y la exporta a `.woff2`.
  - `build_assets.py` aplica el tratamiento fotográfico de marca y normaliza los packshots.

### Tres cosas que conviene no romper

1. **La tipografía de marca venía con los acentos vacíos.** FC Fast Bold trae `Á Í Ó Ú Ñ Ü`
   sin dibujo (solo `É` estaba bien), así que “VERSIÓN” salía como “VERSI N”.
   `scripts/reparar_fuente.py` extrae la tilde real de la `É` de la propia fuente y compone
   los glifos que faltaban. El `.woff2` de `src/fuentes/` ya está reparado: si algún día
   reemplazas la fuente, vuelve a ejecutar ese script.

2. **El acento azul solo se usa en el bloque de clases.** Es la iluminación real de la sala
   de spinning, y sirve para separar visualmente las clases del territorio dorado. Si el azul
   empieza a aparecer en otras secciones, deja de significar algo.

3. **El elemento en 3D tiene una alternativa.** En móviles, equipos modestos, navegadores sin
   WebGL y para quien pide movimiento reducido, el isotipo se dibuja en SVG y cuenta lo mismo.
   Las dos versiones tienen que seguir contando la misma historia.

---

## Créditos de imágenes

**Todas las fotografías son del propio gimnasio**, entregadas por el cliente: sala de pesas,
spinning, bailoterapia, fitboxing y bar nutricional. No se usó fotografía de stock.

Los packshots y las infografías de producto pertenecen a sus marcas (Beverly Nutrition,
Ronnie Coleman Signature Series y Vivify Nutrition). Los datos de las fichas están transcritos
de las etiquetas de los envases.
