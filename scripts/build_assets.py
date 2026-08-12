"""
Pipeline de assets de Golden Fitness.

Toma los originales de ~/Desktop/GOLDEN FITNESS y produce en /public:
  - fotos/    fotografia del local con el grading unico de marca (split toning)
  - gente/    recortes de personas normalizados
  - productos/packshots recortados y normalizados a la misma escala relativa
  - blur.json placeholders base64 para next/image

Ejecutar:  python3 scripts/build_assets.py
"""
from PIL import Image, ImageOps
import numpy as np, os, json, io, base64

SRC = "/Users/macbookprom3/Desktop/GOLDEN FITNESS"
DL = "/Users/macbookprom3/Downloads"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "public")
Image.MAX_IMAGE_PIXELS = None

LARGO = 2000          # lado largo de las fotos de ambiente
CAL = 88              # calidad webp

# ---------------------------------------------------------------- grading ---
# Un unico look para toda la fotografia del sitio: negros levantados apenas,
# contraste alto, saturacion baja y split toning (oro en altas, neon en sombras).
ORO = np.array([239, 192, 86], dtype=float)   # --gf-gold-hi, muestreado del rotulo real
NEON = np.array([88, 84, 211], dtype=float)   # --gf-neon, muestreado de la sala de spinning


def gradear(im: Image.Image, fuerza: float = 1.0) -> Image.Image:
    a = np.asarray(im.convert("RGB")).astype(np.float32) / 255.0
    lum = a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)

    # saturacion -30%
    a = lum[..., None] + (a - lum[..., None]) * (1 - 0.30 * fuerza)
    # contraste en S alrededor de 0.45
    a = np.clip(0.45 + (a - 0.45) * (1 + 0.22 * fuerza), 0, 1)
    # negros levantados: nada queda en 0 puro, la sombra respira
    a = a * (1 - 0.045 * fuerza) + 0.045 * fuerza

    lum = np.clip(a @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32), 0, 1)
    altas = np.clip((lum - 0.55) / 0.45, 0, 1)[..., None] ** 1.2
    sombras = np.clip((0.45 - lum) / 0.45, 0, 1)[..., None] ** 1.3

    a = a + altas * (ORO / 255.0 - a) * 0.16 * fuerza
    a = a + sombras * (NEON / 255.0 - a) * 0.13 * fuerza
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8), "RGB")


def blur_data(im: Image.Image) -> str:
    p = im.copy()
    p.thumbnail((14, 14))
    buf = io.BytesIO()
    p.convert("RGB").save(buf, "JPEG", quality=45)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()


def ajustar(im: Image.Image, largo: int) -> Image.Image:
    im = ImageOps.exif_transpose(im)
    w, h = im.size
    e = largo / max(w, h)
    if e >= 1:
        return im
    return im.resize((round(w * e), round(h * e)), Image.LANCZOS)


blurs: dict[str, str] = {}


def guardar(im: Image.Image, rel: str, calidad: int = CAL, alfa: bool = False):
    dest = os.path.join(PUB, rel)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    im.save(dest, "WEBP", quality=calidad, method=6)
    blurs["/" + rel] = blur_data(im)
    kb = os.path.getsize(dest) / 1024
    print(f"  {rel:44s} {im.size[0]}x{im.size[1]:<5d} {kb:7.0f} KB")


# ----------------------------------------------------------------- fotos ----
# recorte: (izq, arriba, der, abajo) en fraccion, aplicado antes del grading
FOTOS = [
    ("areas del gimnasio fotos/musculacion2.jpg.jpeg", "fotos/hero-musculacion.webp", None),
    ("areas del gimnasio fotos/musculacion1.jpg.jpeg", "fotos/musculacion.webp", None),
    ("areas del gimnasio fotos/spinning.jpg.jpeg", "fotos/spinning.webp", None),
    ("areas del gimnasio fotos/bailoterapia.jpg.jpeg", "fotos/bailoterapia.webp", None),
    ("areas del gimnasio fotos/fitboxing.jpg.jpeg", "fotos/fitboxing.webp", None),
    ("areas del gimnasio fotos/fitboxing2.jpg.jpeg", "fotos/fitboxing-2.webp", None),
    ("areas del gimnasio fotos/bar.jpg.jpeg", "fotos/bar.webp", None),
    ("ejemplos visuales/32.png", "fotos/comunidad.webp", None),
    # el bloque funcional sale de la fotografia de la pieza de Instagram, recortada
    # para dejar fuera todo el texto de la pieza
    ("ejemplos visuales/11.png", "fotos/funcional.webp", (0.03, 0.05, 0.72, 0.54)),
]

print("FOTOS (grading de marca aplicado en build)")
for src, rel, crop in FOTOS:
    im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, src)))
    if crop:
        w, h = im.size
        im = im.crop((int(crop[0] * w), int(crop[1] * h), int(crop[2] * w), int(crop[3] * h)))
    guardar(gradear(ajustar(im, 2400 if "hero" in rel else LARGO)), rel)

