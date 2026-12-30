(function () {
  "use strict";

  // 1. Mount the untouched Scroll Craft engine
  if (window.ScrollCraft && typeof window.ScrollCraft.mount === "function") {
    window.ScrollCraft.mount(document.body);
  }

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // 2. Act 1: Bespoke 3-Plane Dimensional Architectural Portal ("El Umbral")
  var portalHero = document.querySelector("[data-portal-hero]");
  var farPlane = document.querySelector("[data-portal-far]");
  var midCopy = document.querySelector("[data-portal-mid]");
  var nearPortal = document.querySelector("[data-portal-near]");
  var floorFade = document.querySelector("[data-portal-floor]");
  var siteBar = document.getElementById("siteBar");
  var darkBands = document.querySelectorAll("[data-dark-band]");

  var pointerX = 0;
  var pointerY = 0;
  var targetPX = 0;
  var targetPY = 0;
  var portalActive = true;

  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  if (!reduced && finePointer && portalHero) {
    window.addEventListener(
      "pointermove",
      function (e) {
        if (!portalActive) return;
        targetPX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        targetPY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      },
      { passive: true }
    );
  }

  function renderPortalFrame() {
    var vh = Math.max(1, window.innerHeight);

    // Sync adaptive top bar contrast over dark portal & dark war-room act
    if (siteBar) {
      var overDark = false;
      if (portalHero) {
        var hRect = portalHero.getBoundingClientRect();
        if (hRect.bottom > 74 && hRect.top <= 74) {
          var hp = clamp(-hRect.top / Math.max(1, hRect.height - vh), 0, 1);
          if (hp < 0.86) overDark = true;
        }
      }
      if (!overDark && darkBands.length) {
        for (var db = 0; db < darkBands.length; db++) {
          var dRect = darkBands[db].getBoundingClientRect();
          if (dRect.top <= 68 && dRect.bottom >= 68) {
            overDark = true;
            break;
          }
        }
      }
      siteBar.classList.toggle("is-dark", overDark);
    }

    if (!reduced && portalHero && farPlane && midCopy && nearPortal) {
      var rect = portalHero.getBoundingClientRect();
      var travel = Math.max(1, rect.height - vh);
      var p = clamp(-rect.top / travel, 0, 1);
      portalActive = rect.bottom > 0 && rect.top < vh;

      if (portalActive) {
        pointerX += (targetPX - pointerX) * 0.08;
        pointerY += (targetPY - pointerY) * 0.08;

        var isPhone = window.innerWidth <= 720;

        // Far sunlit hall approaches steadily
        var farScale = 1.01 + p * 0.14;
        var farX = pointerX * -7;
        var farY = pointerY * -4 - p * 18;
        farPlane.style.transform =
          "translate3d(" + farX.toFixed(2) + "px, " + farY.toFixed(2) + "px, 0) scale(" + farScale.toFixed(4) + ")";

        // Mid typography holds readable, then recedes gently as viewer steps inside
        var copyFadeStart = 0.34;
        var copyT = clamp((p - copyFadeStart) / (0.86 - copyFadeStart), 0, 1);
        var copyY = p * -34;
        var copyScale = 1 - copyT * 0.045;
        midCopy.style.transform =
          "translate3d(" + (pointerX * -2.5).toFixed(2) + "px, " + copyY.toFixed(2) + "px, 0) scale(" + copyScale.toFixed(4) + ")";
        midCopy.style.opacity = (1 - copyT * 0.96).toFixed(3);

        // Near concrete & travertine threshold pillars part past the viewer's shoulders
        var baseNearScale = isPhone ? 1.16 : 1.0;
        var nearGrowth = isPhone ? 0.52 : 0.68;
        var nearScale = baseNearScale + Math.pow(p, 1.18) * nearGrowth;
        var nearX = pointerX * 11;
        var nearY = pointerY * 6;
        var nearOpacity = p > 0.72 ? clamp(1 - (p - 0.72) / 0.26, 0, 1) : 1;
        nearPortal.style.transform =
          "translate3d(" + nearX.toFixed(2) + "px, " + nearY.toFixed(2) + "px, 0) scale(" + nearScale.toFixed(4) + ")";
        nearPortal.style.opacity = (isPhone ? nearOpacity * 0.88 : nearOpacity).toFixed(3);

        if (floorFade) {
          var floorAlpha = p > 0.58 ? clamp((p - 0.58) / 0.38, 0, 1) : 0;
          floorFade.style.opacity = floorAlpha.toFixed(3);
        }
      }
    }

    if (!reduced) {
      window.requestAnimationFrame(renderPortalFrame);
    }
  }

  renderPortalFrame();
  if (reduced) {
    window.addEventListener("scroll", renderPortalFrame, { passive: true });
  }

  // 3. Bespoke Signature Move: Synchronized Mandate Dossier across Pan Gallery & Desk
  var mandateMeta = {
    "Gestión del conflicto": {
      code: "Protocolo I · Crisis",
      scope:
        "Evaluación rápida de exposición pública, actores involucrados y margen de contención en las primeras horas.",
      placeholder:
        "Jurisdicción, naturaleza del conflicto y ventana temporal crítica.",
    },
    "Campañas electorales": {
      code: "Protocolo II · Electoral",
      scope:
        "Diagnóstico de distrito, opinión pública, diseño sobre boleta única y conducción política de campaña.",
      placeholder:
        "Distrito, categoría electoral y calendario de la contienda.",
    },
    "Estrategia empresarial": {
      code: "Protocolo III · Directorio",
      scope:
        "Lectura regulatoria, vínculo con actores institucionales y resguardo reputacional ante decisiones de negocio.",
      placeholder:
        "Sector de actividad, jurisdicción y decisión u operación en análisis.",
    },
    "Consulta institucional": {
      code: "Protocolo IV · Institucional",
      scope:
        "Primer intercambio reservado con integrantes senior para evaluar alcance y ausencia de conflictos de interés.",
      placeholder:
        "Jurisdicción, escenario actual y horizonte temporal de decisión.",
    },
  };

  var areaSelect = document.getElementById("area");
  var consultaInput = document.getElementById("consulta");
  var dossierCode = document.getElementById("dossierCode");
  var dossierTitle = document.getElementById("dossierTitle");
  var dossierScope = document.getElementById("dossierScope");
  var cards = document.querySelectorAll("[data-mandate-card]");
  var tabs = document.querySelectorAll("[data-tab-mandate]");

  function setMandate(name, shouldScroll) {
    var info = mandateMeta[name] || mandateMeta["Gestión del conflicto"];
    if (areaSelect && areaSelect.value !== name) {
      areaSelect.value = name;
    }
    if (dossierCode) dossierCode.textContent = info.code;
    if (dossierTitle) dossierTitle.textContent = name;
    if (dossierScope) dossierScope.textContent = info.scope;
    if (consultaInput) consultaInput.setAttribute("placeholder", info.placeholder);

    for (var i = 0; i < cards.length; i++) {
      var active = cards[i].getAttribute("data-mandate-card") === name;
      cards[i].classList.toggle("is-selected", active);
    }
    for (var j = 0; j < tabs.length; j++) {
      var pressed = tabs[j].getAttribute("data-tab-mandate") === name;
      tabs[j].setAttribute("aria-pressed", pressed ? "true" : "false");
    }

    if (shouldScroll) {
      var contactSection = document.getElementById("contacto");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
      }
    }
  }

  var pickButtons = document.querySelectorAll("[data-select-mandate]");
  for (var k = 0; k < pickButtons.length; k++) {
    pickButtons[k].addEventListener("click", function () {
      setMandate(this.getAttribute("data-select-mandate"), true);
    });
  }

  for (var m = 0; m < tabs.length; m++) {
    tabs[m].addEventListener("click", function () {
      setMandate(this.getAttribute("data-tab-mandate"), false);
    });
  }

  if (areaSelect) {
    areaSelect.addEventListener("change", function () {
      setMandate(areaSelect.value, false);
    });
  }

  // 3b. Conflict vs. Containment Interactive SVG Toggle
  var cdRoot = document.getElementById("conflictDiagram");
  var cdCaption = document.getElementById("cdCaption");
  var cdMessages = {
    chaos:
      "Sin conducción temprana, cada vocero improvisa y el conflicto salta a agenda pública en menos de 72 horas, multiplicando el costo político y reputacional.",
    umbral:
      "Con intervención en las primeras 24 horas: lectura fría, un solo vocero y coordinación entre frente legal, mediático y territorial para contener el daño.",
    compare:
      "La diferencia entre una crisis controlable y un daño estructural suele definirse en las primeras 24 horas: lectura fría, un solo vocero y alineación entre escenario legal, mediático y territorial.",
  };
  if (cdRoot) {
    var cdBtns = cdRoot.querySelectorAll("[data-cd-mode]");
    for (var n = 0; n < cdBtns.length; n++) {
      cdBtns[n].addEventListener("click", function () {
        var mode = this.getAttribute("data-cd-mode");
        cdRoot.setAttribute("data-mode", mode);
        for (var q = 0; q < cdBtns.length; q++) {
          var active = cdBtns[q] === this;
          cdBtns[q].classList.toggle("is-active", active);
          cdBtns[q].setAttribute("aria-pressed", active ? "true" : "false");
        }
        if (cdCaption && cdMessages[mode]) {
          cdCaption.textContent = cdMessages[mode];
        }
      });
    }
  }

  // 3c. Interactive Actor Map (Chaos -> Hub-and-Spoke)
  var amRoot = document.getElementById("actorMapRoot");
  if (amRoot) {
    var amStateKicker = document.getElementById("amStateKicker");
    var amStateTitle = document.getElementById("amStateTitle");
    var amStateBody = document.getElementById("amStateBody");
    var amActorName = document.getElementById("amActorName");
    var amActorDesc = document.getElementById("amActorDesc");
    var amPos = {
      chaos: {
        prensa: [125, 88], regulador: [540, 108], directorio: [290, 138],
        gremios: [600, 275], contraparte: [495, 355], opinion: [180, 335], territorio: [125, 215],
      },
      hub: {
        prensa: [360, 74], regulador: [514, 146], gremios: [528, 294],
        contraparte: [452, 386], opinion: [246, 386], territorio: [182, 282], directorio: [206, 132],
      },
    };
    var amActors = {
      prensa: { name: "Prensa / Medios", chaos: "Filtraciones paralelas y voceros improvisados generan titulares contradictorios que sostienen el tema en agenda durante días.", hub: "Un solo vocero autorizado y hechos verificables reducen la especulación y permiten cerrar el ciclo de noticias." },
      regulador: { name: "Regulador", chaos: "Exposiciones públicas reactivas endurecen la postura oficial antes de presentar argumentos técnicos.", hub: "Canal técnico reservado y documentación consistente alinean la defensa institucional con el resto de la estrategia." },
      directorio: { name: "Directorio / Conducción", chaos: "Presión interna por responder rápido sin diagnóstico completo ni evaluación de impacto secundario.", hub: "Mesa única de decisión con escenarios comparados, tiempos claros y protocolo de reserva." },
      gremios: { name: "Gremio / Sector", chaos: "Escalada de comunicados públicos cuando no existe un interlocutor reconocido con mandato real.", hub: "Interlocución directa y ordenada que separa el conflicto real del ruido mediático." },
      contraparte: { name: "Contraparte", chaos: "Capitaliza cada desmentida tardía o contradicción interna para imponer el marco de la disputa.", hub: "Encuentra una posición firme, coherente y sin fisuras que encarece seguir escalando." },
      opinion: { name: "Opinión Pública", chaos: "Percibe desorden, improvisación o encubrimiento, ampliando el desgaste reputacional en redes.", hub: "Recibe mensajes breves, consistentes y verificables que descomprimen la conversación." },
      territorio: { name: "Territorio / Localidades", chaos: "Referentes locales reciben información tarde por terceros y se desalinean del mensaje central.", hub: "Bajada coordinada y simultánea en los departamentos y corredores clave de Santa Fe." },
    };
    var amMode = "chaos";
    var amActor = "prensa";
    function syncActorMap() {
      amRoot.setAttribute("data-mode", amMode);
      Object.keys(amPos[amMode]).forEach(function (id) {
        var n = amRoot.querySelector('.am-node[data-am-actor="' + id + '"]');
        if (n) n.style.transform = "translate(" + amPos[amMode][id][0] + "px, " + amPos[amMode][id][1] + "px)";
      });
      if (amMode === "chaos") {
        amStateKicker.textContent = "Sin conducción · 11 cruces activos";
        amStateTitle.textContent = "Mensajes cruzados y pérdida de control";
        amStateBody.textContent = "Cada área responde por su cuenta. La prensa recoge contradicciones internas, la contraparte capitaliza las fisuras y el conflicto escala más rápido que la capacidad de decisión.";
      } else {
        amStateKicker.textContent = "Con Umbral · Arquitectura Hub-and-Spoke";
        amStateTitle.textContent = "Un núcleo decisor y canales ordenados";
        amStateBody.textContent = "La conducción se centraliza en una mesa única con mensajes adaptados a cada actor, tiempos controlados y cero contradicciones entre frente legal, mediático y territorial.";
      }
      amActorName.textContent = amActors[amActor].name;
      amActorDesc.textContent = amActors[amActor][amMode];
    }
    var amBtns = document.querySelectorAll("[data-am-mode]");
    for (var ab = 0; ab < amBtns.length; ab++) {
      amBtns[ab].addEventListener("click", function () {
        amMode = this.getAttribute("data-am-mode");
        for (var j = 0; j < amBtns.length; j++) {
          var act = amBtns[j] === this;
          amBtns[j].classList.toggle("is-active", act);
          amBtns[j].setAttribute("aria-pressed", act ? "true" : "false");
        }
        syncActorMap();
      });
    }
    var amNodes = amRoot.querySelectorAll(".am-node");
    for (var an = 0; an < amNodes.length; an++) {
      amNodes[an].addEventListener("click", function () {
        amActor = this.getAttribute("data-am-actor");
        for (var x = 0; x < amNodes.length; x++) amNodes[x].classList.toggle("is-selected", amNodes[x] === this);
        syncActorMap();
      });
    }
    syncActorMap();
  }

  // 4. Confidential AJAX Web3Forms delivery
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
    var botcheck = form.querySelector('input[name="botcheck"]');
    if (botcheck && botcheck.checked) {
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
          button.textContent = "Solicitar contacto reservado";
        }
      });
  });
})();
