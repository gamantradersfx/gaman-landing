/* ============================================================
   GAMAN — Preventa
   CONFIGURACION: edita solo este bloque
   ============================================================ */
const GAMAN = {
  // Fecha y hora en que cierra la preventa (año, mes-1, día, hora, min)
  cierrePreventa: new Date(2027, 0, 31, 23, 59),

  edicion:        "I",
  fechaInicio:    "1 de febrero",
  // Las tres formas de pago. El total es el mismo en las tres.
  pagos: [
    { op: "Pago único", cifra: "800 €",   nota: "Un solo cargo al confirmar la plaza." },
    { op: "2 plazos",   cifra: "2 × 400 €", nota: "400 € al confirmar y 400 € al mes siguiente." },
    { op: "4 plazos",   cifra: "4 × 200 €", nota: "200 € al confirmar y 200 € cada mes, tres meses más." }
  ],
  // ¿Se ensena el precio? Ponlo en true cuando lo tengais decidido y vuelve
  // todo: la cifra grande, el selector de plazos y la linea bajo el titular.
  // En false se esconde, sin borrar nada.
  mostrarPrecio:  false,

  // Linea pequena bajo el titular. Con mostrarPrecio en false se usa la de abajo.
  desde:          "Desde 200 € al mes en 4 cuotas",
  desdeSinPrecio: "Con opción de pagar a plazos",
  // Texto, no numero: cambialo a "Quedan 8 plazas" si algun dia lo quereis decir.
  plazas:         "Plazas limitadas",

  // EL VIDEO DE LA PORTADA (VSL)
  // Pega aqui el identificador del video de YouTube: es lo que va despues
  // de "v=" en la direccion. Ejemplo, si la direccion es
  //   https://www.youtube.com/watch?v=aB3dEf7GhIj
  // aqui pones:  "aB3dEf7GhIj"
  // Dejalo vacio ("") y el video no aparece.
  video:          "gzN_ECR3gik",

  // DONDE LLEGAN LAS RESERVAS
  //   "netlify" (por defecto) — las recoge Netlify. No hay que tocar nada:
  //                              publicas la web y aparecen en Formularios.
  //   "demo"                  — valida y da las gracias, pero no envia nada.
  //   "https://..."           — cualquier otro servicio (Formspree, Make, tu backend).
  // En local siempre se comporta como "demo": no hay Netlify que escuche.
  envio: "netlify"
};
/* ============================================================ */

const q  = (s, c) => (c || document).querySelector(s);
const qa = (s, c) => Array.from((c || document).querySelectorAll(s));
const reduced = window.matchMedia("(prefers-reduced-motion:reduce)").matches;

/* ---- textos configurables ---- */
const put = (sel, val) => qa(sel).forEach(el => { el.textContent = val; });
put("[data-edicion]",         GAMAN.edicion);
put("[data-inicio]",          GAMAN.fechaInicio);
put("[data-desde]",          GAMAN.mostrarPrecio ? GAMAN.desde : GAMAN.desdeSinPrecio);
put("[data-plazas]",          GAMAN.plazas);
q("#year").textContent = new Date().getFullYear();

/* ---- nav ---- */
const nav = q("#nav");
requestAnimationFrame(() => nav.classList.add("is-ready"));
const onScroll = () => nav.classList.toggle("is-stuck", window.scrollY > 24);
const navProg = q("#navProg");
const pintarProgreso = () => {
  if (!navProg) return;
  const alto = document.documentElement.scrollHeight - window.innerHeight;
  const k = alto > 0 ? Math.min(1, window.scrollY / alto) : 0;
  navProg.style.transform = "scaleX(" + k.toFixed(4) + ")";
};
window.addEventListener("scroll", () => { onScroll(); pintarProgreso(); }, { passive: true });
window.addEventListener("resize", pintarProgreso);
onScroll();
pintarProgreso();

/* ---- aparicion al entrar en pantalla ---- */
const show = (el) => {
  el.style.setProperty("--d", el.dataset.d || 0);
  el.classList.add("in");
};
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    show(e.target);
    io.unobserve(e.target);
  });
}, { threshold: 0, rootMargin: "0px 0px -40px 0px" });
qa(".reveal").forEach(el => io.observe(el));

