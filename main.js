// MIND FIRST — landing. Sin dependencias. Si este archivo no carga, la pagina se lee entera igual.
(() => {
  // ---------------------------------------------------------------- entradas al hacer scroll (una vez)
  const objetivos = [...document.querySelectorAll("[data-reveal]")];
  // escalonado: dentro de cada seccion, cada parte entra 80 ms despues de la anterior
  document.querySelectorAll("section, header").forEach((sec) => {
    sec.querySelectorAll(":scope [data-reveal]").forEach((el, i) => {
      if (!el.style.getPropertyValue("--retardo")) el.style.setProperty("--retardo", `${Math.min(i, 5) * 80}ms`);
    });
  });
  if (!("IntersectionObserver" in window)) {
    objetivos.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    objetivos.forEach((el) => io.observe(el));
    // red de seguridad: nada queda oculto si el observador no dispara
    window.addEventListener("load", () => setTimeout(() => {
      objetivos.forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add("is-in"); });
    }, 2000));
  }

  // ---------------------------------------------------------------- el borrador cita tus palabras
  const entrada = document.getElementById("mi-respuesta");
  const eco = document.getElementById("eco");
  const borrador = document.querySelector(".borrador");
  const pct = document.getElementById("pct-palabras");
  const verAutoria = document.getElementById("ver-autoria");
  const palabras = (t) => (t.trim().match(/[\p{L}\p{N}]+/gu) || []).length;

  function recontar() {
    if (!borrador || !pct) return;
    const tuyas = [...borrador.querySelectorAll(".tuyo")].reduce((n, el) => n + palabras(el.textContent), 0);
    const ia = [...borrador.querySelectorAll(".ia")].reduce((n, el) => n + palabras(el.textContent), 0);
    const total = tuyas + ia;
    pct.textContent = total ? `${Math.round((tuyas / total) * 100)}%` : "—";
  }

  if (entrada && eco) {
    const original = eco.textContent;
    entrada.addEventListener("input", () => {
      const texto = entrada.value.replace(/\s+/g, " ").trim();
      eco.textContent = texto || original;
      recontar();
    });
  }
  if (verAutoria && borrador) {
    verAutoria.addEventListener("change", () => borrador.classList.toggle("sin-marcas", !verAutoria.checked));
  }
  recontar();

  // ---------------------------------------------------------------- ajustes del docente (misma frase que la app)
  // Replica `vista_previa.frase()` del backend (spec 013): los rangos y los valores por defecto son los del sistema.
  const frase = document.getElementById("frase-ajustes");
  const valores = { aportes: 2, preguntas: 4, techo: 8, adjuntos: true, guia: "perfil_del_alumno" };
  const NIVEL = { principiante: "principiante", intermedio: "intermedio", avanzado: "avanzado" };

  function describir(v) {
    const propias = v.aportes === 1 ? "1 respuesta con ideas propias" : `${v.aportes} respuestas con ideas propias`;
    let t = `Cada alumno responde al menos ${v.preguntas} preguntas y da al menos ${propias} antes del borrador. `
      + `Si en ${v.techo} turnos no lo logra, avanza igual y el plan queda marcado como débil.`;
    t += v.adjuntos ? " Los alumnos pueden adjuntar archivos." : " Los alumnos no pueden adjuntar archivos.";
    t += v.guia === "perfil_del_alumno"
      ? " La guía de las preguntas sigue el nivel que cada alumno eligió en su perfil."
      : ` Todas las preguntas se hacen con la guía del nivel ${NIVEL[v.guia]}, sin importar el perfil de cada alumno.`;
    return t;
  }

  function actualizar() {
    if (!frase) return;
    frase.textContent = describir(valores);
    frase.classList.remove("cambio");
    void frase.offsetWidth;            // reinicia el destello
    frase.classList.add("cambio");
  }

  document.querySelectorAll("[data-ajuste]").forEach((control) => {
    const clave = control.dataset.ajuste;
    control.addEventListener(control.type === "range" ? "input" : "change", () => {
      if (control.type === "range") {
        valores[clave] = Number(control.value);
        const etiqueta = document.querySelector(`[data-valor="${clave}"]`);
        if (etiqueta) etiqueta.textContent = control.value;
      } else if (control.type === "checkbox") {
        valores[clave] = control.checked;
      } else if (control.checked) {
        valores[clave] = control.value;
      }
      actualizar();
    });
  });
})();