# ambiente vivify (protagonista = green juice) --------------------------------
for i, (f, crop) in enumerate([("producto vivify1.jpg", (0.0, 0.0, 0.62, 1.0)),
                               ("producto vivify2.jpg", (0.10, 0.0, 0.90, 1.0))], start=1):
    p = os.path.join(DL, f)
    if os.path.exists(p):
        im = ImageOps.exif_transpose(Image.open(p))
        w, h = im.size
        im = im.crop((int(crop[0] * w), int(crop[1] * h), int(crop[2] * w), int(crop[3] * h)))
        guardar(gradear(ajustar(im, 1400), fuerza=0.55), f"fotos/vivify-{i}.webp")


# ----------------------------------------------------------------- gente ----
def recortar_alfa(im: Image.Image, margen: int = 2) -> Image.Image:
    bb = im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    x0, y0, x1, y1 = bb
    return im.crop((max(0, x0 - margen), max(0, y0 - margen),
                    min(im.width, x1 + margen), min(im.height, y1 + margen)))


print("\nGENTE (recortes con alfa, grading suave)")
for f, rel in [("honbre.png", "gente/hombre.webp"), ("mujer.png", "gente/mujer.webp")]:
    im = recortar_alfa(Image.open(os.path.join(SRC, f)).convert("RGBA"))
    alfa = im.getchannel("A")
    rgb = gradear(im.convert("RGB"), fuerza=0.7)
    im = Image.merge("RGBA", (*rgb.split(), alfa))
    im = ajustar(im, 1300)
    dest = os.path.join(PUB, rel)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    im.save(dest, "WEBP", quality=90, method=6)
    blurs["/" + rel] = blur_data(Image.alpha_composite(
        Image.new("RGBA", im.size, (10, 10, 10, 255)), im))
    print(f"  {rel:44s} {im.size[0]}x{im.size[1]:<5d} {os.path.getsize(dest)/1024:7.0f} KB")


# ------------------------------------------------------------ productos -----
# Todos los packshots se normalizan al mismo lienzo cuadrado y al mismo tamano
# relativo: el producto ocupa el 78% del alto. Es lo que hace que cinco envases
# de tres marcas distintas se lean como una sola familia.
PROD = [
    ("Hydro Protein Professional 2 kg — Beverly Nutrition front.png", "hydro-protein-professional-beverly"),
    ("King Mass XL — Ronnie Coleman front.png", "king-mass-xl-ronnie-coleman"),
    ("Creatine XS — Ronnie Coleman front.png", "creatine-xs-ronnie-coleman"),
    ("Creatine Monohydrate 300 g — Beverly Nutrition front.png", "creatine-monohydrate-beverly"),
    ("Green Juice VIVIFY 350 G front.png", "vivify-green-juice"),
]
LIENZO, OCUPA = 1000, 0.78

print("\nPRODUCTOS (recorte alfa + escala relativa normalizada al 78%)")
for f, slug in PROD:
    im = recortar_alfa(Image.open(os.path.join(SRC, "fotos y descripciones de los productos", f)).convert("RGBA"))
    e = (LIENZO * OCUPA) / im.height
    im = im.resize((max(1, round(im.width * e)), round(im.height * e)), Image.LANCZOS)
    lienzo = Image.new("RGBA", (LIENZO, LIENZO), (0, 0, 0, 0))
    lienzo.paste(im, ((LIENZO - im.width) // 2, (LIENZO - im.height) // 2), im)
    dest = os.path.join(PUB, f"productos/{slug}.webp")
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    lienzo.save(dest, "WEBP", quality=90, method=6)
    lienzo.save(dest.replace(".webp", ".png"), "PNG", optimize=True)
    blurs[f"/productos/{slug}.webp"] = blur_data(Image.alpha_composite(
        Image.new("RGBA", lienzo.size, (20, 20, 20, 255)), lienzo))
    print(f"  productos/{slug + '.webp':40s} {os.path.getsize(dest)/1024:7.0f} KB")

# fresas del sabor: unico uso decorativo permitido, detras del bote de proteina
fr = recortar_alfa(Image.open(os.path.join(
    SRC, "fotos y descripciones de los productos",
    "Hydro Protein Professional 2 kg — Beverly Nutrition flavor.png")).convert("RGBA"))
fr = ajustar(fr, 900)
fr.save(os.path.join(PUB, "productos/acento-fresas.webp"), "WEBP", quality=88, method=6)
print(f"  productos/acento-fresas.webp                  "
      f"{os.path.getsize(os.path.join(PUB,'productos/acento-fresas.webp'))/1024:7.0f} KB")

with open(os.path.join(ROOT, "src/content/blur.json"), "w") as fh:
    json.dump(blurs, fh, indent=0)
print(f"\nblur placeholders -> src/content/blur.json ({len(blurs)} entradas)")
