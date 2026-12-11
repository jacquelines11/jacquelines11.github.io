/* Page controls for the p5.js sketch in assets/js/bouncing-ball.js.
   Adds a pause/play button, and starts paused for visitors who prefer
   reduced motion. noLoop() and loop() are p5.js global-mode functions. */
(function () {
  "use strict";

  var button = document.getElementById("toggleSketch");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var playing = true;

  function setPlaying(next) {
    playing = next;
    if (playing) { window.loop(); } else { window.noLoop(); }
    button.textContent = playing ? "Pause" : "Play";
    button.setAttribute("aria-pressed", String(!playing));
  }

  // p5 runs setup() after the window "load" event; wait one frame after that.
  window.addEventListener("load", function () {
    requestAnimationFrame(function () {
      if (typeof window.noLoop !== "function") return;
      // p5 adds the canvas at the end of <body>; move it into the layout.
      var canvas = document.getElementById("defaultCanvas0");
      var slot = document.getElementById("sketch");
      if (canvas && slot) slot.appendChild(canvas);
      button.hidden = false;
      if (reduce) setPlaying(false);
      button.addEventListener("click", function () { setPlaying(!playing); });
    });
  });
})();
