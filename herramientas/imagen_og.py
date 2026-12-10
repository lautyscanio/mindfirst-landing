"""Imagenes para compartir (Open Graph, 1200x630 PNG) en los tres idiomas y favicon.ico.

    python herramientas/imagen_og.py

PNG y no WebP: WhatsApp, LinkedIn y otros no muestran previsualizaciones en WebP. Usa las fuentes y colores de la landing.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

RAIZ = Path(__file__).resolve().parents[1]
A = RAIZ / "assets"
ANCHO, ALTO = 1200, 630
FONDO, TINTA, TINTA_2, VOS, IA = (13, 16, 33), (238, 240, 251), (182, 187, 216), (127, 159, 212), (165, 148, 216)
LEMAS = {
    "en": ("Stop depending on AI.", "Without giving it up.", "The AI for schools that makes students think first."),
    "es": ("Dejá de depender de la IA.", "Sin dejar de usarla.", "La IA para escuelas que hace pensar primero."),
    "pt": ("Pare de depender da IA.", "Sem deixar de usá-la.", "A IA para escolas que faz o aluno pensar primeiro."),
}


def fuente(nombre: str, tam: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(A / "fuentes" / nombre), tam)


def fondo() -> Image.Image:
    im = Image.new("RGB", (ANCHO, ALTO), FONDO)
    brillo = Image.new("RGB", (ANCHO, ALTO), FONDO)
    d = ImageDraw.Draw(brillo)
    d.ellipse((620, -260, 1500, 520), fill=(52, 46, 110))      # violeta apagado arriba a la derecha
    d.ellipse((-300, 380, 500, 1000), fill=(30, 46, 84))        # azul petroleo abajo a la izquierda
    return Image.blend(im, brillo.filter(ImageFilter.GaussianBlur(160)), 0.9)


def captura(im: Image.Image) -> None:
    app = Image.open(A / "app" / "home.webp").convert("RGB")
    ancho = 470
    app = app.resize((ancho, round(app.height * ancho / app.width)), Image.LANCZOS)
    mascara = Image.new("L", app.size, 0)
    ImageDraw.Draw(mascara).rounded_rectangle((0, 0, *app.size), radius=18, fill=255)
    x, y = ANCHO - ancho + 50, 200                               # sale un poco por el borde derecho
    sombra = Image.new("L", (ANCHO, ALTO), 0)
    ImageDraw.Draw(sombra).rounded_rectangle((x, y + 16, x + ancho, y + app.height + 16), radius=18, fill=150)
    im.paste((5, 6, 14), (0, 0), sombra.filter(ImageFilter.GaussianBlur(24)))
    im.paste(app, (x, y), mascara)
    ImageDraw.Draw(im).rounded_rectangle((x, y, x + ancho, y + app.height), radius=18, outline=(60, 66, 110), width=2)


def generar(idioma: str) -> None:
    linea_1, linea_2, bajada = LEMAS[idioma]
    im = fondo()
    captura(im)
    logo = Image.open(A / "logo_dark.png").convert("RGBA")
    logo = logo.resize((250, round(logo.height * 250 / logo.width)), Image.LANCZOS)
    im.paste(logo, (64, 54), logo)
    d = ImageDraw.Draw(im)
    titulo, texto = fuente("bricolage-grotesque-latin.woff2", 50), fuente("inter-latin.woff2", 26)
    d.text((64, 250), linea_1, font=titulo, fill=TINTA)
    d.text((64, 314), linea_2, font=titulo, fill=IA)
    y = 430
    for renglon in _cortar(d, bajada, texto, 680):
        d.text((64, y), renglon, font=texto, fill=TINTA_2)
        y += 38
    d.rounded_rectangle((64, 552, 76, 564), radius=3, fill=VOS)
    d.text((88, 544), "mindfirst.ar", font=fuente("inter-latin.woff2", 22), fill=TINTA_2)
    nombre = "og.png" if idioma == "en" else f"og-{idioma}.png"
    im.save(A / nombre, optimize=True)
    print("escrito:", f"assets/{nombre}")


def _cortar(d: ImageDraw.ImageDraw, texto: str, f: ImageFont.FreeTypeFont, ancho: int) -> list[str]:
    renglones, actual = [], ""
    for palabra in texto.split():
        prueba = f"{actual} {palabra}".strip()
        if d.textlength(prueba, font=f) <= ancho:
            actual = prueba
        else:
            renglones.append(actual)
            actual = palabra
    return renglones + [actual]


if __name__ == "__main__":
    for idioma in LEMAS:
        generar(idioma)
    icono = Image.open(A / "apple-touch-icon.png").convert("RGBA")
    icono.save(RAIZ / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    print("escrito: favicon.ico")