/* red de seguridad: si se baja muy rapido nada puede quedarse a medias.
   Se rellena mas abajo con los graficos y los contadores. */
const sweepers = [
  () => qa(".reveal:not(.in)").forEach(el => {
    if (el.getBoundingClientRect().top < window.innerHeight - 40) { show(el); io.unobserve(el); }
  })
];
const sweep = () => sweepers.forEach(fn => fn());
window.addEventListener("scroll", sweep, { passive: true });
window.addEventListener("resize", sweep);
window.addEventListener("load", sweep);

/* ---- graficos: velas que crecen y lineas que se dibujan ---- */
qa(".chart-anim").forEach(box => {
  // retardo escalonado por vela
  qa(".cndl > g", box).forEach((g, i) => g.style.setProperty("--i", i));
  // longitud real de cada trazo, para dibujarlo
  qa("path.draw", box).forEach(p => {
    try { p.style.setProperty("--len", p.getTotalLength()); } catch (_) {}
  });
});
const playChart = (el) => { el.classList.add("in-view"); ioChart.unobserve(el); };
const ioChart = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) playChart(e.target); });
}, { threshold: 0, rootMargin: "0px 0px -40px 0px" });
qa(".chart-anim").forEach(el => ioChart.observe(el));
sweepers.push(() => qa(".chart-anim:not(.in-view)").forEach(el => {
  if (el.getBoundingClientRect().top < window.innerHeight - 40) playChart(el);
}));

/* ---- numeros que suben ---- */
const countUp = (el) => {
  ioCount.unobserve(el);
  el.dataset.done = "1";
  const to = parseInt(el.dataset.countup, 10) || 0;
  if (reduced) { el.textContent = to; return; }
  const dur = 1100, t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / dur);
    el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3)));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
const ioCount = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting && !e.target.dataset.done) countUp(e.target); });
}, { threshold: 0, rootMargin: "0px 0px -60px 0px" });
qa("[data-countup]").forEach(el => ioCount.observe(el));
sweepers.push(() => qa("[data-countup]:not([data-done])").forEach(el => {
  if (el.getBoundingClientRect().top < window.innerHeight - 60) countUp(el);
}));

/* ---- brillo del cristal siguiendo al puntero ---- */
if (window.matchMedia("(hover:hover)").matches) {
  qa(".glass").forEach(el => {
    el.addEventListener("pointermove", (ev) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", (ev.clientX - r.left) + "px");
      el.style.setProperty("--my", (ev.clientY - r.top) + "px");
    });
  });
}

/* ---- parallax suave ---- */
if (!reduced) {
  const heroMedia = q(".hero__media");   // sube con el scroll
  const moon = q(".product__moon");      // centrado: conserva el translateX
  let ticking = false;

  const paint = () => {
    const y = window.scrollY;
    if (heroMedia && y < window.innerHeight * 1.2) {
      heroMedia.style.transform = `translate3d(0, ${y * 0.14}px, 0)`;
    }
    if (moon) {
      const top = moon.parentElement.getBoundingClientRect().top;
      moon.style.transform = `translate3d(-50%, ${-top * 0.05}px, 0)`;
    }
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(paint);
  }, { passive: true });
  paint();
}

/* ---- cuenta atras ---- */
const countBox = q("#count");
const pad = n => String(n).padStart(2, "0");
let timer = null;

function tick() {
  const ms = GAMAN.cierrePreventa - Date.now();
  if (ms <= 0) {
    q(".count__label", countBox).textContent = "Preventa cerrada";
    qa("[data-c]", countBox).forEach(el => { el.textContent = "00"; });
    if (timer) clearInterval(timer);
    return;
  }
  const s = Math.floor(ms / 1000);
  const set = (k, v) => { q('[data-c="' + k + '"]', countBox).textContent = pad(v); };
  set("d", Math.floor(s / 86400));
  set("h", Math.floor(s / 3600) % 24);
  set("m", Math.floor(s / 60) % 60);
  set("s", s % 60);
}
tick();
timer = setInterval(tick, 1000);

