/* ============================================================
   Mode diapositives — Parcours Clarté TND
   Transforme les .slide d'une leçon en diaporama navigable.
   Inclure <script src="_assets/lecon-diapo.js" defer></script>
   à la fin de chaque leçon. Aucune autre modification nécessaire.
   ============================================================ */
(function () {
  "use strict";
  var wrap = document.querySelector(".lecon-wrap");
  if (!wrap) return;
  var slides = Array.prototype.filter.call(wrap.children, function (el) {
    return el.classList && el.classList.contains("slide");
  });
  if (slides.length < 2) return;

  var idx = 0;

  // Barre de progression
  var prog = document.createElement("div");
  prog.className = "diapo-progress";
  var progIn = document.createElement("div");
  progIn.className = "diapo-progress-in";
  prog.appendChild(progIn);
  document.body.appendChild(prog);

  // Barre de contrôle (mode diapo)
  var bar = document.createElement("div");
  bar.className = "diapo-bar";
  var btnPrev = mkBtn("◀", "Diapositive précédente", "prev");
  var count = document.createElement("span");
  count.className = "diapo-count";
  var btnNext = mkBtn("▶", "Diapositive suivante", "next");
  var btnExit = mkBtn("✕ Lecture", "Quitter le mode diapo", "exit");
  bar.appendChild(btnPrev); bar.appendChild(count); bar.appendChild(btnNext); bar.appendChild(btnExit);
  document.body.appendChild(bar);

  // Bouton d'entrée (mode lecture)
  var toggle = document.createElement("button");
  toggle.className = "diapo-toggle";
  toggle.type = "button";
  toggle.innerHTML = "▶ Mode diapo";
  document.body.appendChild(toggle);

  function mkBtn(label, aria, cls) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "diapo-btn " + cls;
    b.setAttribute("aria-label", aria);
    b.innerHTML = label;
    return b;
  }
  function clamp(n) { return Math.max(0, Math.min(slides.length - 1, n)); }

  function show(n) {
    idx = clamp(n);
    for (var i = 0; i < slides.length; i++) {
      slides[i].classList.toggle("is-active", i === idx);
    }
    count.textContent = (idx + 1) + " / " + slides.length;
    progIn.style.width = ((idx + 1) / slides.length * 100) + "%";
    btnPrev.disabled = (idx === 0);
    btnNext.disabled = (idx === slides.length - 1);
    if (document.body.classList.contains("diapo")) {
      window.scrollTo(0, 0);
      if (slides[idx]) slides[idx].scrollTop = 0;
    }
  }
  function enter() {
    document.body.classList.add("diapo");
    try { localStorage.setItem("lecon-diapo", "1"); } catch (e) {}
    show(idx);
  }
  function exit() {
    document.body.classList.remove("diapo");
    try { localStorage.setItem("lecon-diapo", "0"); } catch (e) {}
  }

  toggle.addEventListener("click", enter);
  btnExit.addEventListener("click", exit);
  btnNext.addEventListener("click", function () { show(idx + 1); });
  btnPrev.addEventListener("click", function () { show(idx - 1); });

  document.addEventListener("keydown", function (e) {
    if (!document.body.classList.contains("diapo")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); show(idx + 1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); show(idx - 1); }
    else if (e.key === "Home") { show(0); }
    else if (e.key === "End") { show(slides.length - 1); }
    else if (e.key === "Escape") { exit(); }
  });

  // Glissé tactile (mobile)
  var x0 = null;
  document.addEventListener("touchstart", function (e) {
    if (!document.body.classList.contains("diapo")) return;
    x0 = e.touches[0].clientX;
  }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (x0 === null || !document.body.classList.contains("diapo")) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) { show(idx + (dx < 0 ? 1 : -1)); }
    x0 = null;
  }, { passive: true });

  // Préférence mémorisée (par navigateur)
  var pref = null;
  try { pref = localStorage.getItem("lecon-diapo"); } catch (e) {}
  if (pref === "1") enter(); else show(0);
})();
