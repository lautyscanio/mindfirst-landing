# MIND FIRST — landing

Página de presentación de MIND FIRST, un producto de SORS Intelligence. Es estática: HTML, CSS y un poco de JavaScript,
sin build ni dependencias. La aplicación vive en otro repositorio (`Instituto-Politecnico-Modelo/mind-first`).

## Estructura

```
index.html      la página, en inglés (idioma por defecto y de respaldo)
i18n.js         traducciones al español y al portugués, según el idioma del navegador
styles.css      estilos (tokens de color y tipografía tomados de la app: Frontend/app.css)
main.js         pestañas Estudiantes | Docentes, entradas al hacer scroll y las dos partes interactivas
_redirects      /ai -> subdominio de la app (Cloudflare)
_headers        cabeceras de seguridad y caché (Cloudflare)
assets/         logos, fuentes (OFL) y capturas reales de la app en inglés
PRODUCT.md      verdad de producto para quien siga diseñando la página
```

## Idiomas

El HTML está en **inglés**. `i18n.js` pasa la página a **español rioplatense** (voseo) o **portugués de
Brasil** si el navegador lo pide; cualquier otro idioma ve inglés. No hay selector: se cambia desde el navegador.
Para probar o compartir un idioma concreto: `/?lang=en`, `/?lang=es`, `/?lang=pt`.

- Los términos son los de la app (`Frontend/i18n/*.json`, rama `dev`): etapas, "My progress", "What my teacher sees"…
- Un texto nuevo lleva `data-i18n="clave"` en el HTML (o `data-i18n-alt`, `data-i18n-aria`, `data-i18n-valor`) y su
  traducción en los diccionarios `es` y `pt` de `i18n.js`.
- Si se cambia el script en línea del `<head>`, hay que recalcular su hash en el CSP de `_headers`.

## Antes de publicar: reemplazar

| Dónde | Qué | Por qué |
|---|---|---|
| `_redirects` | Listo: `/ai` redirige a https://mindfirst.policloudservices.ipm.edu.ar/ | Los botones "Go to the app" apuntan directo a la app |
| `index.html` (1 vez) | `contacto@mindfirst.example` → el mail de contacto | "MIND FIRST for my school" |

## Probar en local

```bash
python -m http.server 8090      # y abrir http://localhost:8090  (o /?lang=pt#docentes)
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
