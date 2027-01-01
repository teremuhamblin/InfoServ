/* InfoServ 1.8 – script principal */
(function () {
  "use strict";

  /* 1. Animations au défilement (AOS, durée 800 ms) */
  function initAOS() {
    if (typeof AOS === "undefined") return;
    var reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    AOS.init({
      duration: 800,
      once: true,
      offset: 80,
      disable: reduit
    });
  }

  /* 2. Menu mobile (checkbox CSS) : fermeture après clic, Échap et passage en desktop */
  function initMenu() {
    var toggle = document.getElementById("menu-toggle");
    var menu = document.querySelector(".menu");
    if (!toggle || !menu) return;

    var fermer = function () { toggle.checked = false; };

    menu.querySelectorAll("a").forEach(function (lien) {
      lien.addEventListener("click", function () {
        var parent = lien.parentElement;
        var estParentDeSousMenu = parent.classList.contains("has-sub") &&
                                  lien.getAttribute("href") === "#";
        if (!estParentDeSousMenu) fermer();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") fermer();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) fermer();
    });

    document.addEventListener("click", function (e) {
      if (toggle.checked && !e.target.closest(".header")) fermer();
    });
  }

  /* 3. Sous-menus : ouverture au toucher sur mobile et accessibilité clavier */
  function initSousMenus() {
    document.querySelectorAll(".has-sub").forEach(function (item) {
      var lien = item.querySelector(":scope > a");
      if (!lien) return;
      lien.setAttribute("aria-haspopup", "true");
      lien.setAttribute("aria-expanded", "false");

      lien.addEventListener("click", function (e) {
        if (window.innerWidth <= 900 && lien.getAttribute("href") === "#") {
          e.preventDefault();
          var ouvert = item.classList.toggle("ouvert");
          lien.setAttribute("aria-expanded", String(ouvert));
        }
      });

      item.addEventListener("focusin", function () {
        lien.setAttribute("aria-expanded", "true");
      });
      item.addEventListener("focusout", function (e) {
        if (!item.contains(e.relatedTarget)) {
          lien.setAttribute("aria-expanded", "false");
        }
      });
    });
  }

  /* 4. Liens externes sécurisés */
  function securiserLiensExternes() {
    document.querySelectorAll('a[href^="http"]').forEach(function (a) {
      if (a.hostname !== window.location.hostname) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
      }
    });
  }

  /* 5. Année du copyright mise à jour automatiquement */
  function majAnnee() {
    document.querySelectorAll(".annee").forEach(function (el) {
      el.textContent = new Date().getFullYear();
    });
  }

  /* 6. Lien actif dans le menu selon la page courante */
  function lienActif() {
    var page = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".menu a[href]").forEach(function (a) {
      if (a.getAttribute("href") === page) {
        a.classList.add("actif");
        a.setAttribute("aria-current", "page");
      }
    });
  }

  /* 7. Bouton « retour en haut » créé dynamiquement */
  function boutonHaut() {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn-haut";
    btn.setAttribute("aria-label", "Retour en haut de page");
    btn.textContent = "\u2191";
    btn.hidden = true;
    document.body.appendChild(btn);

    window.addEventListener("scroll", function () {
      btn.hidden = window.scrollY < 600;
    }, { passive: true });

    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  initAOS();
  initMenu();
  initSousMenus();
  securiserLiensExternes();
  majAnnee();
  lienActif();
  boutonHaut();
})();


/* ✨ v2.0.0 — images de secours, contact GitHub, version */
(function () {
  "use strict";
  var secours = "docs/assets/banner.svg";
  document.querySelectorAll("img").forEach(function (img) {
    img.loading = img.loading || "lazy";
    img.decoding = "async";
    img.addEventListener("error", function () {
      if (!img.src.endsWith(secours)) img.src = secours;
    }, { once: true });
    if (img.complete && img.naturalWidth === 0) img.src = secours;
  });
  var icone = document.querySelector('link[rel="icon"]');
  if (icone && icone.href.includes("/images/")) icone.href = secours;
  var form = document.querySelector(".contact-form");
  if (form) form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var titre = "📩 Contact — " + String(data.get("objet") || "Demande");
    var corps = "Nom : " + String(data.get("nom") || "") + "\n\n" + String(data.get("message") || "");
    var url = "https://github.com/teremuhamblin/InfoServ/issues/new?title=" + encodeURIComponent(titre) + "&body=" + encodeURIComponent(corps);
    window.open(url, "_blank", "noopener,noreferrer");
  });
  document.documentElement.dataset.version = "2.0.0";
})();
