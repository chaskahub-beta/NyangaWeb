/* ============================================================
   Nyanga — entrada de la página de inicio (GSAP)
   NYANGA aparece grande y despacio, se encoge y vuela a su sitio
   arriba; después sube la portada, el texto y al final los botones.
   Se ve una vez por visita. Con "reducir movimiento" no se muestra
   (para revisarla en un equipo así: ?motion=on).
   Para quitarla: borrar este archivo, css/motion.css y sus líneas en index.html.
   ============================================================ */
(function () {
  "use strict";
  var root = document.documentElement;
  clearTimeout(window.__nyIntroTimer);               // GSAP ha cargado: ya no hace falta el respaldo
  if (!root.classList.contains("intro-pending")) return;
  if (!window.gsap) { root.classList.remove("intro-pending"); return; }

  function $(sel, el) { return (el || document).querySelector(sel); }

  var hero = $(".hero");
  var heroParts = [".hero .eyebrow", "#home-title", ".hero-text"];
  var heroAfter = [".hero-redeem", ".hero-note"];
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".hero-actions .btn"));

  var overlay = $("#intro");
  var logo = $(".intro-logo img", overlay);
  var sub = $(".intro-sub", overlay);
  // A dónde vuela el logo: la cabecera en móvil, la barra lateral en escritorio
  var target = [$(".topbar .brand-logo"), $(".tabbar-brand img")].filter(function (el) {
    return el && el.offsetWidth > 0;
  })[0];

  gsap.set(hero, { y: 90, opacity: 0 });
  gsap.set(heroParts.concat(heroAfter), { y: 22, opacity: 0 });
  gsap.set(buttons, { y: 16, scale: 0.92, opacity: 0 });
  if (target) gsap.set(target, { opacity: 0 });

  var tl = gsap.timeline({
    onComplete: function () {
      root.classList.remove("intro-pending");
      gsap.set([hero, target].concat(heroParts, heroAfter, buttons).filter(Boolean), { clearProps: "transform,opacity" });
    }
  });

  // El logo aparece, sublime: desenfoque → nítido, muy despacio
  tl.fromTo(logo, { opacity: 0, scale: 0.94, filter: "blur(14px)" },
    { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.5, ease: "power2.out" })
    .fromTo(sub, { opacity: 0, letterSpacing: "1.3em" },
      { opacity: 1, letterSpacing: "0.6em", duration: 1.4, ease: "power3.out" }, 0.35)
    .to({}, { duration: 0.45 });                                    // respiro

  // Se encoge y vuela a su sitio; el fondo se va
  tl.addLabel("fly");
  if (target) {
    tl.to(logo, {
      duration: 1.05, ease: "expo.inOut",
      x: function () { var a = logo.getBoundingClientRect(), b = target.getBoundingClientRect(); return (b.left + b.width / 2) - (a.left + a.width / 2); },
      y: function () { var a = logo.getBoundingClientRect(), b = target.getBoundingClientRect(); return (b.top + b.height / 2) - (a.top + a.height / 2); },
      scale: function () { return target.getBoundingClientRect().width / logo.getBoundingClientRect().width; }
    }, "fly");
  } else {
    tl.to(logo, { opacity: 0, scale: 0.6, duration: 0.8, ease: "power2.in" }, "fly");
  }
  tl.to(sub, { opacity: 0, y: -10, duration: 0.35 }, "fly")
    .to(".intro-bg", { opacity: 0, duration: 0.9, ease: "power2.inOut" }, "fly+=0.35")
    .set(target || {}, { opacity: 1 }, "fly+=1.05")
    .set(overlay, { opacity: 0 }, "fly+=1.05");

  // La portada se monta sobre la pantalla, después el texto y al final los botones
  tl.to(hero, { y: 0, opacity: 1, duration: 1.1, ease: "power3.out" }, "fly+=0.55")
    .to(heroParts, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }, "fly+=0.95")
    .to(buttons, { y: 0, scale: 1, opacity: 1, duration: 0.7, stagger: 0.12, ease: "back.out(1.6)" }, "fly+=1.45")
    .to(heroAfter, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power2.out" }, "fly+=1.65");

  // Tocar o hacer scroll acelera la entrada (nunca bloquea)
  function hurry() { tl.timeScale(3.5); }
  ["pointerdown", "wheel", "touchstart", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, hurry, { once: true, passive: true });
  });
})();
