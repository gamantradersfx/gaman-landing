/* ============================================================
   GAMAN — aviso de cookies
   ------------------------------------------------------------
   Hoy la web NO pone ninguna cookie. Lo unico que guarda es una
   marca tecnica en el navegador para no repetir la animacion de
   entrada, y eso no necesita permiso.

   Este aviso esta para cuando anadais medicion o un pixel de
   publicidad: ahi abajo, en `arrancarMedicion`, se pega ese
   codigo y solo se ejecuta si la persona ha dicho que si.
   ============================================================ */
(function () {
  "use strict";

  var CLAVE = "gaman-cookies";          /* donde se guarda la decision */
  var MESES = 12;                        /* cada cuanto se vuelve a preguntar */

  /* --- lo que se activa SOLO con el si --------------------- */
  function arrancarMedicion() {
    /* Aqui va el pixel de Meta, Google Analytics o lo que useis.
       Ejemplo:
       var s = document.createElement("script");
       s.async = true;
       s.src = "https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX";
       document.head.appendChild(s);
    */
  }

  /* --- memoria de la decision ------------------------------ */
  function leer() {
    try {
      var v = JSON.parse(localStorage.getItem(CLAVE) || "null");
      if (!v || !v.fecha) return null;
      var meses = (Date.now() - v.fecha) / (1000 * 60 * 60 * 24 * 30);
      return meses > MESES ? null : v;      /* caducada: se vuelve a preguntar */
    } catch (_) { return null; }
  }

  function guardar(acepta) {
    try {
      localStorage.setItem(CLAVE, JSON.stringify({ acepta: acepta, fecha: Date.now() }));
    } catch (_) {}
  }

  /* --- el aviso -------------------------------------------- */
  function pintar() {
    var caja = document.createElement("div");
    caja.className = "ck";
    caja.setAttribute("role", "dialog");
    caja.setAttribute("aria-label", "Aviso de cookies");
    caja.innerHTML =
      '<p class="ck__txt">Usamos solo lo imprescindible para que la web funcione. ' +
      'Si nos dejas, añadiremos medición para saber qué partes se leen. ' +
      '<a href="cookies.html">Más detalle</a>.</p>' +
      '<div class="ck__btns">' +
        '<button type="button" class="ck__b ck__b--no" data-ck="no">Solo lo necesario</button>' +
        '<button type="button" class="ck__b ck__b--si" data-ck="si">Aceptar</button>' +
      '</div>';
    document.body.appendChild(caja);

    requestAnimationFrame(function () {
      setTimeout(function () { caja.classList.add("is-in"); }, 20);
    });

    caja.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-ck]");
      if (!b) return;
      var si = b.getAttribute("data-ck") === "si";
      guardar(si);
      if (si) arrancarMedicion();
      caja.classList.remove("is-in");
      setTimeout(function () { caja.remove(); }, 450);
    });
  }

  /* --- arranque -------------------------------------------- */
  function iniciar() {
    var d = leer();
    if (d) { if (d.acepta) arrancarMedicion(); return; }   /* ya decidio */

    /* en la portada espero a que termine la animacion de entrada,
       para no soltarle dos cosas a la vez encima */
    var intro = document.querySelector(".intro");
    var espera = intro && !intro.hidden ? 1200 : 700;
    setTimeout(pintar, espera);
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();

  /* para el enlace "Cambiar mis preferencias" de la politica */
  window.gamanCookies = function () {
    try { localStorage.removeItem(CLAVE); } catch (_) {}
    if (!document.querySelector(".ck")) pintar();
  };
})();
