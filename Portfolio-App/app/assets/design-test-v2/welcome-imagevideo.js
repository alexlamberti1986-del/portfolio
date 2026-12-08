/**
 * Welcome hero: Galaxy Walk statt Imagefilm.
 * Der Film liegt im Multiversum, in der Mitte des Menüs.
 */
(function () {
  "use strict";

  var root = document.getElementById("welcomeFilm");
  var media = document.getElementById("welcomeFilmVideo");
  var openBtn = document.getElementById("welcomeGalaxyOpen");
  var overlay = document.getElementById("welcomeGalaxyOverlay");
  var frame = document.getElementById("welcomeGalaxyFrame");
  var closeBtn = document.getElementById("welcomeGalaxyClose");
  var SRC = "/assets/galaxy-gang/alexlamberti-galaxy-walk-v46-deepflight.html?v=20261208swap1";

  function reduced() {
    try {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {
      return false;
    }
  }

  function canGalaxy() {
    return window.innerWidth >= 1025 && window.innerHeight >= 640;
  }

  function markReady() {
    if (root) root.classList.add("is-ready");
  }

  if (media && media.tagName === "VIDEO") {
    var video = media;
    function play() {
      root.classList.remove("is-ended", "is-paused");
      var promise = video.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(function () {
          root.classList.add("is-paused");
        });
      }
    }
    video.addEventListener("loadeddata", markReady, { once: true });
    video.addEventListener("canplay", markReady, { once: true });
    video.addEventListener("playing", function () {
      root.classList.remove("is-paused", "is-ended");
      markReady();
    });
    if (!reduced()) {
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      play();
    } else {
      root.classList.add("is-paused");
    }
  } else if (media) {
    if (media.complete) markReady();
    else media.addEventListener("load", markReady, { once: true });
  }

  if (!openBtn || !overlay || !frame) return;

  function openGalaxy() {
    if (!canGalaxy()) return;
    overlay.hidden = false;
    document.documentElement.classList.add("welcome-galaxy-open");
    var current = frame.getAttribute("src") || "";
    if (!current || current === "about:blank") frame.src = SRC;
    if (closeBtn) {
      try { closeBtn.focus(); } catch (e) {}
    }
  }

  function closeGalaxy() {
    overlay.hidden = true;
    document.documentElement.classList.remove("welcome-galaxy-open");
    try { openBtn.focus(); } catch (e2) {}
  }

  openBtn.addEventListener("click", openGalaxy);
  if (closeBtn) closeBtn.addEventListener("click", closeGalaxy);
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !overlay.hidden) closeGalaxy();
  });
})();
