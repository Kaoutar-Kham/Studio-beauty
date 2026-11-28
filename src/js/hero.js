export function initHero() {
  const heroSection = document.querySelector("#hero");
  if (!heroSection) return;

  if (!document.querySelector("#katryna-hero-tresse-styles")) {
    const style = document.createElement("style");
    style.id = "katryna-hero-tresse-styles";
    style.textContent = `
      @keyframes katrynaHeroLetterOutlineFill {
        0% {
          color: transparent;
          -webkit-text-stroke: 1.1px currentColor;
          opacity: 0.45;
          transform: translate3d(0, 8px, 0);
        }
        55% {
          color: transparent;
          -webkit-text-stroke: 1.1px currentColor;
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
        100% {
          color: var(--kat-fill-color, currentColor);
          -webkit-text-stroke: 0px transparent;
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
      }

      @keyframes katrynaHeroBgZoom {
        0%, 100% {
          transform: scale(1);
        }
        50% {
          transform: scale(1.04);
        }
      }

      .kat-letter-outline-fill {
        display: inline-block;
        color: transparent;
        -webkit-text-stroke: 1.1px var(--kat-fill-color, currentColor);
        animation: katrynaHeroLetterOutlineFill 0.72s cubic-bezier(0.22, 1, 0.36, 1) var(--kat-char-delay, 0s) both;
        will-change: color, opacity, transform;
      }

      .kat-word-group {
        display: inline-block;
        white-space: nowrap;
      }

      .katryna-hero-bg-img {
        animation: katrynaHeroBgZoom 16s ease-in-out infinite;
        will-change: transform;
      }

      /* SHINE SWEEP + FILL HOVER ON HERO BUTTONS */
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

      .kat-shine-btn--ghost {
        background-color: rgba(217, 166, 166, 0.25);
        color: #f8f1ed;
        border-color: rgba(217, 166, 166, 0.78);
        backdrop-filter: blur(4px);
      }

      @media (prefers-reduced-motion: reduce) {
        .kat-letter-outline-fill,
        .katryna-hero-bg-img,
        .kat-shine-btn,
        .kat-shine-btn::before,
        .kat-shine-btn::after {
          animation: none !important;
          color: var(--kat-fill-color, currentColor) !important;
          -webkit-text-stroke: 0px transparent !important;
          transform: none !important;
          opacity: 1 !important;
          transition: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  let charCursor = 0;

  const renderOutlineToFillText = (
    text,
    startSec = 0.05,
    stepSec = 0.018,
    fillColor = "#f8f1ed",
    wordExtraClass = "",
  ) =>
    text
      .trim()
      .split(/\s+/)
      .map((word) => {
        const lettersHtml = Array.from(word)
          .map((ch) => {
            const delay = (startSec + charCursor * stepSec).toFixed(3);
            charCursor += 1;
            return `<span class="kat-letter-outline-fill" style="--kat-char-delay: ${delay}s; --kat-fill-color: ${fillColor};">${ch}</span>`;
          })
          .join("");

        return `<span class="kat-word-group ${wordExtraClass}">${lettersHtml}</span>`;
      })
      .join(" ");

  const eyebrowHtml = renderOutlineToFillText(
    "Bienvenue chez Katryna Studio",
    0.05,
    0.014,
    "#f8f1ed",
  );

  const h1Before = renderOutlineToFillText("Révélez", 0.22, 0.022, "#f8f1ed");
  const h1Accent = renderOutlineToFillText(
    "Votre Beauté",
    0.34,
    0.022,
    "#d9a6a6",
    "italic font-normal",
  );
  const h1After = renderOutlineToFillText("Naturelle.", 0.52, 0.022, "#f8f1ed");

  const descHtml = renderOutlineToFillText(
    "Offrez-vous un instant de douceur et d'élégance. Découvrez nos prestations beauté réalisées avec passion et délicatesse, pour sublimer votre charme et révéler toute votre féminité.",
    0.72,
    0.008,
    "#f8f1ed",
  );

  heroSection.className =
    "relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-brown pt-20";

  heroSection.innerHTML = `
    <!-- FULL HERO BACKGROUND IMAGE -->
    <img
      id="katryna-hero-bg"
      src="/images/hero/hero.png"
      alt="Katryna Studio Beauty - Révélez Votre Beauté Naturelle"
      class="katryna-hero-bg-img absolute inset-0 w-full h-full object-cover object-center z-0"
      loading="eager"
    />

    <!-- SOFT GRADIENT SCRIM FOR READABILITY -->
    <div
      class="absolute inset-0 z-10 bg-gradient-to-b from-brown/45 via-burgundy/40 to-brown/65"
      aria-hidden="true"
    ></div>

    <!-- TEXT OVER FULL HERO BACKGROUND -->
    <div class="relative z-20 w-full max-w-5xl mx-auto px-6 lg:px-14 py-16 text-center">
      <p
        class="font-body text-[11px] sm:text-xs uppercase tracking-[0.32em] text-cream/95 font-medium mb-4"
      >
        ${eyebrowHtml}
      </p>

      <h1
        class="font-heading text-5xl sm:text-6xl lg:text-[82px] font-normal leading-[1.03] tracking-tight text-cream drop-shadow-[0_4px_24px_rgba(74,48,45,0.45)]"
      >
        ${h1Before} ${h1Accent} ${h1After}
      </h1>

      <p
        class="mt-5 font-body text-sm sm:text-base text-cream/95 max-w-2xl mx-auto leading-relaxed drop-shadow-[0_2px_12px_rgba(74,48,45,0.5)]"
      >
        ${descHtml}
      </p>

      <div
        class="mt-8 flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href="#reservation"
          data-nav-link
          style="padding: 14px 36px;"
          class="kat-shine-btn inline-flex items-center justify-center rounded-full font-body text-xs uppercase tracking-[0.2em] font-semibold shadow-lg"
        >
          Réserver
        </a>

        <a
          href="#services"
          data-nav-link
          class="kat-shine-btn kat-shine-btn--ghost inline-flex items-center justify-center px-7 py-3.5 rounded-full font-body text-xs uppercase tracking-[0.2em] font-semibold"
        >
          Découvrir nos prestations
        </a>
      </div>
    </div>
  `;

  const heroImg = heroSection.querySelector("#katryna-hero-bg");
  if (heroImg instanceof HTMLImageElement) {
    const fallbackSources = [
      "/images/hero.png",
      "/images/hero/hero.jpg",
      "/images/hero/hero.webp",
      "/images/hero/hero-beauty.jpg",
      "/images/hero/hero-beauty.png",
    ];
    let fallbackIndex = 0;

    heroImg.addEventListener("error", () => {
      if (fallbackIndex < fallbackSources.length) {
        heroImg.src = fallbackSources[fallbackIndex++];
      }
    });
  }

  heroSection.querySelectorAll("[data-nav-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (targetId && targetId.startsWith("#")) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });
}
