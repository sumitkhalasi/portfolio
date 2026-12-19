(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var header = document.querySelector(".site-header");
    var menu = document.querySelector(".nav-menu");
    var toggle = document.querySelector(".menu-toggle");
    var page = window.location.pathname.split("/").pop() || "index.html";
    var pageKey = page.replace(".html", "");
    if (pageKey === "index") {
      var hash = window.location.hash.slice(1);
      pageKey = ["skills", "certifications", "education"].indexOf(hash) >= 0 ? hash : "home";
    }

    document.querySelectorAll(".nav-menu a").forEach(function (link) {
      if (link.dataset.page === pageKey) {
        link.setAttribute("aria-current", "page");
      }
    });

    if (toggle && menu) {
      toggle.addEventListener("click", function () {
        var isOpen = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
        menu.classList.toggle("open", !isOpen);
      });
      menu.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "Open navigation menu");
          menu.classList.remove("open");
        });
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && menu.classList.contains("open")) {
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "Open navigation menu");
          menu.classList.remove("open");
          toggle.focus();
        }
      });
    }

    function onScroll() {
      if (header) header.classList.toggle("scrolled", window.scrollY > 10);
      var backToTop = document.querySelector(".back-to-top");
      if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 450);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var backToTop = document.querySelector(".back-to-top");
    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  });
}());
