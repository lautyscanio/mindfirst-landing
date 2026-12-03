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
    const caja = dif.querySelector(".dif__respuestas");
    const poner = (quien) => {
      const antes = caja.offsetHeight;
      dif.dataset.quien = quien;
      botones.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.quien === quien)));
      for (const [k, r] of Object.entries(respuestas)) {
        const activa = k === quien;
        r.classList.toggle("fuera", !activa);
        r.inert = !activa;
        r.setAttribute("aria-hidden", String(!activa));
      }
      // la caja toma el alto de la respuesta visible (la otra queda fuera del flujo) y se acomoda suave
      const despues = caja.offsetHeight;
      if (antes && antes !== despues && !reducido.matches) {
        caja.animate([{ height: `${antes}px`, overflow: "hidden" }, { height: `${despues}px`, overflow: "hidden" }],
          { duration: 320, easing: "cubic-bezier(0.77, 0, 0.175, 1)" });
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

  // ---------------------------------------------------------------- se adapta: la misma pregunta en tres niveles
  const adapta = document.querySelector(".adapta__caja");
  if (adapta) {
    const niveles = [...adapta.querySelectorAll("[data-nivel]")];
    const preguntas = [...adapta.querySelectorAll("[data-q]")];
    niveles.forEach((b) => b.addEventListener("click", () => {
      niveles.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      preguntas.forEach((q) => {
        const ver = q.dataset.q === b.dataset.nivel;
        if (ver && q.hidden && !reducido.matches) {
          q.animate([{ opacity: 0, filter: "blur(3px)", transform: "translateY(4px)" }, { opacity: 1, filter: "blur(0)", transform: "none" }],
            { duration: 260, easing: "cubic-bezier(0.23, 1, 0.32, 1)" });
        }
        q.hidden = !ver;
      });
    }));
  }

  // ---------------------------------------------------------------- contacto: ventana con Gmail, Outlook, app de correo o copiar
  // (un mailto: solo no hace nada si la computadora no tiene una app de correo configurada)
  const ventana = document.getElementById("contacto-ventana");
  if (ventana && typeof ventana.showModal === "function") {
    const MAIL = "contact@mindfirst.ar";
    const asunto = encodeURIComponent(L.texto("_asunto"));
    const cuerpo = encodeURIComponent(L.texto("_cuerpo"));
    ventana.querySelector('[data-correo="gmail"]').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL}&su=${asunto}&body=${cuerpo}`;
    ventana.querySelector('[data-correo="outlook"]').href = `https://outlook.office.com/mail/deeplink/compose?to=${MAIL}&subject=${asunto}&body=${cuerpo}`;
    ventana.querySelector('[data-correo="app"]').href = `mailto:${MAIL}?subject=${asunto}&body=${cuerpo}`;
    document.querySelectorAll('a[href^="mailto:"]').forEach((a) => {
      if (ventana.contains(a)) return;
      a.addEventListener("click", (e) => { e.preventDefault(); ventana.showModal(); });
    });
    ventana.addEventListener("click", (e) => {
      const r = ventana.getBoundingClientRect();
      const afuera = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (afuera && e.target === ventana) ventana.close();
    });
    ventana.querySelectorAll(".contacto__op").forEach((op) => op.addEventListener("click", () => setTimeout(() => ventana.close(), 200)));
    const copiar = ventana.querySelector(".contacto__copiar");
    const rotulo = copiar.querySelector("span");
    let reloj;
    copiar.addEventListener("click", async () => {
      const original = rotulo.dataset.original || (rotulo.dataset.original = rotulo.textContent);
      try { await navigator.clipboard.writeText(MAIL); } catch {
        const sel = getSelection(); const rango = document.createRange();
        rango.selectNodeContents(ventana.querySelector(".contacto__mail > span")); sel.removeAllRanges(); sel.addRange(rango);
        return;
      }
      copiar.classList.add("listo");
      rotulo.textContent = L.texto("_copiado");
      clearTimeout(reloj);
      reloj = setTimeout(() => { rotulo.textContent = original; copiar.classList.remove("listo"); }, 1800);
    });
  }

  // ---------------------------------------------------------------- probar la demo: copiar código, contraseña y usuarios
  document.querySelectorAll("[data-copiar]").forEach((boton) => {
    const rotulo = boton.querySelector("span") || boton;
    let reloj;
    boton.addEventListener("click", async () => {
      const original = rotulo.dataset.original || (rotulo.dataset.original = rotulo.textContent);
      try { await navigator.clipboard.writeText(boton.dataset.copiar); } catch {
        const codigo = boton.parentElement.querySelector("code");
        if (codigo) { const sel = getSelection(); const rango = document.createRange(); rango.selectNodeContents(codigo); sel.removeAllRanges(); sel.addRange(rango); }
        return;
      }
      boton.classList.add("listo");
      rotulo.textContent = L.texto("_copiado");
      clearTimeout(reloj);
      reloj = setTimeout(() => { rotulo.textContent = original; boton.classList.remove("listo"); }, 1600);
    });
  });

  raiz.classList.add("listo");
})();
