/* EREZI STUDIO — interactions de la page d’accueil. */
(() => {
  "use strict";

  // 01 — NAVIGATION RESPONSIVE : ouverture, fermeture et clavier.
  const body = document.body;
  const menuButton = document.getElementById("menu-toggle");
  const nav = document.getElementById("site-nav");

  function closeMenu() {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Ouvrir le menu");
    nav.classList.remove("is-open");
    body.classList.remove("menu-open");
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
      nav.classList.toggle("is-open", isOpen);
      body.classList.toggle("menu-open", isOpen);
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) closeMenu();
    });
  }

  // 02 — PRÉSÉLECTION DU SERVICE : seuls les liens graphique et web préremplissent le formulaire. Le lien Branding laisse le visiteur choisir son besoin.
  document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
      const serviceSelect = document.getElementById("service");
      if (serviceSelect) serviceSelect.value = link.dataset.service;
    });
  });

  // 03 — ANNÉE AUTOMATIQUE : évite de modifier le copyright chaque année.
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  // 04 — FORMULAIRE DE CONTACT : validation et envoi asynchrone via Formspree.
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const submitButton = document.getElementById("submit-btn");

  function showStatus(message, type) {
    if (!status) return;
    status.textContent = message;
    status.className = `form-status is-visible ${type || ""}`;
  }

  if (form && status && submitButton) {
    form.addEventListener("submit", async event => {
      event.preventDefault();
      status.className = "form-status";

      const invalidField = form.querySelector(":invalid");
      if (invalidField) {
        invalidField.focus();
        invalidField.setAttribute("aria-invalid", "true");
        showStatus("Veuillez vérifier les champs obligatoires.", "is-error");
        return;
      }

      const originalLabel = submitButton.innerHTML;
      submitButton.disabled = true;
      submitButton.setAttribute("aria-busy", "true");
      submitButton.textContent = "Envoi en cours…";

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });

        if (!response.ok) throw new Error("Échec de l’envoi");
        form.reset();
        showStatus("Merci pour votre message. Votre demande a bien été transmise.", "is-success");
      } catch (error) {
        showStatus("L’envoi n’a pas abouti. Vous pouvez nous écrire directement à contact.erezistudio@gmail.com ou nous contacter sur WhatsApp.", "is-error");
      } finally {
        submitButton.disabled = false;
        submitButton.removeAttribute("aria-busy");
        submitButton.innerHTML = originalLabel;
      }
    });

    form.querySelectorAll("input, select, textarea").forEach(field => {
      field.addEventListener("input", () => {
        if (field.checkValidity()) field.removeAttribute("aria-invalid");
      });
    });
  }
})();
