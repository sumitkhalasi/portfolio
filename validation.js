(function () {
  "use strict";
  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("contact-form");
    if (!form) return;
    var status = document.getElementById("form-status");
    var fields = ["name", "email", "subject", "message"];

    function setError(field, message) {
      var input = form.elements[field];
      var error = document.getElementById(field + "-error");
      input.setAttribute("aria-invalid", message ? "true" : "false");
      error.textContent = message;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var valid = true;
      fields.forEach(function (field) {
        var input = form.elements[field];
        var value = input.value.trim();
        var message = "";
        if (!value) {
          message = "Please enter your " + (field === "name" ? "name" : field) + ".";
        } else if (field === "name" && value.length < 2) {
          message = "Name must be at least 2 characters.";
        } else if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          message = "Enter a valid email address.";
        } else if (field === "subject" && value.length < 3) {
          message = "Subject must be at least 3 characters.";
        } else if (field === "message" && value.length < 10) {
          message = "Message must be at least 10 characters.";
        }
        setError(field, message);
        if (message) valid = false;
      });

      status.className = "form-status";
      if (!valid) {
        status.textContent = "Please correct the highlighted fields. Your message has not been sent.";
        status.classList.add("error");
        var firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      if (form.elements.website.value.trim()) {
        status.textContent = "The submission could not be accepted.";
        status.classList.add("error");
        return;
      }
      status.textContent = "Your message looks valid, but this website has no sending service configured. Nothing was sent or stored.";
      status.classList.add("success");
    });

    fields.forEach(function (field) {
      form.elements[field].addEventListener("input", function () {
        if (form.elements[field].getAttribute("aria-invalid") === "true") setError(field, "");
      });
    });
  });
}());
