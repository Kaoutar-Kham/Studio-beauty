export function initAbout() {
  const aboutSection = document.querySelector("#about");
  if (!(aboutSection instanceof HTMLElement)) return;

  if (!document.querySelector("#katryna-about-particle-silk-styles")) {
    const style = document.createElement("style");
    style.id = "katryna-about-particle-silk-styles";
    style.textContent = `
      @keyframes katAboutPetalFloat {
        0% {
          transform: translate3d(0, -10px, 0) rotate(-14deg) scale(0.9);
          opacity: 0;
        }
        18% {
          opacity: 0.65;
        }
        82% {
          opacity: 0.65;
        }
        100% {
          transform: translate3d(26px, 68px, 0) rotate(56deg) scale(1.04);
          opacity: 0;
        }
      }

      @keyframes katAboutSilkVeilDrift {
        0%, 100% {
          transform: translate3d(-2%, 0, 0) scale(1);
          opacity: 0.55;
        }
        50% {
          transform: translate3d(2%, -1.5%, 0) scale(1.03);
          opacity: 0.85;
        }
      }

      @keyframes katAboutParticleGather {
        0% {
          opacity: 0;
          transform: translate3d(var(--kat-px, 0px), var(--kat-py, 0px), 0) scale(0.45);
        }
        55% {
          opacity: 0.9;
        }
        100% {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }
      }

      @keyframes katAboutTitleSettleBurgundy {
        0% {
          color: #b8757d;
          text-shadow: 0 0 16px rgba(197, 164, 109, 0.45);
        }
        100% {
          color: #4a1c24;
          text-shadow: 0 1px 2px rgba(74, 28, 36, 0.08);
        }
      }

      @keyframes katAboutShimmerSweep {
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

      @keyframes katAboutTinySpark {
        0%, 100% {
          opacity: 0.35;
          transform: scale(0.85);
        }
        50% {
          opacity: 0.95;
          transform: scale(1.15);
        }
      }

      .kat-about-section {
        position: relative;
        background: linear-gradient(170deg, #f8f1ed 0%, #f3eae4 100%);
        overflow: hidden;
        transition: background 1.15s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .kat-about-section.is-active {
        background: linear-gradient(170deg, #f3eae4 0%, rgba(217, 166, 166, 0.24) 100%);
      }

      .kat-about-silk-veil {
        position: absolute;
        inset: -12%;
        background:
          radial-gradient(ellipse at 25% 30%, rgba(248, 241, 237, 0.85) 0%, transparent 58%),
          radial-gradient(ellipse at 78% 68%, rgba(217, 166, 166, 0.24) 0%, transparent 62%),
          linear-gradient(125deg, rgba(248, 241, 237, 0.55) 0%, rgba(243, 234, 228, 0.45) 50%, rgba(197, 164, 109, 0.14) 100%);
        filter: blur(22px);
        pointer-events: none;
        z-index: 0;
        animation: katAboutSilkVeilDrift 11s ease-in-out infinite;
      }

      .kat-about-petals-layer {
        position: absolute;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 1;
      }

      .kat-about-petal {
        position: absolute;
        width: 12px;
        height: 8px;
        border-radius: 9999px 0 9999px 9999px;
        opacity: 0;
        animation: katAboutPetalFloat 9.5s ease-in-out infinite;
      }

      .kat-about-petal--blush {
        background: linear-gradient(135deg, rgba(217, 166, 166, 0.78), rgba(248, 241, 237, 0.65));
      }

      .kat-about-petal--mauve {
        background: linear-gradient(135deg, rgba(184, 117, 125, 0.65), rgba(197, 164, 109, 0.45));
      }

      .kat-about-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 2;
      }

      .kat-about-content {
        position: relative;
        z-index: 10;
      }

      .kat-about-title-shell {
        position: relative;
        display: inline-block;
        overflow: hidden;
        padding: 0.12em 0.35em;
      }

      .kat-about-title-text {
        display: inline-block;
        color: #b8757d;
        text-shadow: 0 1px 2px rgba(74, 28, 36, 0.08);
      }

      .kat-about-section.is-active .kat-about-title-text {
        animation: katAboutTitleSettleBurgundy 0.9s cubic-bezier(0.22, 1, 0.36, 1) 1.05s forwards;
      }

      .kat-about-particle-glyph {
        display: inline-block;
        opacity: 0;
        transform: translate3d(var(--kat-px, 0px), var(--kat-py, 0px), 0) scale(0.45);
        will-change: transform, opacity;
      }

      .kat-about-section.is-active .kat-about-particle-glyph {
        animation: katAboutParticleGather 0.78s cubic-bezier(0.22, 1, 0.36, 1) var(--kat-g-delay, 0.1s) forwards;
      }

      .kat-about-shimmer-sweep {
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

      .kat-about-section.is-active .kat-about-shimmer-sweep {
        animation: katAboutShimmerSweep 1.05s cubic-bezier(0.22, 1, 0.36, 1) 0.92s forwards;
      }

      .kat-about-body-copy {
        color: rgba(74, 48, 45, 0.92);
      }

      .kat-about-word {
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

      .kat-about-word.is-revealed {
        opacity: 1;
        filter: blur(0px);
        transform: translate3d(0, 0, 0);
      }

      .kat-about-word.is-glow-word.is-revealed {
        position: relative;
        color: #b8757d;
        font-weight: 600;
        text-shadow: 0 0 14px rgba(217, 166, 166, 0.58);
      }

      .kat-about-word-spark {
        position: absolute;
        top: -6px;
        right: -8px;
        width: 9px;
        height: 9px;
        color: #c5a46d;
        pointer-events: none;
        opacity: 0;
      }

      .kat-about-word.is-glow-word.is-revealed .kat-about-word-spark {
        animation: katAboutTinySpark 2.8s ease-in-out infinite;
      }

      @media (prefers-reduced-motion: reduce) {
        .kat-about-section,
        .kat-about-silk-veil,
        .kat-about-petal,
        .kat-about-canvas,
        .kat-about-title-text,
        .kat-about-particle-glyph,
        .kat-about-shimmer-sweep,
        .kat-about-word,
        .kat-about-word-spark {
          animation: none !important;
          transition: none !important;
          opacity: 1 !important;
          filter: none !important;
          transform: none !important;
        }
        .kat-about-title-text {
          color: #4a1c24 !important;
        }
        .kat-about-body-copy {
          color: rgba(74, 48, 45, 0.92) !important;
        }
        .kat-about-word.is-glow-word {
          color: #b8757d !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  const titleText = "À propos de nous";
  const descriptionText =
    "Chez KATRYNA, chaque rendez-vous célèbre votre beauté naturelle avec élégance et douceur. Nous accompagnons chaque femme pour cultiver sa confiance et révéler un style qui lui ressemble.";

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
    [-26, -18],
    [24, -22],
    [-20, 20],
    [28, 16],
    [0, -28],
    [-30, 6],
  ];

  const titleGlyphsHtml = Array.from(titleText)
    .map((ch, idx) => {
      if (ch === " ") return "&nbsp;";
      const [ox, oy] = offsets[idx % offsets.length];
      const delay = (0.12 + idx * 0.045).toFixed(3);
      return `<span class="kat-about-particle-glyph" style="--kat-px:${ox}px;--kat-py:${oy}px;--kat-g-delay:${delay}s;">${ch}</span>`;
    })
    .join("");

  const descWords = descriptionText.trim().split(/\s+/);
  const descWordsHtml = descWords
    .map((word, idx) => {
      const isGlow = glowKeywords.has(normalizeWord(word));
      const sparkSvg = isGlow
        ? `<svg class="kat-about-word-spark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" /></svg>`
        : "";
      return `<span data-about-word="${idx}" class="kat-about-word ${
        isGlow ? "is-glow-word" : ""
      }">${word}${sparkSvg}</span>${idx < descWords.length - 1 ? " " : ""}`;
    })
    .join("");

  aboutSection.className =
    "kat-about-section relative scroll-mt-24 border-t border-gold/30 border-b border-burgundy/10 py-24 lg:py-36";

  aboutSection.innerHTML = `
    <!-- SUBTLE SILK VEIL BEHIND TEXT -->
    <div class="kat-about-silk-veil" aria-hidden="true"></div>

    <!-- DISCREET FLOATING PETALS -->
    <div class="kat-about-petals-layer" aria-hidden="true">
      <span class="kat-about-petal kat-about-petal--blush top-10 left-[12%]" style="animation-delay:0.2s;"></span>
      <span class="kat-about-petal kat-about-petal--mauve top-20 right-[15%]" style="animation-delay:2.1s;"></span>
      <span class="kat-about-petal kat-about-petal--blush top-1/2 left-[8%]" style="animation-delay:4.2s;"></span>
      <span class="kat-about-petal kat-about-petal--mauve bottom-16 right-[12%]" style="animation-delay:6.4s;"></span>
    </div>

    <!-- INTERACTIVE LUMINOUS PARTICLES CANVAS -->
    <canvas class="kat-about-canvas" data-about-canvas aria-hidden="true"></canvas>

    <!-- CENTERED TEXT-ONLY CONTENT -->
    <div class="kat-about-content container mx-auto px-6 sm:px-10 max-w-4xl text-center">
      <p class="font-body text-[11px] uppercase tracking-[0.32em] text-rose font-semibold mb-4">
        KATRYNA BEAUTY STUDIO
      </p>

      <div class="kat-about-title-shell mb-8">
        <h2 class="kat-about-title-text font-heading text-4xl sm:text-5xl lg:text-[62px] font-normal leading-[1.1] tracking-tight">
          ${titleGlyphsHtml}
        </h2>
        <span class="kat-about-shimmer-sweep" aria-hidden="true"></span>
      </div>

      <p
        class="kat-about-body-copy font-body text-base sm:text-xl leading-[1.95] max-w-2xl mx-auto"
        data-about-words
      >
        ${descWordsHtml}
      </p>
    </div>
  `;

  const wordEls = Array.from(
    aboutSection.querySelectorAll("[data-about-word]"),
  );
  const canvas = aboutSection.querySelector("[data-about-canvas]");
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let hasActivated = false;
  let rafId = 0;

  const revealWordsGradually = () => {
    wordEls.forEach((el, idx) => {
      if (!(el instanceof HTMLElement)) return;
      const delayMs = 620 + idx * 65;
      window.setTimeout(() => {
        el.classList.add("is-revealed");
      }, delayMs);
    });
  };

  const revealWordsInstant = () => {
    wordEls.forEach((el) => {
      if (el instanceof HTMLElement) el.classList.add("is-revealed");
    });
  };

  const activateSection = () => {
    if (hasActivated) return;
    hasActivated = true;
    aboutSection.classList.add("is-active");
    if (prefersReducedMotion) {
      revealWordsInstant();
    } else {
      revealWordsGradually();
    }
  };

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    activateSection();
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activateSection();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.16 },
    );
    observer.observe(aboutSection);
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
      const rect = aboutSection.getBoundingClientRect();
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
      const count = width < 640 ? 18 : 30;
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
          r: 1.5 + (i % 3) * 0.7,
          phase: i * 0.7,
          color: particleColors[i % particleColors.length],
        };
      });
    };

    const handlePointerMove = (e) => {
      const rect = aboutSection.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    aboutSection.addEventListener("pointermove", handlePointerMove);
    aboutSection.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", initParticles, { passive: true });

    initParticles();

    const renderParticles = (now) => {
      if (ctx) {
        ctx.clearRect(0, 0, width, height);
        const t = now * 0.0012;
        const repelRadius = 115;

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
            const force = ((repelRadius - dist) / repelRadius) * 2.4;
            pushX = (dx / dist) * force;
            pushY = (dy / dist) * force;
          }

          p.vx = (p.vx + (targetX - p.x) * 0.025 + pushX) * 0.86;
          p.vy = (p.vy + (targetY - p.y) * 0.025 + pushY) * 0.86;
          p.x += p.vx;
          p.y += p.vy;

          ctx.save();
          ctx.globalAlpha = 0.52;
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
      aboutSection.removeEventListener("pointermove", handlePointerMove);
      aboutSection.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", initParticles);
    });
  }
}