/* ---- formulario de reserva ---- */
const form = q("#form");
form.addEventListener("submit", async (ev) => {
  ev.preventDefault();
  if (!form.reportValidity()) return;

  const btn = form.querySelector("button[type=submit]");
  const original = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Enviando...";

  /* En local no hay nada que reciba el envio, asi que no lo intento:
     daria un error que no significa nada. */
  const enLocal = ["localhost", "127.0.0.1", ""].includes(location.hostname);
  const modo = enLocal ? "demo" : (GAMAN.envio || "demo");

  try {
    if (modo === "netlify") {
      /* Netlify escucha en la propia direccion de la pagina y espera los
         campos como los manda un formulario de toda la vida. */
      const res = await fetch(location.pathname, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      });
      if (!res.ok) throw new Error(String(res.status));
    } else if (modo !== "demo") {
      const res = await fetch(modo, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form)
      });
      if (!res.ok) throw new Error(String(res.status));
    }
    qa(".booking__fields, .consent, .booking__legal", form).forEach(el => { el.hidden = true; });
    btn.hidden = true;
    q("#formOk").hidden = false;
  } catch (err) {
    btn.disabled = false;
    btn.textContent = original;
    const ok = q("#formOk");
    ok.hidden = false;
    ok.textContent = "No hemos podido enviar la reserva. Intentalo de nuevo en un momento.";
  }
});

/* ---- widget: panel de operativa en vivo -------------------------------
   Es una ilustracion animada, no datos de mercado. El panel lo dice.
   Camina una serie suave y la redibuja cada pocos segundos.          */
(() => {
  const caja = q("#live");
  if (!caja) return;

  const linea = q('[data-live="line"]', caja);
  const area  = q('[data-live="area"]', caja);
  const punto = q('[data-live="dot"]', caja);
  const halo  = q('[data-live="halo"]', caja);
  const elPx  = q('[data-live="px"]', caja);
  const elChg = q('[data-live="chg"]', caja);

  const W = 340, H = 132, N = 34, MARGEN = 16;
  let valores = [];
  let v = 0;

  /* arranque: el mismo paseo acotado, para que la ventana ya nazca en rango */
  for (let i = 0; i < N * 3; i++) {
    v += (Math.random() - 0.5) * 2.1 - v * 0.055 + Math.sin(i / 5.5) * 0.3;
    if (i >= N * 2) valores.push(v);
  }

  const pintar = () => {
    const min = Math.min(...valores), max = Math.max(...valores);
    const rango = (max - min) || 1;
    const px = (i) => (i / (N - 1)) * W;
    const py = (val) => H - MARGEN - ((val - min) / rango) * (H - MARGEN * 2);

    const pts = valores.map((val, i) => px(i).toFixed(1) + " " + py(val).toFixed(1));
    linea.setAttribute("d", "M" + pts.join(" L"));
    area.setAttribute("d", "M0 " + H + " L" + pts.join(" L") + " L" + W + " " + H + " Z");

    const ux = px(N - 1), uy = py(valores[N - 1]);
    punto.setAttribute("cx", ux); punto.setAttribute("cy", uy);
    halo.setAttribute("cx", ux);  halo.setAttribute("cy", uy);

    /* variacion dentro de la ventana visible, no un precio de mercado */
    const delta = valores[N - 1] - valores[0];
    elPx.textContent = (100 + delta).toFixed(2);
    elChg.textContent = (delta >= 0 ? "+" : "") + delta.toFixed(2) + "%";
    elChg.classList.toggle("up", delta >= 0);
  };

  const avanzar = () => {
    /* con retorno a la media: se mueve siempre pero no se dispara */
    v += (Math.random() - 0.5) * 2.1 - v * 0.055;
    valores.push(v);
    valores.shift();
    pintar();
  };

  pintar();
  if (reduced) return;

  /* solo se mueve mientras se ve y la pestana esta delante */
  let reloj = null, aLaVista = false;
  const revisar = () => {
    const debe = aLaVista && !document.hidden;
    if (debe && !reloj) reloj = setInterval(avanzar, 1400);
    if (!debe && reloj) { clearInterval(reloj); reloj = null; }
  };

  new IntersectionObserver((entradas) => {
    entradas.forEach(e => { aLaVista = e.isIntersecting; });
    revisar();
  }, { threshold: 0 }).observe(caja);

  document.addEventListener("visibilitychange", revisar);
})();

