/**
 * Galaxy Walk ganz oben: der Seiten-Scroll fliegt durch den Walk,
 * danach folgt der Rest der Willkommensseite.
 */
(function () {
  "use strict";

  var root = document.getElementById("welcomeFilm");
  var frame = document.getElementById("welcomeFilmVideo");
  if (!root || !frame || frame.tagName !== "IFRAME") return;

  var reduced = false;
  try {
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {}

  function sync() {
    var win = frame.contentWindow;
    var doc = frame.contentDocument;
    if (!win || !doc || !doc.documentElement) return;
    var travel = Math.max(1, root.offsetHeight - window.innerHeight);
    var passed = Math.min(travel, Math.max(0, -root.getBoundingClientRect().top));
    var p = reduced ? 0 : passed / travel;
    var max = Math.max(0, doc.documentElement.scrollHeight - win.innerHeight);
    try {
      win.scrollTo(0, p * max);
    } catch (err) {}
  }

  function onScroll() {
    sync();
  }

  frame.addEventListener("load", function () {
    root.classList.add("is-ready");
    sync();
  });
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", sync);
  if (frame.contentDocument && frame.contentDocument.readyState === "complete") {
    root.classList.add("is-ready");
    sync();
  }
})();
