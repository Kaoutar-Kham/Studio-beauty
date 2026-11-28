export function initNavbar() {
  const navbar = document.querySelector("#navbar");
  if (!navbar) return;

  if (!document.querySelector("#katryna-navbar-shine-styles")) {
    const style = document.createElement("style");
    style.id = "katryna-navbar-shine-styles";
    style.textContent = `
      .kat-shine-btn {
        position: relative;
        overflow: hidden;
        isolation: isolate;
        background-color: #d9a6a6;
        color: #4a1c24;
        border: 1px solid rgba(197, 164, 109, 0.75);
        transform: translate3d(0, 0, 0);
        transition:
          color 0.35s cubic-bezier(0.22, 1, 0.36, 1),
          border-color 0.35s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .kat-shine-btn::before {
        content: "";
        position: absolute;
        inset: 0;
        background-color: #b8757d;
        transform: translate3d(0, 100%, 0);
        transition: transform 0.42s cubic-bezier(0.22, 1, 0.36, 1);
        z-index: -2;
      }

      .kat-shine-btn::after {
        content: "";
        position: absolute;
        top: -25%;
        left: -135%;
        width: 68%;
        height: 150%;
        background: linear-gradient(
          90deg,
          rgba(248, 241, 237, 0) 0%,
          rgba(248, 241, 237, 0.55) 50%,
          rgba(248, 241, 237, 0) 100%
        );
        transform: skewX(-22deg) translate3d(0, 0, 0);
        transition: left 0.68s cubic-bezier(0.22, 1, 0.36, 1);
        z-index: -1;
        pointer-events: none;
      }

      .kat-shine-btn:hover,
      .kat-shine-btn:focus-visible {
        color: #f8f1ed;
        border-color: rgba(197, 164, 109, 0.95);
        transform: translate3d(0, -2px, 0);
        box-shadow: 0 12px 24px -12px rgba(74, 28, 36, 0.5);
      }

      .kat-shine-btn:hover::before,
      .kat-shine-btn:focus-visible::before {
        transform: translate3d(0, 0, 0);
      }

      .kat-shine-btn:hover::after,
      .kat-shine-btn:focus-visible::after {
        left: 155%;
      }

      .kat-shine-btn--nav {
        background-color: #4a1c24;
        color: #ffffff;
        border-color: rgba(197, 164, 109, 0.65);
      }

      @media (prefers-reduced-motion: reduce) {
        .kat-shine-btn,
        .kat-shine-btn::before,
        .kat-shine-btn::after {
          animation: none !important;
          transform: none !important;
          transition: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // Sticky glassmorphism header with smooth scroll transition
  navbar.className =
    "fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-cream/85 backdrop-blur-md border-b border-burgundy/10";

  navbar.innerHTML = `
    <div class="container mx-auto px-6 lg:px-12 flex items-center justify-between py-4 transition-all duration-300" id="navbar-inner">

   <!-- LOGO + BRAND -->
      <a href="#hero" data-nav-link class="flex items-center gap-3.5 shrink-0 group">
        <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden shrink-0 border border-gold/45 shadow-xs transition-transform duration-300 group-hover:scale-105">
          <img
            src="/images/logo/logo.png"
            alt="Katryna Studio Beauty Logo"
            class="w-full h-full object-cover rounded-full"
          />
        </div>

        <div class="flex flex-col leading-none">
          <span class="font-heading text-2xl md:text-[26px] text-burgundy tracking-[0.05em] transition-colors duration-300 group-hover:text-rose">
            Katryna
          </span>
          <span class="font-body text-[9px] text-gold tracking-[0.28em] uppercase mt-1 font-medium">
            Studio Beauty
          </span>
        </div>
      </a>

      <!-- DESKTOP NAVIGATION -->
      <nav aria-label="Main navigation" class="hidden md:flex items-center gap-10">
        <a href="#hero" data-nav-link class="relative py-1 text-[13px] uppercase tracking-[0.15em] font-medium text-burgundy/85 hover:text-burgundy transition-colors duration-300 group">
          Accueil
          <span class="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold transition-all duration-300 group-hover:w-full"></span>
        </a>

        <a href="#about" data-nav-link class="relative py-1 text-[13px] uppercase tracking-[0.15em] font-medium text-burgundy/85 hover:text-burgundy transition-colors duration-300 group">
          À propos
          <span class="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold transition-all duration-300 group-hover:w-full"></span>
        </a>

        <a href="#services" data-nav-link class="relative py-1 text-[13px] uppercase tracking-[0.15em] font-medium text-burgundy/85 hover:text-burgundy transition-colors duration-300 group">
          Services
          <span class="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gold transition-all duration-300 group-hover:w-full"></span>
        </a>

        <!-- CLEAN CENTERED CTA BUTTON -->
        <a
          href="#reservation"
          data-nav-link
          style="color: #ffffff; padding: 12px 32px;"
          class="kat-shine-btn kat-shine-btn--nav inline-flex items-center justify-center !text-white rounded-full text-[13px] uppercase tracking-[0.18em] font-semibold shadow-sm"
        >
          Réserver
        </a>
      </nav>

      <!-- MOBILE MENU BUTTON -->
      <button
        id="menu-toggle"
        class="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-burgundy/15 text-burgundy hover:bg-burgundy hover:text-white transition-colors duration-300 focus:outline-none"
        aria-label="Open menu"
        aria-expanded="false"
        aria-controls="mobile-menu"
        type="button"
      >
        <span id="menu-icon" class="text-lg leading-none">☰</span>
      </button>

    </div>

    <!-- MOBILE NAVIGATION -->
    <div
      id="mobile-menu"
      class="hidden md:hidden bg-cream/95 backdrop-blur-lg border-t border-burgundy/10 px-6 py-8 shadow-xl"
    >
      <nav aria-label="Mobile navigation" class="flex flex-col items-center gap-6 text-center">
        <a href="#hero" data-nav-link class="text-sm uppercase tracking-[0.2em] font-medium text-burgundy hover:text-gold transition-colors">
          Accueil
        </a>
        <a href="#about" data-nav-link class="text-sm uppercase tracking-[0.2em] font-medium text-burgundy hover:text-gold transition-colors">
          À propos
        </a>
        <a href="#services" data-nav-link class="text-sm uppercase tracking-[0.2em] font-medium text-burgundy hover:text-gold transition-colors">
          Services
        </a>

        <div class="w-12 h-[1px] bg-gold/40 my-1"></div>

        <a
          href="#reservation"
          data-nav-link
          style="color: #ffffff; padding: 14px 36px;"
          class="kat-shine-btn kat-shine-btn--nav w-full max-w-xs inline-flex items-center justify-center !text-white rounded-full text-xs uppercase tracking-[0.2em] font-semibold shadow-md"
        >
          Réserver un soin
        </a>
      </nav>
    </div>
  `;

  // Shrink navbar padding and add shadow on scroll
  const navbarInner = navbar.querySelector("#navbar-inner");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 30) {
      navbar.classList.add("shadow-sm", "bg-cream/95");
      navbar.classList.remove("bg-cream/85");
      navbarInner?.classList.replace("py-4", "py-2.5");
    } else {
      navbar.classList.remove("shadow-sm", "bg-cream/95");
      navbar.classList.add("bg-cream/85");
      navbarInner?.classList.replace("py-2.5", "py-4");
    }
  });

  // Mobile menu toggle logic
  const menuToggle = navbar.querySelector("#menu-toggle");
  const menuIcon = navbar.querySelector("#menu-icon");
  const mobileMenu = navbar.querySelector("#mobile-menu");

  const closeMenu = () => {
    mobileMenu?.classList.add("hidden");
    if (menuIcon) menuIcon.textContent = "☰";
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open menu");
  };

  menuToggle?.addEventListener("click", () => {
    if (!mobileMenu) return;
    const isHidden = mobileMenu.classList.toggle("hidden");
    menuToggle.setAttribute("aria-expanded", String(!isHidden));
    menuToggle.setAttribute(
      "aria-label",
      isHidden ? "Open menu" : "Close menu",
    );
    if (menuIcon) menuIcon.textContent = isHidden ? "☰" : "✕";
  });

  // Smooth scroll to target section and close mobile menu
  navbar.querySelectorAll("[data-nav-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
      closeMenu();
    });
  });

  // Automatically close mobile menu on desktop resize
  window.addEventListener("resize", () => {
    if (
      window.innerWidth >= 768 &&
      mobileMenu &&
      !mobileMenu.classList.contains("hidden")
    ) {
      closeMenu();
    }
  });
}