/* ---- pantalla de carga: subida a 10.000 y stop loss --------------------
   Cifras de ejemplo, no una operacion real. La propia pantalla lo dice.  */
(() => {
  const caja = q("#intro");
  if (!caja) return;

  const yaVista = (() => {
    try { return sessionStorage.getItem("gaman-intro") === "1"; } catch (_) { return false; }
  })();

  const salir = () => {
    caja.classList.add("is-out");
    document.documentElement.classList.remove("intro-on");
    document.body.classList.remove("intro-on");
    try { sessionStorage.setItem("gaman-intro", "1"); } catch (_) {}
    setTimeout(() => { caja.hidden = true; }, 900);
  };

  if (yaVista || reduced) { caja.hidden = true; return; }

  document.documentElement.classList.add("intro-on");
  document.body.classList.add("intro-on");

  const el = (k) => q('[data-intro="' + k + '"]', caja);
  const subida = el("subida"), caida = el("caida"), punto = el("punto");
  const cifra = el("cifra"), estado = el("estado"), final = el("final");

  el("saltar").addEventListener("click", salir);
  el("entrar").addEventListener("click", salir);

  /* ---- geometria ---- */
  const W = 620, H = 300, TECHO = 34, SUELO = 266;   // +10.000 arriba, stop abajo
  const PICO = 10000, STOP = -10000;
  const yDe = (v) => TECHO + (PICO - v) / (PICO - STOP) * (SUELO - TECHO);
  const vDe = (y) => PICO - (y - TECHO) / (SUELO - TECHO) * (PICO - STOP);

  /* la subida: irregular, con dos sustos por el camino */
  const tramoSube = [0, 900, 400, 2100, 1500, 3300, 2700, 4800, 4100, 6200, 5400, 7600, 8800, 10000];
  const xSube = (i) => (i / (tramoSube.length - 1)) * (W * 0.62);
  const dSube = tramoSube.map((v, i) => (i ? "L" : "M") + xSube(i).toFixed(1) + " " + yDe(v).toFixed(1)).join(" ");

  /* la caida: rapida y sin rebote que valga */
  const tramoCae = [10000, 9200, 7000, 7400, 3800, 1200, 1600, -2400, -6000, -8600, -10000];
  const xCae = (i) => W * 0.62 + (i / (tramoCae.length - 1)) * (W * 0.38);
  const dCae = tramoCae.map((v, i) => (i ? "L" : "M") + xCae(i).toFixed(1) + " " + yDe(v).toFixed(1)).join(" ");

  subida.setAttribute("d", dSube);
  caida.setAttribute("d", dCae);

  const lSube = subida.getTotalLength(), lCae = caida.getTotalLength();
  subida.style.strokeDasharray = lSube;
  subida.style.strokeDashoffset = lSube;
  caida.style.strokeDasharray = lCae;
  caida.style.strokeDashoffset = lCae;

  const euros = (v) => (v > 0 ? "+" : v < 0 ? "−" : "") +
    Math.abs(Math.round(v)).toLocaleString("es-ES") + " €";

  const pintar = (path, largo, k) => {
    path.style.strokeDashoffset = largo * (1 - k);
    const p = path.getPointAtLength(largo * k);
    punto.setAttribute("cx", p.x);
    punto.setAttribute("cy", p.y);
    cifra.textContent = euros(vDe(p.y));
  };

  const tween = (ms, easing, paso) => new Promise(listo => {
    const t0 = performance.now();
    let fin = false;
    const cerrar = () => { if (fin) return; fin = true; clearInterval(reloj); paso(1); listo(); };
    const tirar = () => {
      if (fin) return;
      const k = Math.min(1, (performance.now() - t0) / ms);
      paso(easing(k));
      if (k >= 1) cerrar(); else requestAnimationFrame(tirar);
    };
    /* red de seguridad: si no llegan frames, el reloj termina el tramo igual */
    const reloj = setInterval(() => { if (performance.now() - t0 >= ms) cerrar(); }, 120);
    requestAnimationFrame(tirar);
  });

  const rematar = () => {
    if (final.hidden === false) return;
    caja.classList.add("is-stop", "is-red");
    subida.style.strokeDashoffset = 0;
    caida.style.strokeDashoffset = 0;
    const p = caida.getPointAtLength(lCae);
    punto.setAttribute("cx", p.x); punto.setAttribute("cy", p.y);
    estado.textContent = "Stop loss";
    cifra.textContent = euros(STOP);
    final.hidden = false;
    setTimeout(() => final.classList.add("is-in"), 30);
  };

  const salida = (k) => 1 - Math.pow(1 - k, 2.4);   // sube y se frena
  const entrada = (k) => Math.pow(k, 2.1);          // cae acelerando
  const espera = (ms) => new Promise(r => setTimeout(r, ms));

  (async () => {
    await espera(420);
    await tween(2500, salida, (k) => pintar(subida, lSube, k));

    estado.textContent = "Va bien";
    await espera(620);

    caja.classList.add("is-stop");
    estado.textContent = "Se gira";
    await espera(260);

    caja.classList.add("is-red");
    await tween(1150, entrada, (k) => pintar(caida, lCae, k));

    await espera(300);

    rematar();
  })();

  /* si algo se atasca (pestana de fondo, frames perdidos), se remata igual */
  setTimeout(rematar, 9000);
})();

