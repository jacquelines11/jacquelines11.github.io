/* Runs in <head>, before the page paints, so there is no flash of the
   wrong theme. Also marks the page as JS-enabled for progressive CSS. */
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch (e) {
    /* Storage can be blocked (private mode); the system theme is used. */
  }
})();
