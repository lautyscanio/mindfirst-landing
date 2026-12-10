# MIND FIRST — landing

Página de presentación de MIND FIRST, un producto de SORS Intelligence. Es estática: HTML, CSS y un poco de JavaScript,
sin build ni dependencias. La aplicación vive en otro repositorio (`Instituto-Politecnico-Modelo/mind-first`).

## Estructura

```
index.html        la página en inglés: es la fuente (en / y también x-default)
es/index.html     español rioplatense  ┐ generadas por herramientas/generar.mjs a partir de index.html + i18n.js:
pt/index.html     portugués de Brasil  ┘ NO se editan a mano
i18n.js           diccionarios es/pt (los usa el generador) y, en el navegador, textos del JS y aviso de idioma
styles.css        estilos (tokens de color y tipografía tomados de la app: Frontend/app.css)
main.js           pestañas Estudiantes | Docentes, entradas al hacer scroll y las dos partes interactivas
analitica.js      panel "Mi progreso" de ejemplo
robots.txt        buscadores y todos los bots de IA permitidos, y el sitemap
sitemap.xml       las tres URLs con sus hreflang (generado)
llms.txt          resumen del producto en Markdown para IAs (ChatGPT, Claude, Perplexity)
<clave>.txt       clave de IndexNow (Bing, Yandex y otros): no borrar
herramientas/     generar.mjs (páginas por idioma y SEO) e imagen_og.py (imágenes para compartir y favicon.ico)
_redirects        /ai -> subdominio de la app (Cloudflare)
_headers          cabeceras de seguridad y caché (Cloudflare); el hash del CSP lo actualiza el generador
assets/           logos, fuentes (OFL), imágenes para compartir (og*.png) y capturas reales de la app en inglés
PRODUCT.md        verdad de producto para quien siga diseñando la página
```

## Idiomas y SEO

Cada idioma tiene su URL: **/** inglés, **/es/** español y **/pt/** portugués. Google rastrea sin idioma y las IAs no
ejecutan JavaScript: si la traducción se hiciera en el navegador, para ellos la página existiría solo en inglés. Por eso
las páginas /es/ y /pt/ se generan con el texto ya escrito:

```bash
node herramientas/generar.mjs              # después de tocar index.html o i18n.js
node herramientas/generar.mjs --verificar  # lo corre GitHub Actions en cada push
python herramientas/imagen_og.py           # solo si cambian el lema o la captura de las imágenes para compartir
```

- Un texto nuevo lleva `data-i18n="clave"` en el HTML (o `data-i18n-alt`, `data-i18n-aria`, `data-i18n-valor`, o
  `data-i18n-plantilla` + `data-i18n-n` para "Sesión 8") y su traducción en los diccionarios `es` y `pt` de `i18n.js`.
  Si falta una traducción, el generador falla y dice cuál.
- El generador escribe en cada página título, descripción, canonical, hreflang, Open Graph/Twitter y los datos
  estructurados (JSON-LD: Organization, WebSite, WebPage, SoftwareApplication y FAQPage, armada con las preguntas
  visibles de la sección "Questions"). Los títulos y descripciones están al principio de `herramientas/generar.mjs`.
- No se redirige según el idioma del navegador (le escondería páginas a Google): si el navegador prefiere otro de los
  tres idiomas, aparece un aviso para cambiar. Los enlaces viejos con `?lang=es` llevan a /es/.
- Los términos son los de la app (`Frontend/i18n/*.json`): etapas, "Mi progreso", "Qué ve mi docente"…
- Indexación: Google Search Console y Bing Webmaster Tools (propiedad de dominio verificada por DNS en Cloudflare), con
  el sitemap enviado. ChatGPT busca con el índice de Bing y su bot OAI-SearchBot; Perplexity y Claude, con sus bots:
  todos permitidos en `robots.txt`. Tras cambios grandes se puede avisar a Bing por IndexNow con la clave de la raíz.

## Antes de publicar: reemplazar

| Dónde | Qué | Por qué |
|---|---|---|
| `_redirects` | Listo: `/ai` redirige a https://mindfirst.policloudservices.ipm.edu.ar/ | Los botones "Go to the app" apuntan directo a la app |
| `index.html` (1 vez) | `contacto@mindfirst.example` → el mail de contacto | "MIND FIRST for my school" |

## Probar en local

```bash
python -m http.server 8090      # y abrir http://localhost:8090  (o /pt/#docentes)
```

Las rutas son absolutas (`/styles.css`), así que hay que servir la carpeta, no abrir el archivo suelto. `/ai` solo
redirige en Cloudflare; en local da 404.

## Publicar gratis en Cloudflare

1. Subir este repo a GitHub (repo propio, separado de la app).
2. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**, elegir el repo. *Build command*: vacío.
   *Build output directory*: `/`. Cada push a `main` publica solo.
3. **Custom domains**: agregar el dominio raíz. La app va en `app.` del mismo dominio.

`_redirects` y `_headers` los lee Cloudflare automáticamente.

## Capturas de la app

`assets/app/*.webp` son capturas reales de MIND FIRST **en inglés** (rama `dev`, spec 015) con datos de demostración
sintéticos (`python -m app.tools.sembrar_demo` y `--escuela`, con los textos de demo traducidos al inglés y nombres
ficticios). No hay personas reales. Cada captura tiene una versión `-movil` recortada para que se lea en pantallas chicas.

Para sacarlas se corrigieron, solo en la copia de prueba, tres textos en inglés de la app que hay que corregir también en
`dev` (`Frontend/i18n/en.json`): la etapa E3 dice "Review log" (debería ser "Plan review"), la columna del docente dice
"Your own ideas" (debería ser "Own ideas") y el ajuste dice "Answers with your own ideas" (debería ser "Answers with
their own ideas"). Si cambia la interfaz de la app, conviene volver a sacarlas.

## Probar la demo

La sección `#probar` publica las credenciales de la escuela de demostración de la app (`escuela-demo`, sembrada con
`python -m app.tools.sembrar_demo --escuela`). Es compartida por todos los que la prueban: la app no deja cambiar sus
contraseñas ni roles, ni desactivar o borrar cuentas, ni invitar docentes o tocar el plan (`Backend/app/escuelas/demo.py`).
Si se vuelve a sembrar con otra contraseña, hay que cambiarla también acá (`index.html`).

## Las partes interactivas

- **El borrador cita tus palabras** (pestaña Estudiantes): lo que se escribe aparece citado en azul en el borrador de
  ejemplo y se recalcula el porcentaje de palabras propias. Es una demostración en el navegador; no llama a ninguna IA.
- **Ajustes del agente** (pestaña Docentes): los rangos (1–4, 3–5, 6–12), los valores por defecto y la frase de vista
  previa replican `Backend/app/parametros/vista_previa.py` de la app, en los tres idiomas. Si cambian allá, actualizar
  `main.js`.
