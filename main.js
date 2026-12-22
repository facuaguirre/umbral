(function () {
  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  if (!form || !status) return;

  function showMessage(text, isError) {
    status.textContent = text;
    status.hidden = false;
    status.classList.toggle("is-error", Boolean(isError));
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var honeypot = form.querySelector('input[name="_gotcha"]');
    if (honeypot && honeypot.value.trim() !== "") {
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    var endpoint = form.getAttribute("action") || "";
    var button = form.querySelector('button[type="submit"]');

    if (button) {
      button.disabled = true;
      button.textContent = "Enviando…";
    }

    fetch(endpoint, {
      method: "POST",
      body: new FormData(form),
      headers: {
        Accept: "application/json",
      },
    })
      .then(function (response) {
        return response.json().catch(function () {
          return {};
        }).then(function (data) {
          if (!response.ok || data.success === "false" || data.success === false) {
            throw new Error(data.message || "Error de envío");
          }
          form.hidden = true;
          showMessage(
            "Consulta recibida. Un integrante senior de la práctica responderá a su correo dentro de las próximas 24 horas hábiles.",
            false
          );
        });
      })
      .catch(function () {
        showMessage(
          "No fue posible registrar la consulta en este momento. Intente nuevamente en unos minutos.",
          true
        );
        if (button) {
          button.disabled = false;
          button.textContent = "Solicitar contacto";
        }
      });
  });
})();
