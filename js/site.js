(function () {
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var ACCESS_KEY = "45fca848-d7bc-41ca-9063-5ca21fef8d7b";
  var forms = document.querySelectorAll("[data-quote-form]");

  forms.forEach(function (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var status = form.querySelector("[data-form-status]");
      var submit = form.querySelector("[type=submit]");
      var name = (form.elements.namedItem("name").value || "").trim();
      var phone = (form.elements.phone.value || "").trim();
      var email = (form.elements.email.value || "").trim();
      var service = form.elements.service.value;
      var details = (form.elements.details.value || "").trim();
      var botcheck = form.elements.botcheck && form.elements.botcheck.checked;

      function show(message, kind) {
        if (!status) return;
        status.hidden = false;
        status.textContent = message;
        status.className = "form-status " + kind;
      }

      if (botcheck) {
        show("Thanks. We will be in touch.", "ok");
        return;
      }
      if (!name) {
        show("Please enter your name.", "error");
        return;
      }
      if (!phone && !email) {
        show("Please enter a phone number or an email address.", "error");
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        show("Please enter a valid email address.", "error");
        return;
      }
      if (!details) {
        show("Please add a few details about the job and the postcode area.", "error");
        return;
      }

      submit.disabled = true;
      submit.textContent = "Sending…";

      var payload = new FormData();
      payload.append("access_key", ACCESS_KEY);
      payload.append("subject", "New quote request from A2B Solutions website");
      payload.append("from_name", "A2B Solutions website");
      payload.append("name", name);
      payload.append("phone", phone || "Not provided");
      payload.append("email", email || "Not provided");
      payload.append("service", service || "Not specified");
      payload.append("message", details);

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: payload
      })
        .then(function (response) {
          return response.json().then(function (data) {
            return { ok: response.ok && data && data.success, data: data };
          });
        })
        .then(function (result) {
          if (!result.ok) {
            throw new Error("submit failed");
          }
          form.reset();
          show("Thank you. Your quote request has been sent. We will get back to you shortly.", "ok");
        })
        .catch(function () {
          show("There was a problem sending the form. Please call 07403 289118 or email info@a2bsolution.org.", "error");
        })
        .finally(function () {
          submit.disabled = false;
          submit.textContent = "Send quote request";
        });
    });
  });
})();
