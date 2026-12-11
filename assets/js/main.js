/* Shared behaviour for every page: mobile menu, theme toggle, and the
   typing animation on the home page. No libraries, no tracking. */

(function () {
  "use strict";

  var root = document.documentElement;

  /* Mobile menu ------------------------------------------------------- */
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  if (navToggle && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    };

    navToggle.addEventListener("click", function () {
      setMenu(navToggle.getAttribute("aria-expanded") !== "true");
    });

    // Close the menu after choosing a link (matters for #about on the same page).
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setMenu(false);
        navToggle.focus();
      }
    });
  }

  /* Theme toggle ------------------------------------------------------ */
  var themeToggle = document.querySelector(".theme-toggle");

  function currentTheme() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function labelThemeButton() {
    if (!themeToggle) return;
    var next = currentTheme() === "dark" ? "light" : "dark";
    themeToggle.setAttribute("aria-label", "Switch to " + next + " theme");
  }

  if (themeToggle) {
    labelThemeButton();
    themeToggle.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
      labelThemeButton();
    });
  }

  /* Typing animation -------------------------------------------------- */
  // Types the word, holds it for 3 seconds, then clears it and types again.
  // The full name is always available to screen readers (see index.html),
  // and visitors who prefer reduced motion just see the finished word.
  var typed = document.querySelector("[data-typed]");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  if (typed && !reduceMotion.matches) {
    var word = typed.getAttribute("data-typed");
    var TYPE_DELAY = 140;   // ms between letters
    var HOLD = 3000;        // ms to show the finished word
    var START_DELAY = 400;  // ms before the first letter
    var timer = null;

    var typeFrom = function (index) {
      typed.textContent = word.slice(0, index);
      if (index < word.length) {
        timer = setTimeout(function () { typeFrom(index + 1); }, TYPE_DELAY);
      } else {
        timer = setTimeout(function () { typeFrom(0); }, HOLD);
      }
    };

    typed.textContent = "";
    timer = setTimeout(function () { typeFrom(1); }, START_DELAY);

    // If the visitor turns on reduced motion mid-visit, stop and show the word.
    reduceMotion.addEventListener("change", function (event) {
      if (event.matches) {
        clearTimeout(timer);
        typed.textContent = word;
      }
    });
  }
})();
