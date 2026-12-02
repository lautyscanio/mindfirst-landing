// MIND FIRST — landing: panel de analitica interactivo ("Mi progreso"). Datos sinteticos de una cuenta de demostracion.
// Sin dependencias. Solo transform/opacity en las animaciones; todo se apaga con prefers-reduced-motion.
(() => {
  const raiz = document.getElementById("analitica");
  if (!raiz) return;
  const L = window.MFLanding || { texto: (k, v) => (v && v.n) || "" };
  const reducido = window.matchMedia("(prefers-reduced-motion: reduce)");
  const alumno = raiz.querySelector('[data-panel="alumno"]');
  const $ = (s) => alumno.querySelector(s);

  // ---------------------------------------------------------------- datos (8 sesiones de un mismo estudiante)
  const DATOS = {
    ip: { serie: [38, 45, 43, 52, 58, 64, 71, 80], max: 100, sufijo: "" },
    ideas: { serie: [22, 30, 27, 38, 44, 51, 60, 68], max: 100, sufijo: "%" },
    palabras: { serie: [84, 120, 105, 160, 190, 226, 268, 312], max: 350, sufijo: "" },
  };
  const ETAPA = [3, 4, 4, 5, 6, 6, 7, 7];
  const N = ETAPA.length;

  // ---------------------------------------------------------------- geometria del grafico (viewBox 640 x 280)
  const X0 = 44, X1 = 616, Y0 = 24, Y1 = 236;
  const xDe = (i) => X0 + (i * (X1 - X0)) / (N - 1);
  const yDe = (v, max) => Y1 - (v / max) * (Y1 - Y0);

  const linea = $(".an__linea");
  const area = $(".an__area");
  const marcas = $(".an__marcas");
  const guia = $(".an__guia");
  const globo = $(".an__globo");
  const etiquetasY = [...raiz.querySelectorAll(".an__eje-y text")];
  const botonesMetrica = [...raiz.querySelectorAll("[data-metrica]")];

  let metrica = "ip";
  let elegida = N - 1;
  let puntos = DATOS.ip.serie.map((v, i) => [xDe(i), yDe(v, DATOS.ip.max)]);

  // curva suave (Catmull-Rom -> Bezier) que pasa por todos los puntos
  function trazo(p) {
    let d = `M${p[0][0]},${p[0][1]}`;
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      const c1 = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
      const c2 = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
      d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${c[0]},${c[1].toFixed(1)}`;
    }
    return d;
  }
  function pintar(p) {
    const d = trazo(p);
    linea.setAttribute("d", d);
    area.setAttribute("d", `${d} L${X1},${Y1} L${X0},${Y1} Z`);
    botones.forEach((b, i) => {
      b.style.left = `${(p[i][0] / 640) * 100}%`;
      b.style.top = `${(p[i][1] / 280) * 100}%`;
    });
    ubicarGuia(p);
  }

  // ---------------------------------------------------------------- puntos (botones accesibles sobre el SVG)
  const botones = Array.from({ length: N }, (_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "an__punto";
    b.addEventListener("click", () => elegir(i));
    b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") elegir(i); });
    b.addEventListener("focus", () => elegir(i));
    b.addEventListener("keydown", (e) => {
      const paso = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
      if (!paso) return;
      e.preventDefault();
      botones[Math.max(0, Math.min(N - 1, i + paso))].focus();
    });
    marcas.append(b);
    return b;
  });

  function ubicarGuia(p) {
    const [x, y] = p[elegida];
    guia.style.left = `${(x / 640) * 100}%`;
    globo.style.left = `${(x / 640) * 100}%`;
    globo.style.top = `${(y / 280) * 100}%`;
    globo.classList.toggle("an__globo--izq", elegida >= N - 2);
  }

  // ---------------------------------------------------------------- numeros que cuentan hacia su valor
  const animaciones = new WeakMap();
  function contar(el, hasta, sufijo = "") {
    const desde = Number(el.dataset.valor || 0);
    el.dataset.valor = hasta;
    cancelAnimationFrame(animaciones.get(el));
    if (reducido.matches || desde === hasta) { el.textContent = `${hasta}${sufijo}`; return; }
    const t0 = performance.now(), dur = 520;
    const paso = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = `${Math.round(desde + (hasta - desde) * e)}${sufijo}`;
      if (k < 1) animaciones.set(el, requestAnimationFrame(paso));
    };
    animaciones.set(el, requestAnimationFrame(paso));
  }

  // ---------------------------------------------------------------- detalle de la sesion elegida
  const anillo = $(".an__anillo-valor");
  const CIRC = 2 * Math.PI * 52;
  anillo.style.strokeDasharray = `${CIRC}`;
  const nombreEtapa = (n) => {
    const el = document.querySelector(`[data-i18n="e${n}"]`);
    return el ? el.textContent : `E${n}`;
  };

  function detalle() {
    const i = elegida;
    const ip = DATOS.ip.serie[i], ideas = DATOS.ideas.serie[i];
    $(".an__sesion").textContent = L.texto("_an_sesion", { n: i + 1 });
    contar($(".an__ip"), ip);
    anillo.style.strokeDashoffset = `${CIRC * (1 - ip / 100)}`;
    contar($(".an__ideas-tuyas"), ideas, "%");
    contar($(".an__ideas-ia"), 100 - ideas, "%");
    $(".an__barra-tuya").style.transform = `scaleX(${ideas / 100})`;
    alumno.querySelectorAll(".an__etapas i").forEach((el, k) => el.classList.toggle("on", k < ETAPA[i]));
    $(".an__etapa-nombre").textContent = `E${ETAPA[i]} · ${nombreEtapa(ETAPA[i])}`;
    const delta = $(".an__delta");
    if (i === 0) { delta.textContent = L.texto("_an_primera"); delta.dataset.signo = "0"; }
    else {
      const d = DATOS[metrica].serie[i] - DATOS[metrica].serie[i - 1];
      delta.textContent = L.texto("_an_delta", { s: `${d > 0 ? "+" : ""}${d}${DATOS[metrica].sufijo}` });
      delta.dataset.signo = d > 0 ? "1" : d < 0 ? "-1" : "0";
    }
    const m = DATOS[metrica];
    $(".an__globo-valor").textContent = `${m.serie[i]}${m.sufijo}`;
    botones.forEach((b, k) => {
      b.setAttribute("aria-pressed", String(k === i));
      b.setAttribute("aria-label", `${L.texto("_an_sesion", { n: k + 1 })}: ${m.serie[k]}${m.sufijo}`);
    });
  }

  function elegir(i) {
    if (i === elegida && raiz.dataset.listo) return;
    elegida = i;
    ubicarGuia(puntos);
    detalle();
  }

  // ---------------------------------------------------------------- cambiar de metrica (la curva se transforma)
  let anim = null;
  function cambiarMetrica(nueva) {
    metrica = nueva;
    botonesMetrica.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.metrica === nueva)));
    raiz.querySelectorAll("[data-explica]").forEach((p) => { p.hidden = p.dataset.explica !== nueva; });
    raiz.dataset.vista = nueva;
    const m = DATOS[nueva];
    etiquetasY.forEach((t, k) => { t.textContent = String(Math.round((m.max * (etiquetasY.length - 1 - k)) / (etiquetasY.length - 1))); });
    const destino = m.serie.map((v, i) => [xDe(i), yDe(v, m.max)]);
    const origen = puntos.map((p) => [...p]);
    cancelAnimationFrame(anim);
    if (reducido.matches) { puntos = destino; pintar(puntos); detalle(); return; }
    const t0 = performance.now(), dur = 560;
    const paso = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;   // ease-in-out: la curva se mueve en pantalla
      puntos = origen.map((p, i) => [p[0], p[1] + (destino[i][1] - p[1]) * e]);
      pintar(puntos);
      if (k < 1) anim = requestAnimationFrame(paso);
    };
    anim = requestAnimationFrame(paso);
    detalle();
  }
  botonesMetrica.forEach((b) => b.addEventListener("click", () => cambiarMetrica(b.dataset.metrica)));

  // ---------------------------------------------------------------- profundidad 3D: el panel sigue al puntero (con resorte)
  const escena = raiz.querySelector(".an__escena");
  const puedeInclinar = window.matchMedia("(hover: hover) and (pointer: fine)");
  let objetivo = { x: 0, y: 0 }, actual = { x: 0, y: 0 }, vel = { x: 0, y: 0 }, bucle = null;
  function resorte() {
    for (const eje of ["x", "y"]) {
      const fuerza = (objetivo[eje] - actual[eje]) * 0.08;   // rigidez
      vel[eje] = (vel[eje] + fuerza) * 0.78;                  // amortiguacion
      actual[eje] += vel[eje];
    }
    const panel = escena.querySelector(".an__panel:not([hidden])");
    panel.style.transform = `rotateX(${actual.y.toFixed(2)}deg) rotateY(${actual.x.toFixed(2)}deg)`;
    const quieto = Math.abs(objetivo.x - actual.x) + Math.abs(objetivo.y - actual.y) + Math.abs(vel.x) + Math.abs(vel.y) < 0.01;
    bucle = quieto ? null : requestAnimationFrame(resorte);
  }
  function mover() { if (!bucle) bucle = requestAnimationFrame(resorte); }
  escena.addEventListener("pointermove", (e) => {
    if (!puedeInclinar.matches || reducido.matches || e.pointerType !== "mouse") return;
    const r = escena.getBoundingClientRect();
    objetivo = { x: ((e.clientX - r.left) / r.width - 0.5) * 7, y: -((e.clientY - r.top) / r.height - 0.5) * 5 };
    mover();
  });
  escena.addEventListener("pointerleave", () => { objetivo = { x: 0, y: 0 }; mover(); });

  // ---------------------------------------------------------------- arranque: se dibuja al entrar en pantalla
  pintar(puntos);
  cambiarMetrica("ip");
  raiz.dataset.listo = "1";
  elegir(N - 1);
  const dibujar = () => raiz.classList.add("an--dibujado");
  if (!("IntersectionObserver" in window) || reducido.matches) dibujar();
  else {
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { dibujar(); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(raiz);
  }
})();

// ---------------------------------------------------------------- vista del docente: la clase entera, por etapa
(() => {
  const raiz = document.getElementById("analitica");
  if (!raiz) return;
  const L = window.MFLanding || { texto: () => "" };
  const reducido = window.matchMedia("(prefers-reduced-motion: reduce)");
  const panelClase = raiz.querySelector('[data-panel="docente"]');
  const paneles = { alumno: raiz.querySelector('[data-panel="alumno"]'), docente: panelClase };

  // [nombre, etapa (0 = sin empezar), participacion, ideas propias en el borrador, dias desde la ultima actividad]
  const CLASE = [
    ["Ana Torres", 7, 78, 70, 1], ["Ben Carter", 3, 41, 0, 2], ["Camila Rocha", 7, 85, 74, 0], ["Daniel Kim", 0, 0, 0, null],
    ["Elena Petrova", 6, 69, 58, 0], ["Felipe Souza", 4, 52, 0, 1], ["Grace Okoye", 7, 81, 72, 1], ["Hugo Martin", 2, 38, 0, 3],
    ["Isabel Cruz", 7, 74, 66, 2], ["Jamal Hassan", 5, 60, 49, 0], ["Julia Becker", 0, 0, 0, null], ["Kenji Sato", 7, 70, 63, 1],
    ["Laura Méndez", 4, 57, 0, 0], ["Liam Okafor", 6, 72, 61, 0], ["Lucía Aguirre", 7, 88, 79, 0], ["Mateo Rossi", 1, 30, 0, 4],
    ["Mia Fischer", 5, 63, 52, 1], ["Nina Kowalski", 7, 76, 68, 2], ["Omar Haddad", 3, 46, 0, 1], ["Paula Gómez", 6, 66, 55, 0],
    ["Rafael Lima", 7, 71, 60, 1], ["Sara Cohen", 0, 0, 0, null], ["Tomás Ruiz", 4, 49, 0, 2], ["Zoe Laurent", 7, 79, 71, 0],
  ];
  const estadoDe = (etapa) => (etapa === 0 ? 0 : etapa <= 4 ? 1 : etapa <= 6 ? 2 : 3);
  const nivelDe = (p) => (p === 0 ? 0 : p < 45 ? 1 : p < 60 ? 2 : p < 75 ? 3 : 4);
  const iniciales = (n) => n.split(" ").map((x) => x[0]).join("");
  const nombreEstado = (e) => panelClase.querySelector(`[data-filtro="${e}"]`).textContent;
  const nombreEtapa = (n) => { const el = document.querySelector(`[data-i18n="e${n}"]`); return el ? el.textContent : ""; };
  const q = (s) => panelClase.querySelector(s);

  // fichas en el tablero
  const botones = CLASE.map(([nombre, etapa, part], i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = `alumno nivel-${nivelDe(part)}`;
    b.textContent = iniciales(nombre);
    b.dataset.estado = String(estadoDe(etapa));
    b.setAttribute("aria-label", `${nombre}: ${nombreEstado(estadoDe(etapa))}${etapa ? `, E${etapa}` : ""}`);
    b.addEventListener("click", () => elegir(i));
    b.addEventListener("focus", () => elegir(i));
    b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") elegir(i); });
    q(`.clase__pila[data-etapa="${etapa}"]`).append(b);
    return b;
  });

  // ficha del alumno elegido
  let elegido = -1;
  function elegir(i) {
    if (i === elegido) return;
    elegido = i;
    const [nombre, etapa, part, ideas, dias] = CLASE[i];
    botones.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i)));
    q(".ficha__avatar").textContent = iniciales(nombre);
    q(".ficha__nombre").textContent = nombre;
    q(".ficha__estado").textContent = nombreEstado(estadoDe(etapa));
    q(".ficha__etapa").textContent = etapa ? `E${etapa} · ${nombreEtapa(etapa)}` : "—";
    panelClase.querySelectorAll(".an__etapas i").forEach((el, k) => el.classList.toggle("on", k < etapa));
    q(".ficha__part").textContent = etapa ? String(part) : "—";
    q(".ficha__barra-part").style.transform = `scaleX(${part / 100})`;
    const conBorrador = etapa >= 5;
    q(".ficha__ideas").textContent = conBorrador ? `${ideas}%` : "—";
    q(".ficha__barra-ideas").style.transform = `scaleX(${conBorrador ? ideas / 100 : 0})`;
    q(".ficha__barra-ideas").parentElement.classList.toggle("an__barra--sola", !conBorrador);
    q(".ficha__act").textContent = dias === null ? L.texto("_cl_nunca") : dias === 0 ? L.texto("_cl_hoy") : dias === 1 ? L.texto("_cl_ayer") : L.texto("_cl_dias", { n: dias });
  }

  // filtros por estado: atenuan al resto, nunca reordenan
  const filtros = [...panelClase.querySelectorAll("[data-filtro]")];
  filtros.forEach((f) => f.addEventListener("click", () => {
    filtros.forEach((x) => x.setAttribute("aria-pressed", String(x === f)));
    const quiere = f.dataset.filtro;
    botones.forEach((b) => b.classList.toggle("tenue", quiere !== "todos" && b.dataset.estado !== quiere));
    if (quiere !== "todos" && botones[elegido].dataset.estado !== quiere) {
      const primero = botones.findIndex((b) => b.dataset.estado === quiere);
      if (primero >= 0) elegir(primero);
    }
  }));

  // indicadores
  const empezaron = CLASE.filter((a) => a[1] > 0);
  const KPI = {
    empezaron: empezaron.length,
    borrador: CLASE.filter((a) => a[1] >= 5).length,
    terminaron: CLASE.filter((a) => a[1] === 7).length,
    participacion: Math.round(empezaron.reduce((n, a) => n + a[2], 0) / empezaron.length),
  };
  const kpis = [...panelClase.querySelectorAll("[data-kpi]")];
  kpis.forEach((el) => { el.textContent = String(KPI[el.dataset.kpi]); });
  function contarKpis() {
    if (reducido.matches) return;
    const t0 = performance.now();
    const paso = (t) => {
      const k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - k, 3);
      kpis.forEach((el) => { el.textContent = String(Math.round(KPI[el.dataset.kpi] * e)); });
      if (k < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }

  // ---------------------------------------------------------------- cambiar de vista (alumno | docente)
  let vistaDocenteVista = false;
  const botonesVista = [...raiz.querySelectorAll("[data-vista]")];
  function verVista(v) {
    if (raiz.dataset.vistaPanel === v) return;
    raiz.dataset.vistaPanel = v;
    botonesVista.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.vista === v)));
    for (const [k, p] of Object.entries(paneles)) p.hidden = k !== v;
    const nuevo = paneles[v];
    if (!reducido.matches) {
      nuevo.animate([{ opacity: 0, filter: "blur(4px)", translate: "0 10px" }, { opacity: 1, filter: "blur(0)", translate: "0 0" }],
        { duration: 340, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
    }
    if (v === "docente" && !vistaDocenteVista) {
      vistaDocenteVista = true;
      contarKpis();
      if (!reducido.matches) {
        botones.forEach((b, i) => b.animate([{ opacity: 0, transform: "scale(0.6)" }, { opacity: 1, transform: "none" }],
          { duration: 420, delay: 120 + i * 22, easing: "cubic-bezier(0.23, 1, 0.32, 1)", fill: "backwards" }));
      }
    }
  }
  botonesVista.forEach((b) => b.addEventListener("click", () => verVista(b.dataset.vista)));
  elegir(CLASE.findIndex((a) => a[0] === "Liam Okafor"));
})();
