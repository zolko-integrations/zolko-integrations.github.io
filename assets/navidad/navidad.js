/* Navidad en ZOLKO: solo del 1 de diciembre al 6 de enero (o con ?navidad=1 para verla cualquier día).
   Nieve suave, foquitos en la barra, estrella en la azotea, mensaje en la llegada, listón en la tarjeta
   y la mascota con gorro de Santa. Fuera de esas fechas no hace nada. */
(function () {
  var html = document.documentElement;
  if (!html.classList.contains("navidad")) return;
  var quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var base = (document.currentScript && document.currentScript.src || "").replace(/navidad\.js.*$/, "");

  function listo(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }

  /* ---------- Nieve ---------- */
  function nieve() {
    if (quieto) return;
    var c = document.createElement("canvas"); c.className = "nieve"; c.setAttribute("aria-hidden", "true");
    document.body.appendChild(c);
    var x = c.getContext("2d"), W, H, R, copos = [], corre = true;
    function medida() {
      R = Math.min(window.devicePixelRatio || 1, 1.5); W = innerWidth; H = innerHeight;
      c.width = Math.round(W * R); c.height = Math.round(H * R); x.setTransform(R, 0, 0, R, 0, 0);
      var n = Math.round(Math.min(150, Math.max(45, W * H / 9000)));
      while (copos.length < n) copos.push(nuevo(true)); copos.length = n;
    }
    function nuevo(cualquierAltura) {
      var r = Math.random();
      return { x: Math.random() * W, y: cualquierAltura ? Math.random() * H : -10, r: .8 + r * 2.4, v: .25 + r * .9, o: .25 + r * .55, f: Math.random() * 6.28, a: .3 + Math.random() * .7 };
    }
    function paso() {
      if (!corre) return;
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < copos.length; i++) {
        var p = copos[i]; p.y += p.v; p.f += .012; p.x += Math.sin(p.f) * p.a * .5;
        if (p.y > H + 6 || p.x < -10 || p.x > W + 10) copos[i] = p = nuevo(false);
        x.beginPath(); x.arc(p.x, p.y, p.r, 0, 6.2832); x.fillStyle = "rgba(244,244,247," + p.o + ")"; x.fill();
      }
      requestAnimationFrame(paso);
    }
    medida(); addEventListener("resize", medida);
    document.addEventListener("visibilitychange", function () { corre = !document.hidden; if (corre) requestAnimationFrame(paso); });
    requestAnimationFrame(paso);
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
      img.src = base + img.dataset.pose + "-gorro.webp"; img.style.marginTop = "-" + extra + "%";
    });
  }

  listo(function () { nieve(); foquitos(); estrella(); mensaje(); liston(); gorro(); });
})();
