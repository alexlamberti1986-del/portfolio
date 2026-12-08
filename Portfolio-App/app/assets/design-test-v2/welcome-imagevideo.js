/**
 * Welcome hero: Galaxy Walk läuft direkt, ohne Startknopf.
 */
(function () {
  "use strict";

  var root = document.getElementById("welcomeFilm");
  var frame = document.getElementById("welcomeFilmVideo");
  if (!root || !frame || frame.tagName !== "IFRAME") return;

  var SRC = "/assets/galaxy-gang/alexlamberti-galaxy-walk-v46-deepflight.html?v=20261208gw2";
  var started = false;

  function canGalaxy() {
    return window.innerWidth >= 1025 && window.innerHeight >= 640;
  }

  function start() {
    if (started || !canGalaxy()) return;
    started = true;
    frame.addEventListener("load", function () {
      root.classList.add("is-ready");
    });
    frame.src = SRC;
  }

  start();
  window.addEventListener("resize", start);
})();