/* ---- el video de la portada ------------------------------------------
   Hasta que alguien pulsa play, aqui no hay nada de YouTube: solo un
   marco nuestro. Al pulsar, se mete el reproductor y arranca solo.
   Se usa youtube-nocookie.com, que es el dominio sin seguimiento. */
(() => {
  const caja = q("[data-vsl]");
  if (!caja) return;

  const id = (GAMAN.video || "").trim();
  if (!id) return;                       /* sin video, el hueco no aparece */

  caja.hidden = false;

  const boton = q("[data-vsl-play]", caja);
  boton.addEventListener("click", () => {
    const marco = document.createElement("iframe");
    marco.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) +
                "?autoplay=1&rel=0&modestbranding=1&playsinline=1";
    marco.title = "Vídeo de GAMAN";
    marco.allow = "accelerometer; autoplay; encrypted-media; picture-in-picture; web-share";
    marco.allowFullscreen = true;
    marco.referrerPolicy = "strict-origin-when-cross-origin";
    boton.replaceWith(marco);
  }, { once: true });
})();

/* ---- precio escondido -------------------------------------------------
   Con mostrarPrecio en false se tapan la cifra grande y el selector de
   plazos, y en su sitio aparece una linea diciendo que se puede pagar a
   plazos. No se borra nada: en cuanto lo pongas en true, vuelve todo. */
if (!GAMAN.mostrarPrecio) {
  qa(".pack__price, .pago").forEach(el => { el.hidden = true; });
  qa("[data-sinprecio]").forEach(el => { el.hidden = false; });
}

/* ---- selector de forma de pago ---------------------------------------
   Mismo total en las tres; solo cambia en cuantas veces se cobra.       */
(() => {
  if (!GAMAN.mostrarPrecio) return;      /* escondido: nada que mover */
  const rango = q('[data-pago="rango"]');
  if (!rango) return;

  const cifra = q('[data-pago="cifra"]');
  const nota  = q('[data-pago="nota"]');
  const ops   = qa('.pago__ops span');
  const barra = rango.closest('.pago__ctrl');

  const pintar = (n, animar) => {
    const p = GAMAN.pagos[n];
    if (!p) return;
    if (animar) {
      cifra.classList.remove('cambia');
      void cifra.offsetWidth;          // reinicia la animacion
      cifra.classList.add('cambia');
    }
    cifra.textContent = p.cifra;
    nota.textContent  = p.nota;
    ops.forEach((el, i) => el.classList.toggle('is-on', i === n));
    barra.style.setProperty('--k', n / (GAMAN.pagos.length - 1));
    rango.setAttribute('aria-valuetext', p.op + ', ' + p.cifra);
  };

  rango.max = GAMAN.pagos.length - 1;
  rango.addEventListener('input', () => pintar(+rango.value, true));
  /* las etiquetas tambien seleccionan, que es lo que la gente intenta */
  ops.forEach((el, i) => {
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    const ir = () => { rango.value = i; pintar(i, true); };
    el.addEventListener('click', ir);
    el.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ir(); }
    });
  });

  pintar(+rango.value, false);
})();
