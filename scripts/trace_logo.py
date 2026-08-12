"""Extrae el isotipo G/F del logo bitmap y lo vectoriza a SVG."""
from PIL import Image
import numpy as np, potrace, os, json

SRC = "/Users/macbookprom3/Desktop/GOLDEN FITNESS/logo.jpg.jpeg"
OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
im = Image.open(SRC).convert("RGB")
W, H = im.size
print("logo size", W, H)
a = np.asarray(im).astype(int)
# el oro del logo: R alto, G medio, B bajo
gold = (a[:, :, 0] > 90) & (a[:, :, 1] > 70) & (a[:, :, 2] < 120) & (a[:, :, 0] - a[:, :, 2] > 45)
white = (a[:, :, 0] > 170) & (a[:, :, 1] > 170) & (a[:, :, 2] > 170)
ink = gold | white
ys, xs = np.where(ink)
print("bbox tinta completa", xs.min(), ys.min(), xs.max(), ys.max())
# perfil horizontal de filas con tinta -> separar isotipo de wordmark
rows = ink.sum(axis=1)
nz = [i for i, v in enumerate(rows) if v > 3]
# buscar el hueco vertical mas grande entre bloques
gaps = []
for i in range(len(nz) - 1):
    if nz[i + 1] - nz[i] > 1:
        gaps.append((nz[i + 1] - nz[i], nz[i], nz[i + 1]))
gaps.sort(reverse=True)
print("gaps", gaps[:4])
