#!/usr/bin/env node
// Paginas por idioma y SEO de la landing. Sin dependencias.
//
//   node herramientas/generar.mjs              escribe /es/index.html, /pt/index.html, el bloque SEO de index.html,
//                                               sitemap.xml y el hash del script en linea en el CSP de _headers
//   node herramientas/generar.mjs --verificar  no escribe nada: falla si algo de eso no esta al dia
//
// Por que: Google rastrea sin idioma y las IAs no ejecutan JavaScript. Si el espanol y el portugues solo se aplican en el
// navegador, para ellos la pagina existe solo en ingles. Cada idioma necesita su URL con el texto ya escrito en el HTML.
// Fuente de verdad: index.html (ingles) + los diccionarios de i18n.js. Las paginas /es/ y /pt/ no se editan a mano.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITIO = "https://mindfirst.ar";
const APP = "https://mindfirst.policloudservices.ipm.edu.ar/";
const ogImagen = (l) => `${SITIO}/assets/${l === "en" ? "og" : `og-${l}`}.png`;   // las arma herramientas/imagen_og.py
const VERIFICAR = process.argv.includes("--verificar");

// Titulo para buscadores (hasta ~60 caracteres, con lo que se busca: IA, escuelas) y, para compartir, el lema.
const IDIOMAS = {
  en: {
    ruta: "/", locale: "en_US",
    titulo: "MIND FIRST · AI for schools that makes students think first",
    lema: "Stop depending on AI. Without giving it up.",
    descripcion: "AI agent for schools that asks before it answers: students bring the ideas, the draft marks what's theirs and teachers see how they worked.",
    og_alt: "MIND FIRST: the student's ideas in blue, what the AI added in violet.",
  },
  es: {
    ruta: "/es/", locale: "es_AR",
    titulo: "MIND FIRST · La IA para escuelas que hace pensar primero",
    lema: "Dejá de depender de la IA. Sin dejar de usarla.",
    descripcion: "Agente de IA para escuelas que pregunta antes de responder: el alumno pone las ideas, el borrador marca qué es suyo y el docente ve cómo trabajó.",
    og_alt: "MIND FIRST: las ideas del alumno en azul, lo que agregó la IA en violeta.",
  },
  pt: {
    ruta: "/pt/", locale: "pt_BR",
    titulo: "MIND FIRST · A IA para escolas que faz o aluno pensar primeiro",
    lema: "Pare de depender da IA. Sem deixar de usá-la.",
    descripcion: "Agente de IA para escolas que pergunta antes de responder: o aluno traz as ideias, o rascunho marca o que é dele e o professor vê como trabalhou.",
    og_alt: "MIND FIRST: as ideias do aluno em azul, o que a IA acrescentou em violeta.",
  },
};

