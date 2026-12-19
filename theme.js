(function () {
  "use strict";
  var root = document.documentElement;
  var savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("portfolio-theme");
  } catch (error) {
    savedTheme = null;
  }
  root.dataset.theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";

  function updateButtons() {
    var isLight = root.dataset.theme === "light";
    document.querySelectorAll(".theme-toggle").forEach(function (button) {
      button.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
      button.setAttribute("aria-pressed", String(isLight));
      button.firstElementChild.textContent = isLight ? "☾" : "☼";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateButtons();
    document.querySelectorAll(".theme-toggle").forEach(function (button) {
      button.addEventListener("click", function () {
        root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
        try {
          window.localStorage.setItem("portfolio-theme", root.dataset.theme);
        } catch (error) {
          // Theme remains active for this page even when storage is unavailable.
        }
        updateButtons();
      });
    });
  });
}());
