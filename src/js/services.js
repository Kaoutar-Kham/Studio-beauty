export function initServices() {
  const servicesSection = document.querySelector("#services");
  if (!(servicesSection instanceof HTMLElement)) return;

  if (!document.querySelector("#katryna-services-silk-styles")) {
    const style = document.createElement("style");
    style.id = "katryna-services-silk-styles";
    style.textContent = `
      @keyframes katServParticleGather {
        0% {
          opacity: 0;
          transform: translate3d(var(--kat-spx, 0px), var(--kat-spy, 0px), 0) scale(0.45);
        }
        55% {
          opacity: 0.9;
        }
        100% {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }
      }

      @keyframes katServShimmerSweep {
        0% {
          transform: translate3d(-135%, 0, 0) skewX(-20deg);
          opacity: 0;
        }
        20% {
          opacity: 0.92;
        }
        80% {
          opacity: 0.92;
        }
        100% {
          transform: translate3d(250%, 0, 0) skewX(-20deg);
          opacity: 0;
        }
      }

      @keyframes katServTinySpark {
        0%, 100% {
          opacity: 0.35;
          transform: scale(0.85);
        }
        50% {
          opacity: 0.95;
          transform: scale(1.15);
        }
      }

      .kat-serv-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 2;
      }

      .kat-serv-title-shell {
        position: relative;
        display: inline-block;
        overflow: hidden;
        padding: 0.1em 0.3em;
      }

      .kat-serv-particle-glyph {
        display: inline-block;
        opacity: 0;
        transform: translate3d(var(--kat-spx, 0px), var(--kat-spy, 0px), 0) scale(0.45);
        will-change: transform, opacity;
      }

      .kat-serv-header.is-active .kat-serv-particle-glyph {
        animation: katServParticleGather 0.78s cubic-bezier(0.22, 1, 0.36, 1) var(--kat-sg-delay, 0.1s) forwards;
      }

      .kat-serv-shimmer-sweep {
        position: absolute;
        top: -10%;
        bottom: -10%;
        left: 0;
        width: 34%;
        background: linear-gradient(
          90deg,
          rgba(248, 241, 237, 0) 0%,
          rgba(197, 164, 109, 0.45) 45%,
          rgba(248, 241, 237, 0.85) 70%,
          rgba(248, 241, 237, 0) 100%
        );
        opacity: 0;
        pointer-events: none;
      }

      .kat-serv-header.is-active .kat-serv-shimmer-sweep {
        animation: katServShimmerSweep 1.05s cubic-bezier(0.22, 1, 0.36, 1) 0.92s forwards;
      }

      .kat-serv-word {
        display: inline-block;
        opacity: 0;
        filter: blur(6px);
        transform: translate3d(0, 14px, 0);
        transition:
          opacity 0.58s cubic-bezier(0.22, 1, 0.36, 1),
          filter 0.58s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.58s cubic-bezier(0.22, 1, 0.36, 1),
          color 0.45s ease,
          text-shadow 0.45s ease;
        will-change: transform, opacity, filter;
      }

      .kat-serv-word.is-revealed {
        opacity: 1;
        filter: blur(0px);
        transform: translate3d(0, 0, 0);
      }

      .kat-serv-word.is-glow-word.is-revealed {
        position: relative;
        color: #b8757d;
        font-weight: 600;
        text-shadow: 0 0 14px rgba(217, 166, 166, 0.58);
      }

      .kat-serv-word-spark {
        position: absolute;
        top: -6px;
        right: -8px;
        width: 9px;
        height: 9px;
        color: #c5a46d;
        pointer-events: none;
        opacity: 0;
      }

      .kat-serv-word.is-glow-word.is-revealed .kat-serv-word-spark {
        animation: katServTinySpark 2.8s ease-in-out infinite;
      }

      .kat-silk-card {
        opacity: 0;
        transform: translate3d(0, 34px, 0) rotate(-1.6deg);
        background-color: #ffffff;
        border: 1px solid rgba(197, 164, 109, 0.45);
        box-shadow: 0 12px 28px -18px rgba(74, 28, 36, 0.18);
        transition:
          opacity 0.78s cubic-bezier(0.22, 1, 0.36, 1) var(--kat-card-delay, 0ms),
          transform 0.78s cubic-bezier(0.22, 1, 0.36, 1) var(--kat-card-delay, 0ms),
          box-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1),
          border-color 0.35s ease;
        will-change: transform, opacity, box-shadow;
      }

      .kat-silk-card.is-visible {
        opacity: 1;
        transform: translate3d(0, 0px, 0) rotate(0deg);
      }

      .kat-silk-card.is-visible:hover,
      .kat-silk-card.is-visible:focus-within {
        transition-delay: 0ms;
        transform: translate3d(0, -6px, 0) rotate(0deg);
        border-color: rgba(217, 166, 166, 0.95);
        box-shadow:
          0 0 0 3px rgba(217, 166, 166, 0.28),
          0 24px 50px -16px rgba(184, 117, 125, 0.38);
      }

      .kat-silk-photo-wrap {
        position: relative;
        aspect-ratio: 4 / 3;
        width: 100%;
        overflow: hidden;
        background-color: #f8f1ed;
      }

      .kat-silk-photo {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        opacity: 0.15;
        transform: scale(1.06);
        transition:
          opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1) var(--kat-card-delay, 0ms),
          transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
        will-change: transform, opacity;
      }

      .kat-silk-card.is-visible .kat-silk-photo {
        opacity: 1;
        transform: scale(1.02);
      }

      .kat-silk-card:hover .kat-silk-photo,
      .kat-silk-card:focus-within .kat-silk-photo {
        transition-delay: 0ms;
        transform: scale(1.09);
      }

      .kat-silk-reserve-slide {
        opacity: 0;
        transform: translate3d(0, 14px, 0);
        transition:
          opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .kat-silk-card:hover .kat-silk-reserve-slide,
      .kat-silk-card:focus-within .kat-silk-reserve-slide {
        opacity: 1;
        transform: translate3d(0, 0, 0);
      }

      /* SHINE SWEEP + FILL HOVER ON BUTTONS */
      .kat-shine-btn {
        position: relative;
        overflow: hidden;
        isolation: isolate;
        background-color: #d9a6a6;
        color: #4a1c24;
        border: 1px solid rgba(197, 164, 109, 0.78);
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
        border-color: rgba(197, 164, 109, 0.98);
        box-shadow: 0 10px 22px -12px rgba(74, 28, 36, 0.42);
      }

      .kat-shine-btn:hover::before,
      .kat-shine-btn:focus-visible::before {
        transform: translate3d(0, 0, 0);
      }

      .kat-shine-btn:hover::after,
      .kat-shine-btn:focus-visible::after {
        left: 155%;
      }

      @media (prefers-reduced-motion: reduce) {
        .kat-serv-canvas,
        .kat-serv-particle-glyph,
        .kat-serv-shimmer-sweep,
        .kat-serv-word,
        .kat-serv-word-spark,
        .kat-silk-card,
        .kat-silk-photo,
        .kat-silk-reserve-slide,
        .kat-shine-btn,
        .kat-shine-btn::before,
        .kat-shine-btn::after {
          animation: none !important;
          opacity: 1 !important;
          filter: none !important;
          transform: none !important;
          transition: none !important;
        }
        .kat-serv-word.is-glow-word {
          color: #b8757d !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  const services = [
    {
      title: "Nail Services",
      subtitle: "GLOSS & BIAB",
      price: "180 MAD",
      description:
        "Une mise en beauté soignée des ongles avec des finitions nettes, lumineuses et durables pour un rendu élégant au quotidien.",
      image: "/images/services/Nails-service1.png",
    },
    {
      title: "Extension Cils",
      subtitle: "VOLUME & REGARD",
      price: "320 MAD",
      description:
        "Des poses délicates et sur-mesure pensées pour intensifier le regard avec légèreté, équilibre et naturel.",
      image: "/images/services/Cils-service2.png",
    },
    {
      title: "Glaçage Lèvres",
      subtitle: "LIP GLOW",
      price: "150 MAD",
      description:
        "Un soin lissant et hydratant qui sublime l'éclat des lèvres avec une brillance subtile et une sensation de douceur.",
      image: "/images/services/Glacage-service3.png",
    },
    {
      title: "Microneedling",
      subtitle: "SKIN RENEWAL",
      price: "450 MAD",
      description:
        "Un protocole ciblé pour lisser le grain de peau, raviver l'éclat naturel et soutenir le renouvellement cutané en douceur.",
      image: "/images/services/Microneedling-serivice4.png",
    },
    {
      title: "Soins Visage",
      subtitle: "ÉCLAT & DOUCEUR",
      price: "280 MAD",
      description:
        "Des rituels apaisants et revitalisants adaptés à chaque type de peau pour retrouver fraîcheur, souplesse et sérénité.",
      image: "/images/services/Soins-service5.png",
    },
    {
      title: "Cryolipolyse",
      subtitle: "SILHOUETTE",
      price: "550 MAD",
      description:
        "Un accompagnement esthétique ciblé et confortable pour harmoniser les contours et affiner la silhouette en toute confiance.",
      image: "/images/services/La Cryolipolyse-service6.png",
    },
  ];

  const glowKeywords = new Set([
    "beauté",
    "élégance",
    "confiance",
    "femme",
    "style",
  ]);

  const normalizeWord = (token) =>
    token
      .toLowerCase()
      .replace(/[.,;:!?«»"’'()]/g, "")
      .trim();

  const offsets = [
    [-24, -16],
    [22, -20],
    [-18, 18],
    [26, 14],
    [0, -24],
    [-28, 6],
  ];

  let glyphCursor = 0;
  const renderParticlePhrase = (phrase, startSec = 0.1, stepSec = 0.032) =>
    phrase
      .trim()
      .split(/\s+/)
      .map((word) => {
        const charsHtml = Array.from(word)
          .map((ch) => {
            const [ox, oy] = offsets[glyphCursor % offsets.length];
            const delay = (startSec + glyphCursor * stepSec).toFixed(3);
            glyphCursor += 1;
            return `<span class="kat-serv-particle-glyph" style="--kat-spx:${ox}px;--kat-spy:${oy}px;--kat-sg-delay:${delay}s;">${ch}</span>`;
          })
          .join("");
        return `<span class="inline-block whitespace-nowrap">${charsHtml}</span>`;
      })
      .join(" ");

  const eyebrowHtml = renderParticlePhrase("Nos prestations", 0.06, 0.025);
  const h2Line1Html = renderParticlePhrase("Un univers de soins,", 0.24, 0.03);
  const h2Line2Html = renderParticlePhrase(
    "pensés pour votre éclat.",
    0.52,
    0.03,
  );

  const headerDesc =
    "Des rituels délicats et sur-mesure pour révéler votre beauté avec élégance, renforcer votre confiance et révéler un style unique à chaque femme.";
  const descWords = headerDesc.trim().split(/\s+/);
  const descWordsHtml = descWords
    .map((word, idx) => {
      const isGlow = glowKeywords.has(normalizeWord(word));
      const sparkSvg = isGlow
        ? `<svg class="kat-serv-word-spark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" /></svg>`
        : "";
      return `<span data-serv-word="${idx}" class="kat-serv-word ${
        isGlow ? "is-glow-word" : ""
      }">${word}${sparkSvg}</span>${idx < descWords.length - 1 ? " " : ""}`;
    })
    .join("");

  servicesSection.className =
    "relative scroll-mt-24 bg-beige border-t border-gold/30 border-b border-burgundy/10 py-24 lg:py-32 overflow-hidden";

  servicesSection.innerHTML = `
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-b from-cream/70 via-beige to-pink/20"
      aria-hidden="true"
    ></div>

    <!-- INTERACTIVE LUMINOUS PARTICLES CANVAS -->
    <canvas class="kat-serv-canvas" data-serv-canvas aria-hidden="true"></canvas>

    <div class="relative z-10 container mx-auto px-6 lg:px-14 max-w-6xl">
      <!-- SECTION HEADER WITH TEXT ANIMATION -->
      <div class="kat-serv-header max-w-3xl mx-auto text-center mb-14 lg:mb-20" data-serv-header>
        <p class="font-body text-[11px] uppercase tracking-[0.32em] text-rose font-semibold mb-4">
          ${eyebrowHtml}
        </p>

        <div class="kat-serv-title-shell">
          <h2 class="font-heading text-4xl sm:text-5xl lg:text-[60px] font-normal leading-[1.08] tracking-tight text-burgundy">
            ${h2Line1Html}<br />
            <span class="italic text-pink font-normal">${h2Line2Html}</span>
          </h2>
          <span class="kat-serv-shimmer-sweep" aria-hidden="true"></span>
        </div>

        <div class="w-16 h-px bg-gold mx-auto my-7"></div>

        <p
          class="font-body text-sm sm:text-base text-brown/85 leading-relaxed max-w-2xl mx-auto"
          data-serv-words
        >
          ${descWordsHtml}
        </p>
      </div>

      <!-- STAGGERED SERVICE CARDS GRID -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9" data-silk-grid>
        ${services
          .map(
            (srv, idx) => `
              <article
                class="kat-silk-card rounded-2xl overflow-hidden flex flex-col justify-between"
                style="--kat-card-delay: ${idx * 125}ms;"
                data-silk-card
              >
                <div>
                  <div class="kat-silk-photo-wrap">
                    <img
                      src="${srv.image}"
                      alt="${srv.title} — Katryn Beauty Studio"
                      loading="eager"
                      class="kat-silk-photo"
                    />
                  </div>

                  <div class="p-6 pb-2 text-left">
                    <div class="flex items-center justify-between gap-3 mb-2">
                      <span class="font-body text-[10px] uppercase tracking-[0.26em] text-rose font-semibold">
                        ${srv.subtitle}
                      </span>
                      <span class="font-heading text-lg text-burgundy font-medium">
                        ${srv.price}
                      </span>
                    </div>

                    <h3 class="font-heading text-2xl text-burgundy font-normal leading-snug">
                      ${srv.title}
                    </h3>

                    <p class="mt-2.5 font-body text-xs sm:text-sm text-brown/80 leading-relaxed">
                      ${srv.description}
                    </p>
                  </div>
                </div>

                <div class="p-6 pt-4 border-t border-gold/20 mt-4">
                  <div class="kat-silk-reserve-slide">
                    <a
                      href="#reservation"
                      data-silk-reserve="${srv.title}"
                      class="kat-shine-btn inline-flex items-center justify-center px-5 py-2.5 rounded-full font-body text-[11px] uppercase tracking-[0.2em] font-semibold"
                    >
                      Réserver
                    </a>
                  </div>
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
    </div>
  `;

  const headerEl = servicesSection.querySelector("[data-serv-header]");
  const wordEls = Array.from(
    servicesSection.querySelectorAll("[data-serv-word]"),
  );
  const canvas = servicesSection.querySelector("[data-serv-canvas]");
  const cardEls = Array.from(
    servicesSection.querySelectorAll("[data-silk-card]"),
  );

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let revealed = false;
  let rafId = 0;

  const revealHeaderWords = () => {
    wordEls.forEach((el, idx) => {
      if (!(el instanceof HTMLElement)) return;
      const delayMs = 620 + idx * 55;
      window.setTimeout(() => {
        el.classList.add("is-revealed");
      }, delayMs);
    });
  };

  const revealAll = () => {
    if (revealed) return;
    revealed = true;

    if (headerEl instanceof HTMLElement) {
      headerEl.classList.add("is-active");
    }

    if (prefersReducedMotion) {
      wordEls.forEach((el) => {
        if (el instanceof HTMLElement) el.classList.add("is-revealed");
      });
    } else {
      revealHeaderWords();
    }

    cardEls.forEach((card) => {
      if (card instanceof HTMLElement) {
        card.classList.add("is-visible");
      }
    });
  };

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealAll();
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealAll();
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px",
      },
    );

    observer.observe(servicesSection);
  }

  // Interactive particles reacting gently to mouse movement
  if (canvas instanceof HTMLCanvasElement && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    const particleColors = ["#d9a6a6", "#b8757d", "#c5a46d"];
    const pointer = { x: -9999, y: -9999 };
    let particles = [];
    let width = 0;
    let height = 0;

    const resizeCanvas = () => {
      const rect = servicesSection.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    const initParticles = () => {
      resizeCanvas();
      const count = width < 640 ? 16 : 26;
      particles = Array.from({ length: count }, (_, i) => {
        const baseX = ((i * 97) % 100) * 0.01 * width;
        const baseY = ((i * 53 + 17) % 100) * 0.01 * height;
        return {
          baseX,
          baseY,
          x: baseX,
          y: baseY,
          vx: 0,
          vy: 0,
          r: 1.5 + (i % 3) * 0.65,
          phase: i * 0.7,
          color: particleColors[i % particleColors.length],
        };
      });
    };

    const handlePointerMove = (e) => {
      const rect = servicesSection.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    servicesSection.addEventListener("pointermove", handlePointerMove);
    servicesSection.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", initParticles, { passive: true });

    initParticles();

    const renderParticles = (now) => {
      if (ctx) {
        ctx.clearRect(0, 0, width, height);
        const t = now * 0.0012;
        const repelRadius = 110;

        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          const targetX = p.baseX + Math.cos(t + p.phase) * 10;
          const targetY = p.baseY + Math.sin(t * 0.85 + p.phase) * 10;

          let pushX = 0;
          let pushY = 0;
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;

          if (distSq > 0.01 && distSq < repelRadius * repelRadius) {
            const dist = Math.sqrt(distSq);
            const force = ((repelRadius - dist) / repelRadius) * 2.2;
            pushX = (dx / dist) * force;
            pushY = (dy / dist) * force;
          }

          p.vx = (p.vx + (targetX - p.x) * 0.025 + pushX) * 0.86;
          p.vy = (p.vy + (targetY - p.y) * 0.025 + pushY) * 0.86;
          p.x += p.vx;
          p.y += p.vy;

          ctx.save();
          ctx.globalAlpha = 0.45;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      rafId = window.requestAnimationFrame(renderParticles);
    };

    rafId = window.requestAnimationFrame(renderParticles);

    window.addEventListener("beforeunload", () => {
      window.cancelAnimationFrame(rafId);
      servicesSection.removeEventListener("pointermove", handlePointerMove);
      servicesSection.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", initParticles);
    });
  }

  servicesSection.querySelectorAll("[data-silk-reserve]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const srvName = link.getAttribute("data-silk-reserve") || "";
      const resSection = document.querySelector("#reservation");
      const labelEl = document.querySelector("#kat-service-label");
      const hiddenInput = document.querySelector("#kat-wa-service");

      if (srvName) {
        if (hiddenInput instanceof HTMLInputElement) {
          hiddenInput.value = srvName;
        }
        if (labelEl instanceof HTMLElement) {
          labelEl.textContent = srvName;
          labelEl.classList.remove("kat-service-placeholder");
          labelEl.style.color = "#4a1c24";
        }
      }

      if (resSection instanceof HTMLElement) {
        resSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}
