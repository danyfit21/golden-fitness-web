# Materiales de origen

Copias reducidas de los originales del cliente, para que el repositorio sea
autocontenido sin arrastrar los archivos de 13 MB que salen del teléfono.

- `fotos/` — fotografía del local, sin el grading de marca aplicado.
- `productos/` — packshots con fondo transparente, sin normalizar.
- `logo-original.jpg` — logotipo completo tal como lo entregó el cliente.
- `hombre-recorte.png`, `mujer-recorte.png` — recortes de personas con canal alfa.

Lo que publica la web sale de aquí a través de `scripts/build_assets.py`, que
aplica el grading de marca y normaliza los packshots a `public/`.

La tipografía de marca original vive en la carpeta del cliente; en el
repositorio está solo la versión reparada y convertida (`src/fuentes/`).