const sinCR = (s) => s.replace(/\r\n/g, "\n");          // en Windows git puede dejar CRLF: se compara sin eso
const leer = (f) => sinCR(readFileSync(join(RAIZ, f), "utf8"));
const texto = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const atributo = (s) => texto(s).replace(/"/g, "&quot;");
const decodificar = (s) => s.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const url = (l) => SITIO + IDIOMAS[l].ruta;

function diccionarios() {
  const fuente = leer("i18n.js");
  const m = fuente.match(/const TEXTOS = (\{[\s\S]*?\r?\n {2}\});\r?\n/);
  if (!m) throw new Error("no encontre `const TEXTOS = {...};` en i18n.js");
  return new Function(`return ${m[1]}`)();
}

// Lo mismo que hace i18n.js en el navegador (textContent, alt, aria-label, value y el asunto del mail), pero en el HTML.
function traducir(html, idioma, t, faltan) {
  const valor = (k) => {
    if (t[k]) return t[k];
    faltan.add(`${idioma}:${k}`);
    return null;
  };
  html = html.replace(/<html lang="[^"]*">/, `<html lang="${idioma}">`);
  html = html.replace(/<([a-z0-9]+)(\s[^>]*?\bdata-i18n="([^"]+)"[^>]*)>([\s\S]*?)<\/\1>/g, (todo, tag, attrs, k, adentro) => {
    if (adentro.includes("<")) throw new Error(`data-i18n="${k}" tiene etiquetas adentro: i18n.js las borraria (textContent)`);
    const v = valor(k);
    return v ? `<${tag}${attrs}>${texto(v)}</${tag}>` : todo;
  });
  const enAtributo = (marca, attr) => {
    html = html.replace(new RegExp(`<(?!textarea\\b)[^>]*\\b${marca}="([^"]+)"[^>]*>`, "g"), (tagEntero, k) => {
      const v = valor(k);
      if (!v) return tagEntero;
      const re = new RegExp(`\\b${attr}="[^"]*"`);
      return re.test(tagEntero) ? tagEntero.replace(re, `${attr}="${atributo(v)}"`) : tagEntero.replace(/\s*\/?>$/, (fin) => ` ${attr}="${atributo(v)}"${fin}`);
    });
  };
  // <textarea>: el valor inicial es su contenido, no un atributo
  html = html.replace(/(<textarea\b[^>]*\bdata-i18n-valor="([^"]+)"[^>]*>)([\s\S]*?)<\/textarea>/g, (todo, abre, k) => {
    const v = valor(k);
    return v ? `${abre}${texto(v)}</textarea>` : todo;
  });
  // Plantillas con numero (data-i18n-plantilla="_an_sesion" data-i18n-n="8" -> "Sesion 8"); en el navegador las arma el JS
  html = html.replace(/<([a-z0-9]+)(\s[^>]*?\bdata-i18n-plantilla="([^"]+)"[^>]*?\bdata-i18n-n="([^"]+)"[^>]*)>([^<]*)<\/\1>/g, (todo, tag, attrs, k, n) => {
    const v = valor(k);
    return v ? `<${tag}${attrs}>${texto(v.split("{n}").join(n))}</${tag}>` : todo;
  });
  enAtributo("data-i18n-alt", "alt");
  enAtributo("data-i18n-aria", "aria-label");
  enAtributo("data-i18n-valor", "value");
  enAtributo("data-i18n-href", "href");              // enlaces a la versión de cada idioma (política de privacidad)
  enAtributo("data-i18n-copiar", "data-copiar");      // las credenciales de la demo: otra escuela segun el idioma
  if (t._asunto) html = html.replace(/subject=MIND%20FIRST%20demo%20for%20my%20school/g, `subject=${encodeURIComponent(t._asunto)}`);
  return html;
}

function preguntas(html) {
  const salida = [];
  const re = /<summary data-i18n="[^"]+">([\s\S]*?)<\/summary>\s*<p data-i18n="[^"]+">([\s\S]*?)<\/p>/g;
  for (const m of html.matchAll(re)) salida.push({ q: decodificar(m[1]).trim(), a: decodificar(m[2]).trim() });
  if (salida.length < 5) throw new Error("no encontre las preguntas frecuentes en el HTML");
  return salida;
}

function datosEstructurados(idioma, html) {
  const c = IDIOMAS[idioma], u = url(idioma);
  const org = `${SITIO}/#organizacion`, sitio = `${SITIO}/#sitio`, app = `${SITIO}/#app`;
  const grafo = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": org, name: "MIND FIRST", url: `${SITIO}/`, email: "contact@mindfirst.ar",
        logo: { "@type": "ImageObject", url: `${SITIO}/assets/logo_light.png` }, slogan: c.lema },
      { "@type": "WebSite", "@id": sitio, url: `${SITIO}/`, name: "MIND FIRST", inLanguage: ["en", "es", "pt"], publisher: { "@id": org } },
      { "@type": "WebPage", "@id": `${u}#pagina`, url: u, name: c.titulo, description: c.descripcion, inLanguage: idioma,
        isPartOf: { "@id": sitio }, about: { "@id": app }, primaryImageOfPage: { "@type": "ImageObject", url: ogImagen(idioma) } },
      { "@type": "SoftwareApplication", "@id": app, name: "MIND FIRST", applicationCategory: "EducationalApplication",
        operatingSystem: "Web", url: APP, description: c.descripcion, inLanguage: ["es", "en", "pt"], publisher: { "@id": org },
        audience: { "@type": "EducationalAudience", educationalRole: ["student", "teacher"] },
        screenshot: `${SITIO}/assets/app/task-progress.webp` },
      { "@type": "FAQPage", "@id": `${u}#preguntas`, inLanguage: idioma,
        mainEntity: preguntas(html).map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    ],
  };
  return JSON.stringify(grafo).replace(/</g, "\\u003c");
}

