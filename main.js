// MIND FIRST — landing. Sin dependencias. Sin JavaScript la pagina se lee entera: los dos caminos (estudiantes y
// docentes) quedan visibles uno debajo del otro; este script los convierte en pestañas.
(() => {
  const L = window.MFLanding || { idioma: "en", texto: (_, v) => `${(v && v.n) || ""}% of the words are yours` };
  const raiz = document.documentElement;
  const reducido = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ---------------------------------------------------------------- entradas al hacer scroll (una vez)
  function prepararEntradas(contenedor) {
    const els = [...contenedor.querySelectorAll("[data-reveal]:not(.is-in)")];
    els.forEach((el, i) => el.style.setProperty("--retardo", `${Math.min(i % 4, 3) * 70}ms`));
    if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    els.forEach((el) => io.observe(el));
  }
  prepararEntradas(document);
  window.addEventListener("load", () => setTimeout(() => {
    document.querySelectorAll("[data-reveal]:not(.is-in)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) el.classList.add("is-in");
    });
  }, 1800));

  // ---------------------------------------------------------------- estudiantes | docentes
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  const paneles = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));
  const selector = document.querySelector(".selector");

  function elegir(indice, { foco = false } = {}) {
    tabs.forEach((t, i) => {
      const activo = i === indice;
      t.setAttribute("aria-selected", String(activo));
      t.tabIndex = activo ? 0 : -1;
      const panel = paneles[i];
      if (activo && panel.hidden) {
        panel.hidden = false;
        panel.classList.remove("panel--entra");
        void panel.offsetWidth;                    // reinicia la transicion de entrada
        panel.classList.add("panel--entra");
        prepararEntradas(panel);
      } else if (!activo) {
        panel.hidden = true;
      }
    });
    if (selector) selector.dataset.activo = String(indice);
    document.documentElement.dataset.publico = tabs[indice].id === "tab-docentes" ? "docentes" : "alumnos";
    if (foco) tabs[indice].focus();
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => elegir(i));
    tab.addEventListener("keydown", (e) => {
      const paso = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (e.key === "Home") { e.preventDefault(); elegir(0, { foco: true }); return; }
      if (e.key === "End") { e.preventDefault(); elegir(tabs.length - 1, { foco: true }); return; }
      if (!paso) return;
      e.preventDefault();
      elegir((i + paso + tabs.length) % tabs.length, { foco: true });
    });
  });

  // Enlaces "Para estudiantes / Para docentes" del menu y el pie: abren su camino y bajan hasta el selector
  document.querySelectorAll("[data-abre]").forEach((a) => {
    a.addEventListener("click", () => elegir(a.dataset.abre === "docentes" ? 1 : 0));
  });
  elegir(location.hash === "#docentes" ? 1 : 0);

  // ---------------------------------------------------------------- el borrador cita tus palabras
  const entrada = document.getElementById("mi-respuesta");
  const eco = document.getElementById("eco");
  const borrador = document.querySelector(".borrador");
  const cuenta = document.getElementById("cuenta-palabras");
  const verAutoria = document.getElementById("ver-autoria");
  const palabras = (s) => (s.trim().match(/[\p{L}\p{N}]+/gu) || []).length;

  function recontar() {
    if (!borrador || !cuenta) return;
    const tuyas = [...borrador.querySelectorAll(".tuyo")].reduce((n, el) => n + palabras(el.textContent), 0);
    const ia = [...borrador.querySelectorAll(".ia")].reduce((n, el) => n + palabras(el.textContent), 0);
    const total = tuyas + ia;
    cuenta.textContent = L.texto("_cuenta", { n: total ? Math.round((tuyas / total) * 100) : 0 });
  }
  if (entrada && eco) {
    const original = eco.textContent;
    entrada.addEventListener("input", () => { eco.textContent = entrada.value.replace(/\s+/g, " ").trim() || original; recontar(); });
  }
  if (verAutoria && borrador) verAutoria.addEventListener("change", () => borrador.classList.toggle("sin-marcas", !verAutoria.checked));
  recontar();

  raiz.classList.add("listo");
})();
