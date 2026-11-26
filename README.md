# MIND FIRST — landing

Página de presentación de MIND FIRST, un producto de SORS Solutions. Es estática: HTML, CSS y un poco de JavaScript, sin
build ni dependencias. La aplicación vive en otro repositorio (`Instituto-Politecnico-Modelo/mind-first`).

## Estructura

```
index.html      la página
styles.css      estilos (tokens de color y tipografía tomados de la app: Frontend/app.css)
main.js         entradas al hacer scroll y las dos partes interactivas
_redirects      /ai -> subdominio de la app (Cloudflare)
_headers        cabeceras de seguridad y cache (Cloudflare)
assets/         logos, fuentes (OFL) y capturas reales de la app
```

## Antes de publicar: reemplazar

| Dónde | Qué | Por qué |
|---|---|---|
| `_redirects` | `app.DOMINIO` → el subdominio real de la app (ej. `app.mindfirst.com.ar`) | El botón "Ir a la aplicación" apunta a `/ai` |
| `index.html` (2 veces) | `contacto@mindfirst.example` → el mail de contacto | "Escribinos" para escuelas |
| `index.html` | "Gratis para estudiantes" y "Hecho en Argentina" | Confirmar que son ciertos |

## Probar en local

```bash
python -m http.server 8020      # y abrir http://localhost:8020
```

(`/ai` solo redirige en Cloudflare; en local da 404.)

## Publicar gratis en Cloudflare

1. Subir este repo a GitHub (repo propio, separado de la app).
2. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**, elegir el repo. *Build command*: vacío.
   *Build output directory*: `/`. Cada push a `main` publica solo.
3. **Custom domains**: agregar el dominio raíz (`mindfirst.com.ar`). La app va en `app.` del mismo dominio.

`_redirects` y `_headers` los lee Cloudflare automáticamente.

## Capturas de la app

Las imágenes de `assets/app/` son capturas reales de MIND FIRST con datos de demostración sintéticos
(`python -m app.tools.sembrar_demo` y `--escuela` en el repo de la app). No hay fotos de terceros ni de personas reales.
Si cambia la interfaz de la app, conviene volver a sacarlas.

## Las partes interactivas

- **El borrador cita tus palabras**: lo que se escribe a la izquierda aparece citado en azul en el borrador de ejemplo,
  y se recalcula el porcentaje de palabras propias. Es una demostración en el navegador; no llama a ninguna IA.
- **Ajustes del docente**: los rangos (1–4, 3–5, 6–12), los valores por defecto y la frase de vista previa replican
  `Backend/app/parametros/vista_previa.py` de la app. Si esos cambian allá, actualizar `main.js`.
