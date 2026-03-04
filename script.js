document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".eb-nav-toggle");
  const navCenter = document.querySelector(".eb-nav-center");
  const dropdowns = document.querySelectorAll(".eb-nav-dropdown");
  const yearEl = document.getElementById("year");
  const authOverlay = document.getElementById("auth-overlay");
  const authTitle = document.getElementById("auth-title");
  const authSubtitle = document.getElementById("auth-subtitle");
  const authPanels = document.querySelectorAll("[data-auth-panel]");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const setAuthView = (view) => {
    if (!authPanels || !authTitle || !authSubtitle) return;
    authPanels.forEach((panel) => {
      if (panel.getAttribute("data-auth-panel") === view) {
        panel.classList.add("active");
      } else {
        panel.classList.remove("active");
      }
    });
    if (view === "login") {
      authTitle.textContent = "Login";
      authSubtitle.textContent = "Access your EventBridge account.";
    } else {
      authTitle.textContent = "Create Account";
      authSubtitle.textContent =
        "Start planning or accepting event bookings.";
    }
  };

  const openAuth = (view = "login") => {
    if (!authOverlay) return;
    authOverlay.classList.add("open");
    authOverlay.hidden = false;
    setAuthView(view);
  };

  const closeAuth = () => {
    if (!authOverlay) return;
    authOverlay.classList.remove("open");
    authOverlay.hidden = true;
  };

  if (navToggle && navCenter) {
    navToggle.addEventListener("click", () => {
      navToggle.classList.toggle("active");
      navCenter.classList.toggle("open");
    });
  }

  dropdowns.forEach((dropdown) => {
    const toggle = dropdown.querySelector(".eb-nav-dropdown-toggle");
    if (!toggle) return;

    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      dropdowns.forEach((d) => {
        if (d !== dropdown) d.classList.remove("open");
      });
      dropdown.classList.toggle("open");
    });
  });

  document.addEventListener("click", () => {
    dropdowns.forEach((d) => d.classList.remove("open"));
  });

  // Auth open triggers
  document.querySelectorAll("[data-auth='login']").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openAuth("login");
    });
  });

  document.querySelectorAll("[data-auth-switch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-auth-switch");
      if (target) setAuthView(target);
    });
  });

  document.querySelectorAll("[data-auth-close]").forEach((el) => {
    el.addEventListener("click", () => {
      closeAuth();
    });
  });

  // Open login popup on homepage load
  const isHome = document.body.classList.contains("eb-home");
  if (isHome && authOverlay) {
    setTimeout(() => openAuth("login"), 500);
  }
});

