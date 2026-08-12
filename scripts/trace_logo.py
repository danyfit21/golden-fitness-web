"""Extrae el isotipo G/F del logo bitmap, lo vectoriza a SVG y genera PNG con alfa."""
from PIL import Image
import numpy as np, potrace, os

SRC = "/Users/macbookprom3/Desktop/GOLDEN FITNESS/logo.jpg.jpeg"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "public", "marca")
os.makedirs(PUB, exist_ok=True)

im = Image.open(SRC).convert("RGB")
a = np.asarray(im).astype(int)
gold = (a[:, :, 0] > 90) & (a[:, :, 1] > 70) & (a[:, :, 2] < 120) & (a[:, :, 0] - a[:, :, 2] > 45)
white = (a[:, :, 0] > 170) & (a[:, :, 1] > 170) & (a[:, :, 2] > 170)
ink = gold | white

def bbox(mask):
    ys, xs = np.where(mask)
    return xs.min(), ys.min(), xs.max(), ys.max()

def trace(mask, x0, y0, x1, y1, pad, name, viewpad=0.0):
    sub = mask[y0:y1 + 1, x0:x1 + 1]
    bmp = potrace.Bitmap(sub)
    path = bmp.trace(turdsize=8, alphamax=1.0, opttolerance=0.2)
    h, w = sub.shape
    d = []
    for curve in path:
        sp = curve.start_point; sx, sy = sp.x, sp.y
        d.append(f"M{sx:.2f} {sy:.2f}")
        for seg in curve:
            if seg.is_corner:
                d.append(f"L{seg.c.x:.2f} {seg.c.y:.2f}L{seg.end_point.x:.2f} {seg.end_point.y:.2f}")
            else:
                d.append(f"C{seg.c1.x:.2f} {seg.c1.y:.2f} {seg.c2.x:.2f} {seg.c2.y:.2f} {seg.end_point.x:.2f} {seg.end_point.y:.2f}")
        d.append("Z")
    dd = "".join(d)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" fill="currentColor">'
           f'<path fill-rule="evenodd" d="{dd}"/></svg>')
    open(os.path.join(PUB, name + ".svg"), "w").write(svg)
    print(name, "->", w, "x", h, "| paths:", len(path.curves), "| d len", len(dd))
    return dd, w, h

# isotipo: filas 342..572
iso = np.zeros_like(ink); iso[342:573, :] = ink[342:573, :]
x0, y0, x1, y1 = bbox(iso)
print("isotipo bbox", x0, y0, x1, y1)
trace(iso, x0, y0, x1, y1, 0, "isotipo")

# logo completo (isotipo + wordmark)
x0, y0, x1, y1 = bbox(ink)
trace(ink, x0, y0, x1, y1, 0, "logo-completo")

# PNG con alfa del logo completo: la tinta conserva su color, el negro se vuelve transparente
rgba = np.dstack([a.astype(np.uint8), (np.clip(a.max(axis=2), 0, 255)).astype(np.uint8)])
lum = a.max(axis=2)
alpha = np.clip((lum - 24) * (255 / (200 - 24)), 0, 255).astype(np.uint8)
rgb = a.astype(np.uint8).copy()
out = Image.fromarray(np.dstack([rgb, alpha]), "RGBA")
xs0, ys0, xs1, ys1 = bbox(ink)
out.crop((xs0 - 8, ys0 - 8, xs1 + 9, ys1 + 9)).save(os.path.join(PUB, "logo-completo.png"))
iso_img = out.crop((*bbox(iso)[:2], bbox(iso)[2] + 1, bbox(iso)[3] + 1))
iso_img.save(os.path.join(PUB, "isotipo.png"))
print("PNGs ok")
