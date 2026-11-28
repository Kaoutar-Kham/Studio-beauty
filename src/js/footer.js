export function initFooter() {
  const footerEl =
    document.querySelector("footer") || document.querySelector("#footer");
  if (!(footerEl instanceof HTMLElement)) return;

  if (!document.querySelector("#katryna-footer-luxury-styles")) {
    const style = document.createElement("style");
    style.id = "katryna-footer-luxury-styles";
    style.textContent = `
      @keyframes katFootLetterMaskUp {
        0% {
          opacity: 0;
          transform: translate3d(0, 108%, 0);
        }
        100% {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
      }

      @keyframes katFootBrandShine {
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
          transform: translate3d(245%, 0, 0) skewX(-20deg);
          opacity: 0;
        }
      }

      @keyframes katFootFadeUpItem {
        0% {
          opacity: 0;
          transform: translate3d(0, 14px, 0);
        }
        100% {
          opacity: 1;
          transform: translate3d(0, 0, 0);
        }
      }

      @keyframes katFootIconBounceIn {
        0% {
          opacity: 0;
          transform: translate3d(0, 14px, 0) scale(0.86);
        }
        65% {
          opacity: 1;
          transform: translate3d(0, -4px, 0) scale(1.04);
        }
        100% {
          opacity: 1;
          transform: translate3d(0, 0, 0) scale(1);
        }
      }

      .kat-foot-shell {
        position: relative;
        background: linear-gradient(180deg, #431820 0%, #351118 100%);
        color: #f8f1ed;
        overflow: hidden;
        opacity: 0;
        transform: translate3d(0, 32px, 0);
        transition:
          opacity 0.85s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
        will-change: transform, opacity;
      }

      .kat-foot-shell.is-in-view {
        opacity: 1;
        transform: translate3d(0, 0, 0);
      }

      .kat-foot-top-pink-glow {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: linear-gradient(
          90deg,
          rgba(217, 166, 166, 0.15),
          rgba(217, 166, 166, 0.9),
          rgba(197, 164, 109, 0.95),
          rgba(217, 166, 166, 0.9),
          rgba(217, 166, 166, 0.15)
        );
        box-shadow: 0 2px 24px rgba(217, 166, 166, 0.55);
        pointer-events: none;
        z-index: 5;
      }

      .kat-foot-brand-wrap {
        position: relative;
        display: inline-block;
        overflow: hidden;
        padding: 0.15em 0.35em;
      }

      .kat-foot-letter-mask {
        display: inline-block;
        overflow: hidden;
        vertical-align: bottom;
        line-height: 1.15;
      }

      .kat-foot-letter-inner {
        display: inline-block;
        opacity: 0;
        transform: translate3d(0, 108%, 0);
        will-change: transform, opacity;
      }

      .kat-foot-shell.is-in-view .kat-foot-letter-inner {
        animation: katFootLetterMaskUp 0.58s cubic-bezier(0.22, 1, 0.36, 1) var(--kat-fl-delay, 0.15s) forwards;
      }

      .kat-foot-brand-shine {
        position: absolute;
        top: -10%;
        bottom: -10%;
        left: 0;
        width: 36%;
        background: linear-gradient(
          90deg,
          rgba(248, 241, 237, 0) 0%,
          rgba(248, 241, 237, 0.58) 45%,
          rgba(197, 164, 109, 0.52) 55%,
          rgba(248, 241, 237, 0) 100%
        );
        opacity: 0;
        pointer-events: none;
      }

      .kat-foot-shell.is-in-view .kat-foot-brand-shine {
        animation: katFootBrandShine 1.05s cubic-bezier(0.22, 1, 0.36, 1) var(--kat-fshine-delay, 0.95s) forwards;
      }

      .kat-foot-seq-item {
        opacity: 0;
        transform: translate3d(0, 14px, 0);
        will-change: transform, opacity;
      }

      .kat-foot-shell.is-in-view .kat-foot-seq-item {
        animation: katFootFadeUpItem 0.6s cubic-bezier(0.22, 1, 0.36, 1) var(--kat-fseq-delay, 1.1s) forwards;
      }

      .kat-foot-nav-link {
        position: relative;
        display: inline-block;
        color: rgba(248, 241, 237, 0.82);
        transition: color 0.3s ease;
      }

      .kat-foot-nav-link::after {
        content: "";
        position: absolute;
        left: 0;
        bottom: -4px;
        width: 100%;
        height: 1.5px;
        background: linear-gradient(90deg, #d9a6a6, #c5a46d);
        transform: scaleX(0);
        transform-origin: left center;
        transition: transform 0.36s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .kat-foot-nav-link:hover,
      .kat-foot-nav-link:focus-visible {
        outline: none;
        color: #ffffff;
      }

      .kat-foot-nav-link:hover::after,
      .kat-foot-nav-link:focus-visible::after {
        transform: scaleX(1);
      }

      .kat-foot-social-item {
        opacity: 0;
        transform: translate3d(0, 14px, 0) scale(0.86);
        will-change: transform, opacity;
      }

      .kat-foot-shell.is-in-view .kat-foot-social-item {
        animation: katFootIconBounceIn 0.62s cubic-bezier(0.22, 1, 0.36, 1) var(--kat-fsoc-delay, 1.55s) forwards;
      }

      .kat-foot-social-btn {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2.65rem;
        height: 2.65rem;
        border-radius: 9999px;
        background-color: rgba(248, 241, 237, 0.08);
        color: #f8f1ed;
        border: 1px solid rgba(197, 164, 109, 0.55);
        transition:
          transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
          background-color 0.32s ease,
          border-color 0.32s ease,
          box-shadow 0.32s ease,
          color 0.32s ease;
      }

      .kat-foot-social-btn:hover,
      .kat-foot-social-btn:focus-visible {
        outline: none;
        transform: translate3d(0, -4px, 0);
        background-color: rgba(217, 166, 166, 0.22);
        border-color: #d9a6a6;
        color: #ffffff;
        box-shadow: 0 10px 24px -6px rgba(217, 166, 166, 0.55);
      }

      @media (prefers-reduced-motion: reduce) {
        .kat-foot-shell,
        .kat-foot-letter-inner,
        .kat-foot-brand-shine,
        .kat-foot-seq-item,
        .kat-foot-social-item,
        .kat-foot-nav-link,
        .kat-foot-nav-link::after,
        .kat-foot-social-btn {
          animation: none !important;
          opacity: 1 !important;
          transform: none !important;
          transition: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  const brandName = "Katryna Beauty Studio";
  const brandChars = Array.from(brandName);
  const startLetterDelay = 0.16;
  const letterStep = 0.032;
  const shineDelay = Number(
    (startLetterDelay + brandChars.length * letterStep + 0.14).toFixed(2),
  );
  const contactDelay = Number((shineDelay + 0.25).toFixed(2));
  const navDelay = Number((contactDelay + 0.22).toFixed(2));
  const socialBaseDelay = Number((navDelay + 0.24).toFixed(2));
  const copyrightDelay = Number((socialBaseDelay + 0.36).toFixed(2));

  const navLinks = [
    { label: "Accueil", href: "#hero" },
    { label: "À propos", href: "#about" },
    { label: "Nos prestations", href: "#services" },
    { label: "Réserver", href: "#reservation" },
  ];

  const socials = [
    {
      name: "Instagram",
      href: "https://instagram.com",
      icon: `<path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.8A3.95 3.95 0 0 0 3.8 7.75v8.5a3.95 3.95 0 0 0 3.95 3.95h8.5a3.95 3.95 0 0 0 3.95-3.95v-8.5a3.95 3.95 0 0 0-3.95-3.95h-8.5Zm8.95 1.35a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Z" />`,
    },
    {
      name: "faecbook",
      href: "https://faecbook.com",
      icon: `<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .57.04.83.12V9.4a6.33 6.33 0 0 0-.83-.05A6.34 6.34 0 0 0 3.15 15.7a6.34 6.34 0 0 0 10.86 4.43v-7.15a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1 .81.07V6.69Z" />`,
    },
    {
      name: "WhatsApp",
      href: "https://wa.me/212622423794",
      icon: `<path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 5.99L0 24l6.22-1.63a11.93 11.93 0 0 0 5.84 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.21-3.52-8.42Zm-8.45 18.37h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.69.97.99-3.6-.24-.37a9.88 9.88 0 0 1-1.52-5.3c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.84 9.84 0 0 1 2.9 7c0 5.46-4.45 9.92-9.91 9.92Zm5.43-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />`,
    },
  ];

  footerEl.className = "kat-foot-shell pt-16 pb-10";

  footerEl.innerHTML = `
    <div class="kat-foot-top-pink-glow" aria-hidden="true"></div>

    <div class="relative z-10 container mx-auto px-6 lg:px-14 max-w-6xl">
      <!-- CENTERED SALON NAME WITH MASK REVEAL + ROSE-GOLD SHINE -->
      <div class="text-center mb-12">
        <div class="kat-foot-brand-wrap" style="--kat-fshine-delay: ${shineDelay}s;">
          <p class="font-heading text-3xl sm:text-4xl lg:text-[42px] text-cream font-normal tracking-wide">
            ${brandChars
              .map((ch, i) => {
                const delay = (startLetterDelay + i * letterStep).toFixed(3);
                const glyph = ch === " " ? "&nbsp;" : ch;
                return `<span class="kat-foot-letter-mask"><span class="kat-foot-letter-inner" style="--kat-fl-delay:${delay}s;">${glyph}</span></span>`;
              })
              .join("")}
          </p>
          <span class="kat-foot-brand-shine" aria-hidden="true"></span>
        </div>
      </div>

      <!-- CONTACT INFO, NAVIGATION LINKS & SOCIAL ICONS -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-10 items-start text-center md:text-left pb-12 border-b border-gold/25">
        <!-- CONTACT DETAILS -->
        <div class="kat-foot-seq-item space-y-2 text-xs sm:text-sm text-cream/85 font-body leading-relaxed" style="--kat-fseq-delay: ${contactDelay}s;">
          <p class="text-[10px] uppercase tracking-[0.28em] text-pink font-semibold mb-3">
            Contact &amp; Horaires
          </p>
          <p>n°8, Ave du 29 Février, Agadir 80000</p>
          <p>Tél : 0622-423794</p>
          <p>Email : katerynakochysh@gmail.com</p>
          <p>Lun – Sam : 09:30 – 19:30</p>
        </div>

        <!-- NAVIGATION LINKS -->
        <div class="kat-foot-seq-item md:text-center" style="--kat-fseq-delay: ${navDelay}s;">
          <p class="text-[10px] uppercase tracking-[0.28em] text-pink font-semibold mb-3">
            Navigation
          </p>
          <ul class="flex flex-wrap justify-center gap-x-6 gap-y-2.5 font-body text-xs sm:text-sm">
            ${navLinks
              .map(
                (link) => `
                  <li>
                    <a href="${link.href}" class="kat-foot-nav-link">${link.label}</a>
                  </li>
                `,
              )
              .join("")}
          </ul>
        </div>

        <!-- SOCIAL MEDIA ICONS -->
        <div class="kat-foot-seq-item md:text-right">
          <p class="text-[10px] uppercase tracking-[0.28em] text-pink font-semibold mb-3" style="--kat-fseq-delay: ${navDelay}s;">
            Réseaux sociaux
          </p>
          <div class="flex items-center justify-center md:justify-end gap-3.5">
            ${socials
              .map((soc, idx) => {
                const sDelay = (socialBaseDelay + idx * 0.1).toFixed(2);
                const isExternal = soc.href.startsWith("http");
                return `
                  <span class="kat-foot-social-item" style="--kat-fsoc-delay:${sDelay}s;">
                    <a
                      href="${soc.href}"
                      ${isExternal ? 'target="_blank" rel="noopener noreferrer"' : ""}
                      aria-label="${soc.name} — Katryna Beauty Studio"
                      class="kat-foot-social-btn"
                    >
                      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        ${soc.icon}
                      </svg>
                    </a>
                  </span>
                `;
              })
              .join("")}
          </div>
        </div>
      </div>

      <!-- COPYRIGHT -->
      <div class="kat-foot-seq-item pt-7 text-center font-body text-xs text-cream/70" style="--kat-fseq-delay: ${copyrightDelay}s;">
        © 2026 Katryna Beauty Studio. Tous droits réservés.
      </div>
    </div>
  `;

  const revealFooter = () => {
    footerEl.classList.add("is-in-view");
  };

  if (!("IntersectionObserver" in window)) {
    revealFooter();
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealFooter();
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -20px 0px",
      },
    );
    observer.observe(footerEl);
  }
}
