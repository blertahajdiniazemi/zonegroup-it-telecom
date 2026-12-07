/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE IT & TELECOM — signal motion engine
   ---------------------------------------------------------------------
   Four jobs, all obeying the same rule: flow runs ALONG THE PATH,
   left to right and downstream.

     1. RISE     — content comes up into place as it enters the viewport.
     2. TRAFFIC  — scroll velocity feeds the --traffic variable, so the
                   packets in the trace dividers brighten under load.
     3. RAIL     — the link rail on the right fills as you scroll, and
                   the packet tracks the true level through a spring,
                   so it overshoots and settles the way a buffer does.
     4. WAKE     — a cool halo lagging behind the cursor, desktop only.

   Plus scrollspy, so the nav marks the section you are actually in.

   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ===================================================================
     1. RISE
     =================================================================== */
  var observer = null;

  function initRise() {
    if (!("IntersectionObserver" in window)) {
      // No support: show everything rather than hiding it.
      var all = document.querySelectorAll(".rise");
      for (var i = 0; i < all.length; i++) all[i].classList.add("is-live");
      return;
    }

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-live");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -8% 0px" }
    );

    observeAll();
  }

  function observeAll() {
    if (!observer) return;
    var items = document.querySelectorAll(".rise:not(.is-live)");
    for (var i = 0; i < items.length; i++) observer.observe(items[i]);
  }

  /* ===================================================================
     2 & 3. TRAFFIC + RAIL
     Both run off the same loop, so they stay in sync.
     =================================================================== */
  var lastY = window.pageYOffset;
  var velocity = 0;   // smoothed scroll speed
  var traffic = 0;    // what gets written to CSS, eased toward velocity

  var level = 0;      // true scroll progress, 0..1
  var carried = 0;    // where the packet actually sits
  var carriedVel = 0;

  var runEl, packetEl, readoutEl, wakeEl;

  function initScrollMotion() {
    runEl = document.getElementById("railRun");
    packetEl = document.getElementById("railPacket");
    readoutEl = document.getElementById("railReadout");

    if (reduced) {
      // Static rail: no spring, no traffic.
      window.addEventListener("scroll", function () {
        var p = progress();
        if (runEl) runEl.style.height = (p * 100).toFixed(1) + "%";
        if (packetEl) packetEl.style.top = (p * 100).toFixed(1) + "%";
        if (readoutEl) readoutEl.textContent = pad(Math.round(p * 100));
      }, { passive: true });
      return;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    requestAnimationFrame(tick);
  }

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.min(1, Math.max(0, window.pageYOffset / max));
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function onScroll() {
    var y = window.pageYOffset;
    var delta = Math.abs(y - lastY);
    lastY = y;
    // Capped, so a flick of the wheel does not peg the packets at full.
    velocity = Math.min(1, velocity + delta / 190);
  }

  function tick() {
    // --- traffic: rises fast while scrolling, drains slowly when you stop
    velocity *= 0.90;
    traffic += (velocity - traffic) * 0.16;
    root.style.setProperty("--traffic", traffic.toFixed(3));

    // --- rail: a damped spring chasing the true level
    level = progress();
    var force = (level - carried) * 0.14;
    carriedVel = (carriedVel + force) * 0.82;
    carried += carriedVel;

    var shown = Math.max(0, Math.min(1, carried));

    if (runEl) runEl.style.height = (shown * 100).toFixed(2) + "%";
    if (readoutEl) readoutEl.textContent = pad(Math.round(level * 100));

    if (packetEl) {
      // The packet scales up briefly while the buffer is catching up.
      var stretch = 1 + Math.min(0.9, Math.abs(carriedVel) * 26);
      packetEl.style.top = (shown * 100).toFixed(2) + "%";
      packetEl.style.transform = "scale(" + stretch.toFixed(3) + ")";
    }

    requestAnimationFrame(tick);
  }

  /* ===================================================================
     4. Pointer wake — desktop only
     =================================================================== */
  function initWake() {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    wakeEl = document.getElementById("wake");
    if (!wakeEl) return;

    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var cx = tx, cy = ty;

    window.addEventListener("mousemove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      wakeEl.classList.add("is-live");
    }, { passive: true });

    (function follow() {
      // A low lerp factor is what makes it lag rather than snap.
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      wakeEl.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      requestAnimationFrame(follow);
    })();
  }

  /* ===================================================================
     Scrollspy — the nav marks the section you are actually in
     =================================================================== */
  function initSpy() {
    if (!("IntersectionObserver" in window)) return;

    var links = document.querySelectorAll(".nav a[href^='#']");
    if (!links.length) return;

    var map = {};
    var targets = [];

    for (var i = 0; i < links.length; i++) {
      var id = links[i].getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (!section) continue;
      map[id] = links[i];
      targets.push(section);
    }

    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var link = map[entry.target.id];
          if (!link) return;
          if (entry.isIntersecting) {
            for (var key in map) map[key].classList.remove("is-current");
            link.classList.add("is-current");
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    for (var t = 0; t < targets.length; t++) spy.observe(targets[t]);
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initRise();
    initScrollMotion();
    initWake();
    initSpy();
  });

  // Lets script.js re-register cards after a filter change.
  window.ZoneSignal = { observe: observeAll };
})();
