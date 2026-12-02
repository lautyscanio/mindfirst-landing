// MIND FIRST — landing. Sin dependencias. Sin JavaScript la pagina se lee entera; esto agrega las interacciones.
// Movimiento: solo transform/opacity/filter; todo se apaga con prefers-reduced-motion.
(() => {
  const L = window.MFLanding || { idioma: "en", texto: (_, v) => `${(v && v.n) || ""}% of the words are yours` };
  const raiz = document.documentElement;
  const reducido = window.matchMedia("(prefers-reduced-motion: reduce)");
  const conMouse = window.matchMedia("(hover: hover) and (pointer: fine)");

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

  // ---------------------------------------------------------------- el fondo se corre a violeta en Docentes y Escuelas
  const tonos = [...document.querySelectorAll("[data-tono]")];
  if (tonos.length && "IntersectionObserver" in window) {
    const activas = new Set();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? activas.add(e.target) : activas.delete(e.target)));
      raiz.dataset.publico = activas.size ? "docentes" : "alumnos";
    }, { rootMargin: "-45% 0px -45% 0px" });
    tonos.forEach((s) => io.observe(s));
  }

  // ---------------------------------------------------------------- cifras que cuentan al aparecer
  function contar(el, hasta, sufijo, dur = 1300) {
    const t0 = performance.now();
    const paso = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
      el.textContent = `${Math.round(hasta * e)}${sufijo}`;
      if (k < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }
  const cifras = [...document.querySelectorAll("[data-contar]")];
  if (cifras.length && "IntersectionObserver" in window && !reducido.matches) {
    cifras.forEach((el) => { el.textContent = `0${el.dataset.sufijo || ""}`; });
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (!e.isIntersecting) return;
        contar(e.target, Number(e.target.dataset.contar), e.target.dataset.sufijo || "");
        io.unobserve(e.target);
      });
    }, { threshold: 0.6 });
    cifras.forEach((el) => io.observe(el));
  }

  // ---------------------------------------------------------------- mismo pedido, dos respuestas
  const dif = document.querySelector(".dif");
  if (dif) {
    const botones = [...dif.querySelectorAll(".dif__selector button")];
    const respuestas = { chat: dif.querySelector(".dif__r--chat"), mf: dif.querySelector(".dif__r--mf") };
    respuestas.mf.hidden = false;
    const poner = (quien) => {
      dif.dataset.quien = quien;
      botones.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.quien === quien)));
      for (const [k, r] of Object.entries(respuestas)) {
        const activa = k === quien;
        r.classList.toggle("fuera", !activa);
        r.inert = !activa;
        r.setAttribute("aria-hidden", String(!activa));
      }
    };
    botones.forEach((b) => b.addEventListener("click", () => poner(b.dataset.quien)));
    poner("chat");
  }

  // ---------------------------------------------------------------- reglas: el interruptor no se deja apagar
  document.querySelectorAll(".regla").forEach((regla) => {
    const boton = regla.querySelector(".candado");
    const msj = regla.querySelector(".regla__msj");
    let reloj;
    boton.addEventListener("click", () => {
      if (!reducido.matches) {
        boton.animate(
          [{ transform: "none" }, { transform: "translateX(-5px)" }, { transform: "translateX(4px)" }, { transform: "translateX(-2px)" }, { transform: "none" }],
          { duration: 360, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
      }
      msj.hidden = false;
      clearTimeout(reloj);
      reloj = setTimeout(() => { msj.hidden = true; }, 2600);
    });
  });

  // ---------------------------------------------------------------- luz que sigue al puntero en las tarjetas
  document.querySelectorAll(".tarjeta, .cita, .regla, .cifra, .arranque li").forEach((el) => {
    el.dataset.foco = "";
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });

  // ---------------------------------------------------------------- portada: la pila 3D sigue al puntero (con resorte)
  const pila = document.querySelector(".escenario__pila");
  const portada = document.querySelector(".portada");
  if (pila && portada) {
    let objetivo = { x: 0, y: 0 }, actual = { x: 0, y: 0 }, vel = { x: 0, y: 0 }, bucle = null;
    const resorte = () => {
      for (const eje of ["x", "y"]) {
        vel[eje] = (vel[eje] + (objetivo[eje] - actual[eje]) * 0.06) * 0.8;
        actual[eje] += vel[eje];
      }
      pila.style.transform = `rotateX(${(8 + actual.y).toFixed(2)}deg) rotateY(${actual.x.toFixed(2)}deg)`;
      const quieto = Math.abs(objetivo.x - actual.x) + Math.abs(objetivo.y - actual.y) + Math.abs(vel.x) + Math.abs(vel.y) < 0.01;
      bucle = quieto ? null : requestAnimationFrame(resorte);
    };
    const mover = () => { if (!bucle) bucle = requestAnimationFrame(resorte); };
    const ancho = window.matchMedia("(min-width: 861px)");
    portada.addEventListener("pointermove", (e) => {
      if (!conMouse.matches || reducido.matches || !ancho.matches || e.pointerType !== "mouse") return;
      const r = pila.getBoundingClientRect();
      objetivo = {
        x: Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2))) * 9,
        y: -Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / innerHeight)) * 7,
      };
      mover();
    });
    portada.addEventListener("pointerleave", () => { objetivo = { x: 0, y: 0 }; mover(); });
    ancho.addEventListener("change", () => { if (!ancho.matches) pila.style.transform = ""; });
  }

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
