"""
Repara la tipografia de marca (FC Fast Bold) y la exporta a woff2.

El archivo original trae vacios los glifos acentuados que el español necesita:
Aacute, Iacute, Oacute, Uacute, Ntilde, Udieresis... y tambien las propias
marcas (`acute`, `tilde`, `dieresis`). El unico acentuado con contorno es
Eacute, asi que de ahi se extrae la tilde aguda real de la fuente y se compone
el resto. La tilde de la eñe y la dieresis se dibujan con el mismo grosor que
esa marca, para que no se noten ajenas.

Ejecutar:  python3 scripts/reparar_fuente.py
"""
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import RecordingPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
import os

ORIGEN = "/Users/macbookprom3/Desktop/GOLDEN FITNESS/tipografia de marca FC-Fast/FC Fast Bold ver 1.01.otf"
DESTINO = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "src/fuentes/FCFast-Bold.woff2")

fuente = TTFont(ORIGEN)
glifos = fuente.getGlyphSet()
cmap = fuente.getBestCmap()
CAP = fuente["OS/2"].sCapHeight  # 651
cff = fuente["CFF "].cff
tabla = cff[cff.fontNames[0]].CharStrings


def contornos(nombre):
    """Devuelve la lista de contornos de un glifo como grupos de operaciones."""
    pen = RecordingPen()
    glifos[nombre].draw(pen)
    grupos, actual = [], []
    for op, args in pen.value:
        actual.append((op, args))
        if op == "closePath":
            grupos.append(actual)
            actual = []
    if actual:
        grupos.append(actual)
    return grupos


def limites(grupo):
    ys = [p[1] for _, args in grupo for p in args]
    xs = [p[0] for _, args in grupo for p in args]
    return min(xs), min(ys), max(xs), max(ys)


def bbox(nombre):
    p = BoundsPen(glifos)
    glifos[nombre].draw(p)
    return p.bounds


def reproducir(grupos, pen, dx=0.0, dy=0.0):
    destino = TransformPen(pen, (1, 0, 0, 1, dx, dy)) if (dx or dy) else pen
    for grupo in grupos:
        for op, args in grupo:
            getattr(destino, op)(*args)


def escribir(nombre, base, grupos_base, marcas):
    avance, lsb = fuente["hmtx"][base]
    pen = T2CharStringPen(avance, glifos)
    for grupos, dx, dy in [(grupos_base, 0, 0)] + marcas:
        reproducir(grupos, pen, dx, dy)
    tabla[nombre] = pen.getCharString()
    tabla[nombre].private = tabla[base].private
    fuente["hmtx"][nombre] = (avance, lsb)


# --- la tilde aguda real, extraida de Eacute --------------------------------
acento = [g for g in contornos("Eacute") if limites(g)[3] > CAP + 20]
assert acento, "no se encontró la marca en Eacute"
ax0, ay0, ax1, ay1 = limites(acento[0])
for g in acento[1:]:
    bx0, by0, bx1, by1 = limites(g)
    ax0, ay0, ax1, ay1 = min(ax0, bx0), min(ay0, by0), max(ax1, bx1), max(ay1, by1)
grosor = ay1 - ay0
print(f"tilde aguda extraída de Eacute: x[{ax0:.0f},{ax1:.0f}] y[{ay0:.0f},{ay1:.0f}]")

# como esta marca vive sobre la E, se guarda centrada en su propio origen
centro_marca = (ax0 + ax1) / 2


def marca_desplazada(nombre_base):
    """Coloca la tilde centrada sobre la letra base."""
    bx0, _, bx1, _ = bbox(nombre_base)
    return (acento, (bx0 + bx1) / 2 - centro_marca, 0)


ACENTUADAS = [
    ("Aacute", "A"), ("Iacute", "I"), ("Oacute", "O"), ("Uacute", "U"),
    ("Yacute", "Y"), ("aacute", "a"), ("iacute", "dotlessi" if "dotlessi" in glifos else "i"),
    ("oacute", "o"), ("uacute", "u"),
]

hechas = []
for destino_glifo, base in ACENTUADAS:
    if destino_glifo not in tabla or base not in glifos:
        continue
    if bbox(destino_glifo) is not None or bbox(base) is None:
        continue  # ya tenia contorno, o la base tampoco esta dibujada
    escribir(destino_glifo, base, contornos(base), [marca_desplazada(base)])
    hechas.append(destino_glifo)

# --- tilde de la eñe: se dibuja con el grosor de la marca aguda -------------
def tilde(ancho, alto, base_y):
    """Onda geometrica, coherente con una display de trazo recto."""
    paso = ancho / 4
    return [[
        ("moveTo", [(0, base_y)]),
        ("lineTo", [(paso * 1.15, base_y + alto)]),
        ("lineTo", [(paso * 2.0, base_y + alto * 0.42)]),
        ("lineTo", [(paso * 3.0, base_y + alto * 0.42)]),
        ("lineTo", [(paso * 3.0, base_y + alto)]),
        ("lineTo", [(paso * 4.0, base_y + alto)]),
        ("lineTo", [(paso * 2.85, base_y)]),
        ("lineTo", [(paso * 2.0, base_y + alto * 0.58)]),
        ("lineTo", [(paso * 1.0, base_y + alto * 0.58)]),
        ("lineTo", [(paso * 1.0, base_y)]),
        ("closePath", []),
    ]]


def dieresis(ancho, alto, base_y):
    lado = alto
    hueco = ancho * 0.34
    puntos = []
    for x in (0.0, hueco + lado):
        puntos.append([
            ("moveTo", [(x, base_y)]),
            ("lineTo", [(x + lado, base_y)]),
            ("lineTo", [(x + lado, base_y + lado)]),
            ("lineTo", [(x, base_y + lado)]),
            ("closePath", []),
        ])
    return puntos


for destino_glifo, base, dibujo in [
    ("Ntilde", "N", tilde), ("ntilde", "n", tilde),
    ("Udieresis", "U", dieresis), ("udieresis", "u", dieresis),
]:
    if destino_glifo not in tabla or base not in glifos or bbox(destino_glifo) is not None:
        continue
    if bbox(base) is None:
        continue
    bx0, _, bx1, by1 = bbox(base)
    ancho_marca = (bx1 - bx0) * 0.62
    figura = dibujo(ancho_marca, grosor, ay0 - (CAP - by1))
    escribir(destino_glifo, base, contornos(base), [(figura, (bx0 + bx1) / 2 - ancho_marca / 2, 0)])
    hechas.append(destino_glifo)

print("glifos reconstruidos:", ", ".join(hechas))

# --- verificacion -----------------------------------------------------------
fuente.save("/tmp/_fcfast_reparada.otf")
rev = TTFont("/tmp/_fcfast_reparada.otf")
gs2, cm2 = rev.getGlyphSet(), rev.getBestCmap()
faltan = []
for ch in "ÁÉÍÓÚÜÑáéíóúüñ":
    gn = cm2.get(ord(ch))
    p = BoundsPen(gs2)
    gs2[gn].draw(p)
    if p.bounds is None:
        faltan.append(ch)
print("sin contorno tras la reparación:", faltan or "ninguno")

rev.flavor = "woff2"
rev.save(DESTINO)
print(f"{DESTINO} -> {os.path.getsize(DESTINO)//1024} KB")
