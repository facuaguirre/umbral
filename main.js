(function () {
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var progressBar = document.getElementById("progressBar");
  var siteHeader = document.getElementById("siteHeader");
  var heroCopy = document.querySelector("[data-hero-copy]");
  var plateFrame = document.querySelector("[data-plate-frame]");
  var plateImg = document.querySelector("[data-plate-img]");
  var thresholdFrame = document.querySelector("[data-threshold-frame]");
  var thresholdImg = document.querySelector("[data-threshold-img]");

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  var ticking = false;

  function updateScroll() {
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var vh = window.innerHeight || 1;
    var maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    var isDesktop = window.innerWidth >= 900;

    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 24);
    }

    if (progressBar && !reduced) {
      var progress = clamp(scrollY / maxScroll, 0, 1);
      progressBar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    }

    if (!reduced && isDesktop) {
      // Act 1: subtle optical drift on hero copy as visitor leaves the fold
      if (heroCopy && scrollY < vh * 1.1) {
        var heroT = clamp(scrollY / (vh * 0.72), 0, 1);
        heroCopy.style.transform = "translate3d(0, " + (heroT * 28).toFixed(2) + "px, 0)";
        heroCopy.style.opacity = (1 - heroT * 0.28).toFixed(3);
      }

      // Act 2: quiet pull-focus parallax on the editorial table plate
      if (plateFrame && plateImg) {
        var pRect = plateFrame.getBoundingClientRect();
        if (pRect.bottom > -80 && pRect.top < vh + 80) {
          var pProgress = clamp((vh - pRect.top) / (vh + pRect.height), 0, 1);
          var pOffset = (pProgress - 0.5) * -28;
          var pScale = 1.07 - easeOutCubic(clamp(pProgress * 1.15, 0, 1)) * 0.04;
          plateImg.style.transform =
            "translate3d(0, " + pOffset.toFixed(2) + "px, 0) scale(" + pScale.toFixed(4) + ")";
        }
      }

      // Act 5 (Peak — "Umbral"): architectural threshold aperture opens cleanly on scroll
      if (thresholdFrame && thresholdImg) {
        var tRect = thresholdFrame.getBoundingClientRect();
        if (tRect.bottom > -80 && tRect.top < vh + 80) {
          var tProgress = clamp((vh * 0.92 - tRect.top) / (vh * 0.68), 0, 1);
          var eased = easeOutCubic(tProgress);
          var insetSide = (1 - eased) * 7.5;
          var tOffset = (1 - eased) * 18;
          var tScale = 1.06 - eased * 0.06;
          thresholdFrame.style.clipPath =
            "inset(0 " + insetSide.toFixed(2) + "% 0 " + insetSide.toFixed(2) + "%)";
          thresholdImg.style.transform =
            "translate3d(0, " + tOffset.toFixed(2) + "px, 0) scale(" + tScale.toFixed(4) + ")";
        }
      }
    } else if (thresholdFrame && thresholdImg) {
      thresholdFrame.style.clipPath = "inset(0 0% 0 0%)";
      thresholdImg.style.transform = "none";
      if (heroCopy) {
        heroCopy.style.transform = "none";
        heroCopy.style.opacity = "1";
      }
      if (plateImg) {
        plateImg.style.transform = "none";
      }
    }

    ticking = false;
  }

  function requestUpdate() {
    if (!ticking) {
      window.requestAnimationFrame(updateScroll);
      ticking = true;
    }
  }

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  updateScroll();

  // Confidential AJAX contact form (FormSubmit)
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
        return response
          .json()
          .catch(function () {
            return {};
          })
          .then(function (data) {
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