function bloqueSeo(idioma, html) {
  const c = IDIOMAS[idioma], u = url(idioma);
  const alternos = Object.keys(IDIOMAS).map((l) => `  <link rel="alternate" hreflang="${l}" href="${url(l)}" />`);
  const otros = Object.keys(IDIOMAS).filter((l) => l !== idioma).map((l) => `  <meta property="og:locale:alternate" content="${IDIOMAS[l].locale}" />`);
  return [
    "  <!-- seo:inicio (lo escribe herramientas/generar.mjs: no editar a mano) -->",
    `  <title>${texto(c.titulo)}</title>`,
    `  <meta name="description" content="${atributo(c.descripcion)}" />`,
    `  <meta http-equiv="content-language" content="${idioma}" />`,
    '  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />',
    '  <meta name="theme-color" content="#0d1021" />',
    `  <link rel="canonical" href="${u}" />`,
    ...alternos,
    `  <link rel="alternate" hreflang="x-default" href="${url("en")}" />`,
    '  <meta property="og:site_name" content="MIND FIRST" />',
    '  <meta property="og:type" content="website" />',
    `  <meta property="og:locale" content="${c.locale}" />`,
    ...otros,
    `  <meta property="og:title" content="${atributo(`MIND FIRST · ${c.lema}`)}" />`,
    `  <meta property="og:description" content="${atributo(c.descripcion)}" />`,
    `  <meta property="og:url" content="${u}" />`,
    `  <meta property="og:image" content="${ogImagen(idioma)}" />`,
    '  <meta property="og:image:type" content="image/png" />',
    '  <meta property="og:image:width" content="1200" />',
    '  <meta property="og:image:height" content="630" />',
    `  <meta property="og:image:alt" content="${atributo(c.og_alt)}" />`,
    '  <meta name="twitter:card" content="summary_large_image" />',
    `  <meta name="twitter:title" content="${atributo(`MIND FIRST · ${c.lema}`)}" />`,
    `  <meta name="twitter:description" content="${atributo(c.descripcion)}" />`,
    `  <meta name="twitter:image" content="${ogImagen(idioma)}" />`,
    `  <script type="application/ld+json">${datosEstructurados(idioma, html)}</script>`,
    "  <!-- seo:fin -->",
  ].join("\n");
}

const conSeo = (idioma, html) =>
  html.replace(/ {2}<!-- seo:inicio[\s\S]*?<!-- seo:fin -->/, () => bloqueSeo(idioma, html)).replace(/(<a class="marca" href=")[^"]*(" data-inicio)/, `$1${IDIOMAS[idioma].ruta}$2`);

function sitemap() {
  const hoy = new Date().toISOString().slice(0, 10);
  const entradas = Object.keys(IDIOMAS).map((l) => [
    "  <url>",
    `    <loc>${url(l)}</loc>`,
    `    <lastmod>${hoy}</lastmod>`,
    ...Object.keys(IDIOMAS).map((x) => `    <xhtml:link rel="alternate" hreflang="${x}" href="${url(x)}" />`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${url("en")}" />`,
    "  </url>",
  ].join("\n"));
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entradas.join("\n")}\n</urlset>\n`;
}

function cabeceras(html) {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (scripts.length !== 1) throw new Error(`esperaba un solo script en linea y hay ${scripts.length}`);
  const hash = createHash("sha256").update(scripts[0], "utf8").digest("base64");
  return leer("_headers").replace(/'sha256-[A-Za-z0-9+/=]+'/, `'sha256-${hash}'`);
}

const dic = diccionarios();
const faltan = new Set();
const fuente = leer("index.html");
const archivos = { "index.html": conSeo("en", fuente) };
for (const l of ["es", "pt"]) archivos[`${l}/index.html`] = conSeo(l, traducir(fuente, l, dic[l], faltan));
archivos["sitemap.xml"] = sitemap();
archivos["_headers"] = cabeceras(archivos["index.html"]);

if (faltan.size) {
  console.error(`Faltan traducciones (quedan en ingles): ${[...faltan].join(", ")}`);
  process.exitCode = 1;
}

const sinFecha = (s) => s.replace(/<lastmod>[^<]*<\/lastmod>/g, "");
let desactualizados = 0;
for (const [ruta, contenido] of Object.entries(archivos)) {
  const destino = join(RAIZ, ruta);
  const actual = existsSync(destino) ? sinCR(readFileSync(destino, "utf8")) : null;
  const igual = actual !== null && (ruta === "sitemap.xml" ? sinFecha(actual) === sinFecha(contenido) : actual === contenido);
  if (igual) continue;
  if (VERIFICAR) {
    console.error(`desactualizado: ${ruta}`);
    desactualizados++;
  } else {
    mkdirSync(dirname(destino), { recursive: true });
    writeFileSync(destino, contenido);
    console.log(`escrito: ${ruta}`);
  }
}
if (VERIFICAR && desactualizados) {
  console.error("Corre `node herramientas/generar.mjs` y commitea el resultado.");
  process.exitCode = 1;
} else if (VERIFICAR && !process.exitCode) console.log("todo al dia");
