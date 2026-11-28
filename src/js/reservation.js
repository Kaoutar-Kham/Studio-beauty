export function initReservation() {
  const reservationSection = document.querySelector("#reservation");
  if (!(reservationSection instanceof HTMLElement)) return;

  if (!document.querySelector("#katryna-reservation-gated-styles")) {
    const style = document.createElement("style");
    style.id = "katryna-reservation-gated-styles";
    style.textContent = `
      @keyframes katResParticleGather {
        0% {
          opacity: 0;
          transform: translate3d(var(--kat-rpx, 0px), var(--kat-rpy, 0px), 0) scale(0.45);
        }
        55% {
          opacity: 0.9;
        }
        100% {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }
      }

      @keyframes katResShimmerSweep {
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

      .kat-res-canvas {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 2;
      }

      .kat-res-title-shell {
        position: relative;
        display: inline-block;
        overflow: hidden;
        padding: 0.1em 0.3em;
      }

      .kat-res-particle-glyph {
        display: inline-block;
        opacity: 0;
        transform: translate3d(var(--kat-rpx, 0px), var(--kat-rpy, 0px), 0) scale(0.45);
        will-change: transform, opacity;
      }

      .kat-res-header.is-active .kat-res-particle-glyph {
        animation: katResParticleGather 0.78s cubic-bezier(0.22, 1, 0.36, 1) var(--kat-rg-delay, 0.1s) forwards;
      }

      .kat-res-shimmer-sweep {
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

      .kat-res-header.is-active .kat-res-shimmer-sweep {
        animation: katResShimmerSweep 1.05s cubic-bezier(0.22, 1, 0.36, 1) 0.92s forwards;
      }

      @keyframes katGateSlideOutLeft {
        0% {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
        100% {
          opacity: 0;
          transform: translate3d(-42px, 0, 0);
        }
      }

      @keyframes katGateSlideInRight {
        0% {
          opacity: 0;
          transform: translate3d(42px, 0, 0);
        }
        100% {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
      }

      @keyframes katGateSlideInLeft {
        0% {
          opacity: 0;
          transform: translate3d(-42px, 0, 0);
        }
        100% {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
      }

      @keyframes katGateCircleDraw {
        0% {
          stroke-dashoffset: 110;
          opacity: 0.4;
        }
        100% {
          stroke-dashoffset: 0;
          opacity: 1;
        }
      }

      @keyframes katGateCheckBounce {
        0% {
          transform: scale(0.3);
          opacity: 0;
        }
        65% {
          transform: scale(1.22);
          opacity: 1;
        }
        100% {
          transform: scale(1);
          opacity: 1;
        }
      }

      @keyframes katGateWaRise {
        0% {
          opacity: 0;
          transform: translate3d(0, 26px, 0) scale(0.95);
        }
        100% {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }
      }

      @keyframes katGateRingPulse {
        0% {
          transform: scale(0.98);
          opacity: 0.72;
        }
        75% {
          transform: scale(1.22);
          opacity: 0;
        }
        100% {
          transform: scale(1.22);
          opacity: 0;
        }
      }

      @keyframes katGateWaIconBounce {
        0%, 100% {
          transform: translate3d(0, 0, 0);
        }
        45% {
          transform: translate3d(0, -4px, 0);
        }
      }

      .kat-gate-card {
        position: relative;
        max-width: 640px;
        margin: 0 auto;
        border-radius: 1.75rem;
        background: linear-gradient(160deg, #f9e7e7 0%, #f8f1ed 52%, #f4d6d6 100%);
        border: 1px solid rgba(197, 164, 109, 0.78);
        box-shadow: 0 26px 58px -24px rgba(74, 28, 36, 0.25);
        opacity: 0;
        transform: translate3d(0, 40px, 0) rotate(3deg);
        transition:
          opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
        will-change: transform, opacity;
      }

      .kat-gate-card.is-entered {
        opacity: 1;
        transform: translate3d(0, 0, 0) rotate(0deg);
      }

      .kat-gate-progress-track {
        width: 100%;
        height: 4px;
        background-color: rgba(197, 164, 109, 0.24);
        overflow: hidden;
      }

      .kat-gate-progress-fill {
        height: 100%;
        width: 0%;
        background: linear-gradient(90deg, #d9a6a6 0%, #c5a46d 100%);
        transition: width 0.55s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .kat-gate-pane.is-out-left {
        animation: katGateSlideOutLeft 0.26s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      .kat-gate-pane.is-in-right {
        animation: katGateSlideInRight 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      .kat-gate-pane.is-in-left {
        animation: katGateSlideInLeft 0.42s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      .kat-gate-input {
        width: 100%;
        padding: 0.95rem 1.2rem;
        border-radius: 1rem;
        background-color: #ffffff;
        color: #4a1c24;
        font-family: "DM Sans", sans-serif;
        font-size: 0.95rem;
        border: 1px solid rgba(197, 164, 109, 0.65);
        outline: none;
        transition:
          border-color 0.3s ease,
          box-shadow 0.35s ease;
      }

      .kat-gate-input.has-pink-glow {
        border-color: #d9a6a6;
        box-shadow:
          0 0 0 4px rgba(217, 166, 166, 0.34),
          0 12px 24px -14px rgba(184, 117, 125, 0.4);
      }

      .kat-gate-care-pill {
        position: relative;
        padding: 0.78rem 1.05rem;
        border-radius: 9999px;
        background-color: #ffffff;
        color: #4a1c24;
        font-family: "DM Sans", sans-serif;
        font-size: 0.82rem;
        font-weight: 500;
        letter-spacing: 0.05em;
        border: 1px solid rgba(197, 164, 109, 0.6);
        cursor: pointer;
        transition:
          transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
          background-color 0.32s ease,
          color 0.32s ease,
          border-color 0.32s ease,
          box-shadow 0.32s ease;
      }

      .kat-gate-care-pill:hover,
      .kat-gate-care-pill:focus-visible {
        outline: none;
        transform: translate3d(0, -2px, 0);
        border-color: #c5a46d;
      }

      .kat-gate-care-pill.is-selected {
        background: linear-gradient(135deg, #d9a6a6 0%, #c5a46d 100%);
        color: #4a1c24;
        font-weight: 600;
        border-color: #c5a46d;
        transform: scale(1.05);
        box-shadow: 0 12px 24px -10px rgba(197, 164, 109, 0.55);
      }

      .kat-gate-date-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        margin-top: 0.9rem;
        padding: 0.45rem 0.9rem;
        border-radius: 9999px;
        background-color: rgba(255, 255, 255, 0.88);
        border: 1px solid rgba(217, 166, 166, 0.8);
        font-size: 0.8rem;
        color: #4a1c24;
      }

      .kat-gate-circle-anim {
        stroke-dasharray: 110;
        stroke-dashoffset: 110;
        animation: katGateCircleDraw 0.65s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      .kat-gate-check-anim {
        animation: katGateCheckBounce 0.55s cubic-bezier(0.22, 1, 0.36, 1) 0.25s both;
      }

      .kat-gate-wa-box {
        animation: katGateWaRise 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards;
      }

      .kat-gate-wa-wrap {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .kat-gate-wa-ring {
        position: absolute;
        inset: -4px;
        border-radius: 9999px;
        border: 2px solid rgba(37, 211, 102, 0.65);
        pointer-events: none;
        animation: katGateRingPulse 2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
      }

      .kat-gate-wa-btn {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.65rem;
        padding: 0.95rem 1.85rem;
        border-radius: 9999px;
        background: linear-gradient(135deg, #25d366 0%, #1eb858 100%);
        color: #ffffff;
        font-family: "DM Sans", sans-serif;
        font-size: 0.78rem;
        font-weight: 600;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        box-shadow:
          0 14px 30px -10px rgba(37, 211, 102, 0.55),
          0 0 22px rgba(37, 211, 102, 0.28);
        transition:
          transform 0.35s cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .kat-gate-wa-wrap:hover .kat-gate-wa-btn,
      .kat-gate-wa-btn:focus-visible {
        outline: none;
        transform: scale(1.08);
        box-shadow:
          0 20px 38px -10px rgba(37, 211, 102, 0.68),
          0 0 28px rgba(37, 211, 102, 0.42);
      }

      .kat-gate-wa-wrap:hover .kat-gate-wa-icon {
        animation: katGateWaIconBounce 0.75s ease-in-out infinite;
      }

      .kat-shine-btn {
        position: relative;
        overflow: hidden;
        isolation: isolate;
        background-color: #d9a6a6;
        color: #4a1c24;
        border: 1px solid rgba(197, 164, 109, 0.78);
        cursor: pointer;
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
        transform: translate3d(0, -2px, 0);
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
        .kat-res-canvas,
        .kat-res-particle-glyph,
        .kat-res-shimmer-sweep,
        .kat-gate-card,
        .kat-gate-progress-fill,
        .kat-gate-pane,
        .kat-gate-care-pill,
        .kat-gate-circle-anim,
        .kat-gate-check-anim,
        .kat-gate-wa-box,
        .kat-gate-wa-ring,
        .kat-gate-wa-btn,
        .kat-gate-wa-icon,
        .kat-shine-btn,
        .kat-shine-btn::before,
        .kat-shine-btn::after {
          animation: none !important;
          transition: none !important;
          transform: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  const careOptions = [
    "Coupe",
    "Coloration",
    "Balayage",
    "Soin",
    "Brushing",
    "Coiffure mariée",
  ];

  const whatsappPhone = "212622423794";
  const todayIso = new Date().toISOString().split("T")[0];

  const formatDateFR = (isoDate) => {
    if (!isoDate || !isoDate.includes("-")) return isoDate || "";
    const [year, month, day] = isoDate.split("-");
    return `${day}/${month}/${year}`;
  };

  const offsets = [
    [-24, -16],
    [22, -20],
    [-18, 18],
    [26, 14],
    [0, -24],
    [-28, 6],
  ];

  let glyphCursor = 0;
  const renderParticlePhrase = (phrase, startSec = 0.1, stepSec = 0.03) =>
    phrase
      .trim()
      .split(/\s+/)
      .map((word) => {
        const charsHtml = Array.from(word)
          .map((ch) => {
            const [ox, oy] = offsets[glyphCursor % offsets.length];
            const delay = (startSec + glyphCursor * stepSec).toFixed(3);
            glyphCursor += 1;
            return `<span class="kat-res-particle-glyph" style="--kat-rpx:${ox}px;--kat-rpy:${oy}px;--kat-rg-delay:${delay}s;">${ch}</span>`;
          })
          .join("");
        return `<span class="inline-block whitespace-nowrap">${charsHtml}</span>`;
      })
      .join(" ");

  const eyebrowHtml = renderParticlePhrase(
    "RÉSERVATION VIA WHATSAPP",
    0.06,
    0.024,
  );
  const h2Line1Html = renderParticlePhrase("Votre rendez-vous,", 0.24, 0.03);
  const h2Line2Html = renderParticlePhrase(
    "en trois doux instants.",
    0.5,
    0.03,
  );

  reservationSection.className =
    "relative scroll-mt-24 bg-beige border-t border-gold/30 border-b border-burgundy/10 py-24 lg:py-32 overflow-hidden";

  reservationSection.innerHTML = `
    <div
      class="pointer-events-none absolute inset-0 bg-gradient-to-b from-cream/70 via-beige to-pink/20"
      aria-hidden="true"
    ></div>

    <canvas class="kat-res-canvas" data-res-canvas aria-hidden="true"></canvas>

    <div class="relative z-10 container mx-auto px-6 lg:px-14 max-w-4xl">
      <div class="kat-res-header max-w-2xl mx-auto text-center mb-12" data-res-header>
        <p class="font-body text-[11px] uppercase tracking-[0.32em] text-rose font-semibold mb-3">
          ${eyebrowHtml}
        </p>
        <div class="kat-res-title-shell">
          <h2 class="font-heading text-4xl sm:text-5xl text-burgundy font-normal leading-tight tracking-tight">
            ${h2Line1Html}<br />
            <span class="italic text-pink font-normal">${h2Line2Html}</span>
          </h2>
          <span class="kat-res-shimmer-sweep" aria-hidden="true"></span>
        </div>
      </div>

      <div class="kat-gate-card overflow-hidden" data-gate-card>
        <div class="kat-gate-progress-track" aria-hidden="true">
          <div class="kat-gate-progress-fill" data-gate-progress></div>
        </div>

        <div class="p-7 sm:p-11">
          <div class="flex items-center justify-end text-xs uppercase tracking-[0.22em] text-burgundy/70 font-semibold mb-6">
            <span>Katryna Beauty Studio</span>
          </div>

          <div class="kat-gate-pane is-in-right" data-gate-pane>
            <!-- STEP 1 -->
            <div data-gate-step="1">
              <label for="kat-gate-name" class="block font-heading text-2xl sm:text-3xl text-burgundy font-normal mb-4">
                Votre nom complet
              </label>
              <input
                id="kat-gate-name"
                type="text"
                placeholder="Ex. : Kaoutar Kham"
                autocomplete="name"
                class="kat-gate-input"
                data-gate-name-input
              />
            </div>

            <!-- STEP 2 -->
            <div data-gate-step="2" class="hidden">
              <p class="font-heading text-2xl sm:text-3xl text-burgundy font-normal mb-5">
                Choisissez votre prestation
              </p>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-3" data-gate-cares>
                ${careOptions
                  .map(
                    (care) => `
                      <button
                        type="button"
                        data-gate-care="${care}"
                        class="kat-gate-care-pill"
                      >
                        <span>${care}</span>
                      </button>
                    `,
                  )
                  .join("")}
              </div>
            </div>

            <!-- STEP 3 -->
            <div data-gate-step="3" class="hidden">
              <label for="kat-gate-date" class="block font-heading text-2xl sm:text-3xl text-burgundy font-normal mb-4">
                Choisissez votre date
              </label>
              <input
                id="kat-gate-date"
                type="date"
                min="${todayIso}"
                class="kat-gate-input"
                data-gate-date-input
              />
              <div data-gate-date-badge class="hidden"></div>
            </div>
          </div>

          <p class="hidden mt-4 text-xs text-burgundy font-body" data-gate-feedback></p>

          <div class="mt-8 pt-5 border-t border-gold/25 flex items-center justify-between gap-4">
            <button
              type="button"
              data-gate-prev
              class="px-5 py-2.5 rounded-full font-body text-xs uppercase tracking-[0.18em] text-burgundy border border-gold/60 bg-cream/80 hover:bg-pink/30 transition cursor-pointer disabled:opacity-40 disabled:pointer-events-none"
              disabled
            >
              Retour
            </button>

            <button
              type="button"
              data-gate-next
              class="kat-shine-btn px-6 py-2.5 rounded-full font-body text-xs uppercase tracking-[0.18em] font-semibold"
            >
              Suivant
            </button>
          </div>

          <div class="hidden mt-8 pt-6 border-t border-gold/30 text-center kat-gate-wa-box" data-gate-wa-container>
            <p class="font-body text-xs sm:text-sm text-brown/85 mb-5" data-gate-wa-preview></p>

            <div class="kat-gate-wa-wrap">
              <span class="kat-gate-wa-ring" aria-hidden="true"></span>

              <a
                href="https://wa.me/${whatsappPhone}"
                target="_blank"
                rel="noopener noreferrer"
                data-gate-wa-link
                class="kat-gate-wa-btn"
              >
                <svg class="kat-gate-wa-icon w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.99L0 24l6.22-1.63a11.93 11.93 0 0 0 5.84 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.21-3.52-8.42Zm-8.45 18.37h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.69.97.99-3.6-.24-.37a9.88 9.88 0 0 1-1.52-5.3c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.92-9.91 9.92Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                <span>Réserver via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const headerEl = reservationSection.querySelector("[data-res-header]");
  const canvas = reservationSection.querySelector("[data-res-canvas]");
  const cardEl = reservationSection.querySelector("[data-gate-card]");
  const progressEl = reservationSection.querySelector("[data-gate-progress]");
  const paneEl = reservationSection.querySelector("[data-gate-pane]");
  const stepPanes = Array.from(
    reservationSection.querySelectorAll("[data-gate-step]"),
  );
  const nameInput = reservationSection.querySelector("[data-gate-name-input]");
  const careBtns = Array.from(
    reservationSection.querySelectorAll("[data-gate-care]"),
  );
  const dateInput = reservationSection.querySelector("[data-gate-date-input]");
  const dateBadgeEl = reservationSection.querySelector(
    "[data-gate-date-badge]",
  );
  const feedbackEl = reservationSection.querySelector("[data-gate-feedback]");
  const prevBtn = reservationSection.querySelector("[data-gate-prev]");
  const nextBtn = reservationSection.querySelector("[data-gate-next]");
  const waContainerEl = reservationSection.querySelector(
    "[data-gate-wa-container]",
  );
  const waPreviewEl = reservationSection.querySelector(
    "[data-gate-wa-preview]",
  );
  const waLinkEl = reservationSection.querySelector("[data-gate-wa-link]");

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let currentStep = 1;
  let clientName = "";
  let clientCare = "";
  let clientDate = "";
  let stepTimer = 0;
  let rafId = 0;

  const setFeedback = (msg = "") => {
    if (!(feedbackEl instanceof HTMLElement)) return;
    feedbackEl.textContent = msg;
    feedbackEl.classList.toggle("hidden", !msg);
  };

  const syncCompletionGate = () => {
    const stepCount =
      (clientName.trim().length > 0 ? 1 : 0) +
      (clientCare.length > 0 ? 1 : 0) +
      (clientDate.length > 0 ? 1 : 0);

    if (progressEl instanceof HTMLElement) {
      progressEl.style.width = `${(stepCount / 3) * 100}%`;
    }

    const isComplete =
      clientName.trim().length > 0 &&
      clientCare.length > 0 &&
      clientDate.length > 0;

    if (waContainerEl instanceof HTMLElement) {
      if (isComplete) {
        setFeedback("");
        const formattedDate = formatDateFR(clientDate);
        const wasHidden = waContainerEl.classList.contains("hidden");
        waContainerEl.classList.remove("hidden");
        if (wasHidden) {
          waContainerEl.classList.remove("kat-gate-wa-box");
          void waContainerEl.offsetWidth;
          waContainerEl.classList.add("kat-gate-wa-box");
        }
        const finalMessage = `Bonjour, je m’appelle ${clientName.trim()}. Je souhaite réserver : ${clientCare} le ${formattedDate}.`;
        if (waPreviewEl) waPreviewEl.textContent = finalMessage;
        if (waLinkEl instanceof HTMLAnchorElement) {
          waLinkEl.href = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(finalMessage)}`;
        }
      } else {
        waContainerEl.classList.add("hidden");
      }
    }
  };

  const goToStep = (nextStep, dir = "forward") => {
    const bounded = Math.max(1, Math.min(3, nextStep));
    if (bounded === currentStep) return;
    currentStep = bounded;
    setFeedback("");

    if (prevBtn instanceof HTMLButtonElement) {
      prevBtn.disabled = currentStep === 1;
    }

    if (nextBtn instanceof HTMLButtonElement) {
      nextBtn.textContent = currentStep === 3 ? "Terminer" : "Suivant";
    }

    if (paneEl instanceof HTMLElement) {
      paneEl.classList.remove("is-in-right", "is-in-left", "is-out-left");
      paneEl.classList.add("is-out-left");

      window.clearTimeout(stepTimer);
      stepTimer = window.setTimeout(() => {
        stepPanes.forEach((pane) => {
          if (!(pane instanceof HTMLElement)) return;
          const idx = Number(pane.getAttribute("data-gate-step"));
          pane.classList.toggle("hidden", idx !== currentStep);
        });

        paneEl.classList.remove("is-out-left");
        void paneEl.offsetWidth;
        paneEl.classList.add(dir === "backward" ? "is-in-left" : "is-in-right");
      }, 220);
    }
  };

  nameInput?.addEventListener("input", () => {
    if (!(nameInput instanceof HTMLInputElement)) return;
    clientName = nameInput.value;
    const hasName = clientName.trim().length > 0;
    nameInput.classList.toggle("has-pink-glow", hasName);
    if (hasName) setFeedback("");
    syncCompletionGate();
  });

  careBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      clientCare = btn.getAttribute("data-gate-care") || "";
      careBtns.forEach((b) => {
        if (!(b instanceof HTMLElement)) return;
        b.classList.toggle("is-selected", b === btn);
      });
      setFeedback("");
      syncCompletionGate();
    });
  });

  dateInput?.addEventListener("change", () => {
    if (!(dateInput instanceof HTMLInputElement)) return;
    clientDate = dateInput.value;

    if (dateBadgeEl instanceof HTMLElement) {
      if (clientDate) {
        const formattedDate = formatDateFR(clientDate);
        dateBadgeEl.className = "kat-gate-date-badge";
        dateBadgeEl.innerHTML = `
          <svg class="w-6 h-6 shrink-0" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <circle
              class="kat-gate-circle-anim"
              cx="18"
              cy="18"
              r="14"
              stroke="#d9a6a6"
              stroke-width="2"
            />
            <path
              class="kat-gate-check-anim"
              d="M12.5 18.5L16.2 22.2L23.8 14.2"
              stroke="#c5a46d"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span>Date choisie : <strong class="text-burgundy">${formattedDate}</strong></span>
        `;
      } else {
        dateBadgeEl.className = "hidden";
        dateBadgeEl.innerHTML = "";
      }
    }

    setFeedback("");
    syncCompletionGate();
  });

  prevBtn?.addEventListener("click", () =>
    goToStep(currentStep - 1, "backward"),
  );

  nextBtn?.addEventListener("click", () => {
    if (currentStep < 3) {
      goToStep(currentStep + 1, "forward");
      return;
    }

    if (!clientName.trim()) {
      setFeedback("Merci d’indiquer votre nom complet (étape 1).");
      return;
    }
    if (!clientCare) {
      setFeedback("Merci de choisir une prestation (étape 2).");
      return;
    }
    if (!clientDate) {
      setFeedback("Merci de choisir une date (étape 3).");
      return;
    }

    syncCompletionGate();
  });

  const revealSectionCard = () => {
    if (headerEl instanceof HTMLElement) {
      headerEl.classList.add("is-active");
    }
    if (cardEl instanceof HTMLElement) {
      cardEl.classList.add("is-entered");
    }
  };

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealSectionCard();
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealSectionCard();
            io.disconnect();
          }
        });
      },
      { threshold: 0.14 },
    );
    io.observe(reservationSection);
  }

  let handlePointerMove = null;
  let handlePointerLeave = null;
  let initParticles = null;

  if (canvas instanceof HTMLCanvasElement && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    const particleColors = ["#d9a6a6", "#b8757d", "#c5a46d"];
    const pointer = { x: -9999, y: -9999 };
    let particles = [];
    let width = 0;
    let height = 0;

    const resizeCanvas = () => {
      const rect = reservationSection.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };

    initParticles = () => {
      resizeCanvas();
      const count = width < 640 ? 16 : 24;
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

    handlePointerMove = (e) => {
      const rect = reservationSection.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    reservationSection.addEventListener("pointermove", handlePointerMove);
    reservationSection.addEventListener("pointerleave", handlePointerLeave);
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
  }

  window.addEventListener("beforeunload", () => {
    window.clearTimeout(stepTimer);
    if (rafId) window.cancelAnimationFrame(rafId);
    if (handlePointerMove) {
      reservationSection.removeEventListener("pointermove", handlePointerMove);
    }
    if (handlePointerLeave) {
      reservationSection.removeEventListener(
        "pointerleave",
        handlePointerLeave,
      );
    }
    if (initParticles) {
      window.removeEventListener("resize", initParticles);
    }
  });
}
