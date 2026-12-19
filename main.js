(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-current-year]").forEach(function (node) {
      node.textContent = String(new Date().getFullYear());
    });
    var role = document.querySelector(".role-text[data-roles]");
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (role && !reduceMotion) {
      var roles = role.dataset.roles.split("|");
      var index = 0;
      window.setInterval(function () {
        role.classList.remove("changing");
        void role.offsetWidth;
        index = (index + 1) % roles.length;
        role.textContent = roles[index];
        role.classList.add("changing");
      }, 2800);
    }

    var resumeButton = document.querySelector("[data-resume-notice]");
    var resumeStatus = document.querySelector(".resume-status");
    if (resumeButton && resumeStatus) {
      resumeButton.addEventListener("click", function () {
        resumeStatus.textContent = "A resume file has not been added yet. Add a verified PDF to enable downloads.";
        resumeStatus.hidden = false;
      });
    }

    var supportsTilt = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (supportsTilt && !reduceMotion) {
      document.querySelectorAll("[data-tilt]").forEach(function (element) {
        element.addEventListener("pointermove", function (event) {
          var bounds = element.getBoundingClientRect();
          var x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
          var y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
          var strength = element.classList.contains("hero-art") ? 4 : 5;
          element.style.setProperty("--tilt-x", (y * -strength).toFixed(2) + "deg");
          element.style.setProperty("--tilt-y", (x * strength).toFixed(2) + "deg");
        });
        element.addEventListener("pointerleave", function () {
          element.style.removeProperty("--tilt-x");
          element.style.removeProperty("--tilt-y");
        });
      });
    }
  });
}());
