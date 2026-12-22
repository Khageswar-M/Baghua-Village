/* BAGHUA loading overlay. Needs GSAP loaded before this file. */
(function () {
  "use strict";

  var CONFIG = {
    word: "BAGHUA",
    color: "#8e0f16",  // primary background colour
    speed: 1,          // 1 = normal, 0.8 = slower, 1.5 = faster
    wave: true,        // false = flat, straight fill line
    maxWait: 10000     // stop waiting for the page after this long (ms)
  };

  if (!window.gsap) {
    console.warn("loader.js: load GSAP before this file");
    return;
  }

  var text =
    '<text x="500" y="220" text-anchor="middle" textLength="900" ' +
    'lengthAdjust="spacing">' + CONFIG.word + "</text>";

  // Soft wave surface, repeating every 200 units
  var bend = CONFIG.wave ? -26 : 0;
  var wave = "M-600 0 q50 " + bend + " 100 0" + new Array(20).join(" t100 0") + " V340 H-600 Z";

  var style = document.createElement("style");
  style.textContent =
    "#bg-loader{position:fixed;inset:0;z-index:2147483647;display:flex;" +
    "align-items:center;justify-content:center;touch-action:none;contain:strict;will-change:transform;" +
    "background:" + CONFIG.color + ";}" +
    // fits phones, tablets, desktops and landscape screens
    "#bg-loader svg{width:min(86vw,760px,200vh);height:auto;will-change:transform,opacity;" +
    "font:240px Anton,Impact,'Arial Narrow',sans-serif;overflow:visible;}";

  var font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Anton&display=swap";

  var loader = document.createElement("div");
  loader.id = "bg-loader";
  loader.setAttribute("role", "status");
  loader.setAttribute("aria-label", "Loading");
  loader.innerHTML =
    '<svg viewBox="0 0 1000 260" aria-hidden="true">' +
      "<defs>" +
        '<clipPath id="bg-mask">' + text + "</clipPath>" +
      "</defs>" +
      '<g fill="#000" fill-opacity=".35">' + text + "</g>" +
      '<g clip-path="url(#bg-mask)">' +
        '<path class="wave" fill="#fff" d="' + wave + '"/>' +
      "</g>" +
    "</svg>";

  document.head.appendChild(font);
  document.head.appendChild(style);
  document.body.appendChild(loader);

  var root = document.documentElement;
  var oldOverflow = root.style.overflow;
  root.style.overflow = "hidden";

  var svg = loader.querySelector("svg");
  var waveEl = loader.querySelector(".wave");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var loaded = false;
  var introDone = false;
  var leaving = false;

  function finish() {
    loader.remove();
    style.remove();
    root.style.overflow = oldOverflow;
    window.dispatchEvent(new Event("loader:done"));
  }

  function leave() {
    if (leaving || !loaded || !introDone) return;
    leaving = true;

    var out = gsap.timeline({ onComplete: finish });
    if (reduced) {
      out.to(loader, { opacity: 0, duration: 0.4 });
    } else {
      out.to(svg, { opacity: 0, y: 30, duration: 0.7, ease: "power2.inOut" })
         .to(loader, { yPercent: 100, duration: 1.3, ease: "expo.inOut" }, "-=0.35");
    }
    out.timeScale(CONFIG.speed);
  }

  var intro = gsap.timeline({
    paused: true,
    onComplete: function () { introDone = true; leave(); }
  });

  if (reduced) {
    // reduced motion: a plain rising fill, no drop or wave drift
    gsap.set(waveEl, { y: 280 });
    intro.to(waveEl, { y: -20, duration: 2, ease: "sine.inOut" });
  } else {
    gsap.set(waveEl, { y: 280 });

    intro
      .from(loader, { yPercent: -100, duration: 1.3, ease: "expo.inOut" })
      .from(svg, { opacity: 0, y: -30, duration: 1, ease: "power3.out" }, "-=0.35")
      // white rises through the letters; both tweens end, nothing loops
      .to(waveEl, { y: -20, duration: 3.2, ease: "power1.inOut" }, "-=0.4")
      .to(waveEl, { x: 400, duration: 3.2, ease: "sine.out" }, "<")
      // short hold on the solid white word
      .to({}, { duration: 0.6 });
  }
  intro.timeScale(CONFIG.speed);

  // wait briefly for the font, then start
  function start() { intro.play(); }
  font.onload = function () {
    if (document.fonts) document.fonts.load("240px Anton").then(start, start);
    else start();
  };
  font.onerror = start;
  setTimeout(start, 800);

  function onLoaded() { loaded = true; leave(); }

  if (document.readyState === "complete") onLoaded();
  else window.addEventListener("load", onLoaded, { once: true });

  setTimeout(onLoaded, CONFIG.maxWait);
})();