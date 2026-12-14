/* Navidad en ZOLKO: solo del 1 de diciembre al 6 de enero (o con ?navidad=1 para verla cualquier día).
   Nieve suave, foquitos en la barra, estrella en la azotea, mensaje en la llegada, listón en la tarjeta
   y la mascota con gorro de Santa. Fuera de esas fechas no hace nada. */
(function () {
  var html = document.documentElement;
  if (!html.classList.contains("navidad")) return;
  var quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var base = (document.currentScript && document.currentScript.src || "").replace(/navidad\.js.*$/, "");

  function listo(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

  /* ---------- Nieve ----------
     Copos sueltos que mueve la tarjeta gráfica (solo transform): no se redibuja la pantalla en cada cuadro,
     así el celular no se traba. Cada copo cae (i) y se mece de lado (b). */
  function nieve() {
    if (quieto) return;
    var c = document.createElement("div"); c.className = "nieve"; c.setAttribute("aria-hidden", "true");
    var n = innerWidth < 700 ? 26 : 48;
    for (var k = 0; k < n; k++) {
      var r = Math.random(), cae = 9 + (1 - r) * 11, lado = 3 + Math.random() * 3, t = (1.8 + r * 3.4).toFixed(1) + "px";
      var i = document.createElement("i"), b = document.createElement("b");
      i.style.left = (Math.random() * 100).toFixed(2) + "%"; i.style.opacity = (.3 + r * .55).toFixed(2);
      i.style.animationDuration = cae.toFixed(1) + "s"; i.style.animationDelay = "-" + (Math.random() * cae).toFixed(1) + "s";
      b.style.width = t; b.style.height = t;
      b.style.animationDuration = lado.toFixed(1) + "s"; b.style.animationDelay = "-" + (Math.random() * lado).toFixed(1) + "s";
      i.appendChild(b); c.appendChild(i);
    }
    document.body.appendChild(c);
  }

  /* ---------- Foquitos en la barra de arriba ---------- */
  function foquitos() {
    var h = document.querySelector(".header__in"); if (!h) return;
    var f = document.createElement("div"); f.className = "foquitos"; f.setAttribute("aria-hidden", "true");
    var n = innerWidth < 700 ? 14 : 30, colores = ["dorado", "violeta", "verde", "blanco"];
    for (var i = 0; i < n; i++) { var s = document.createElement("i"); s.className = colores[i % 4]; s.style.animationDelay = (i * 0.23 % 1.6).toFixed(2) + "s"; f.appendChild(s); }
    h.appendChild(f);
  }

  /* ---------- Estrella en la azotea ---------- */
  function estrella() {
    var t = document.querySelector("#azotea .texto"); if (!t) return;
    var e = document.createElement("span"); e.className = "estrella-navidad"; e.setAttribute("aria-hidden", "true");
    e.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 1.8l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.1l7.1-.7z"/></svg>';
    t.insertBefore(e, t.firstChild);
  }

  /* ---------- Mensaje navideño en la llegada ---------- */
  function mensaje() {
    var fr = document.querySelector("#llegada .frase"); if (!fr) return;
    var p = document.createElement("p"); p.className = "navidad-msj aparece";
    p.innerHTML = '<span class="ico" aria-hidden="true">✦</span><span>Cierra el año con tu radiografía comercial. <b>Agenda tu diagnóstico.</b></span>';
    fr.parentNode.insertBefore(p, fr.nextSibling);
  }

  /* ---------- "Felices fiestas" en la tarjeta digital ---------- */
  function liston() {
    var r = document.querySelector(".tarjeta .rol"); if (!r) return;
    var l = document.createElement("span"); l.className = "liston-navidad"; l.textContent = "✦ Felices fiestas ✦"; r.parentNode.insertBefore(l, r);
  }

  /* ---------- Mascota con gorro de Santa ----------
     Cada imagen con gorro es más alta (el gorro sobresale): se sube ese tanto para que el cuerpo quede en el mismo lugar. */
  var GORRO = window.ZK_GORRO || {};
  function gorro() {
    [].slice.call(document.querySelectorAll("#mascota img[data-pose]")).forEach(function (img) {
      var extra = GORRO[img.dataset.pose]; if (extra == null) return;
      var w = +img.getAttribute("width"), h = +img.getAttribute("height");
      if (w && h) img.setAttribute("height", Math.round(h + w * extra / 100));   // misma proporción antes de que cargue: no brinca
      var url = base + img.dataset.pose + "-gorro.webp";
      if (img.hasAttribute("data-src")) img.setAttribute("data-src", url); else img.src = url;   // si la pose se carga después, se le cambia el destino sin pedirla ya
      img.style.marginTop = "-" + extra + "%";
    });
  }

  listo(function () { nieve(); foquitos(); estrella(); mensaje(); liston(); gorro(); });
})();
