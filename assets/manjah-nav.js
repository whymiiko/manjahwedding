(function initManjahNav() {
  const headerMount = document.getElementById("manjah-header-mount");
  const bottomMount = document.getElementById("manjah-bottom-nav-mount");
  if (!headerMount && !bottomMount) return;

  function detectRootPrefix() {
    const scriptEl =
      document.currentScript ||
      document.querySelector('script[src*="manjah-nav.js"]');
    const rawSrc = (scriptEl && scriptEl.getAttribute("src")) || "";

    if (rawSrc.startsWith("../")) return "../";
    if (rawSrc.startsWith("./") || rawSrc.startsWith("assets/")) return "";

    const pathname = (window.location.pathname || "").replace(/\\/g, "/");
    if (/\/(form-manjah|vendor-profiling|crew-profiling|appointment|cek-kode|overview)(\/|$)/i.test(pathname)) {
      return "../";
    }
    return "";
  }

  const rootPrefix = detectRootPrefix();

  function buildTargetUrl(relPath, hashValue = "") {
    const cleanRel = String(relPath || "").replace(/^\/+/, "");
    const base = `${rootPrefix}${cleanRel}`;
    if (!hashValue) return base;
    return `${base}#kode=${encodeURIComponent(hashValue)}`;
  }

  const formHref = buildTargetUrl("form-manjah/index.html");
  const cekKodeHref = buildTargetUrl("cek-kode/index.html");

  const mode = document.body.dataset.navMode || "default"; // "landing" | "form" | "default"
  const rawActiveNav = (document.body.dataset.activeNav || "").trim().toLowerCase();
  const activeNav = rawActiveNav === "crew" ? "squad" : rawActiveNav;

  const isTransparentHeroNav =
    document.body.dataset.navTransparent === "true" ||
    Boolean(document.querySelector("[data-hero-video-nav]"));

  const navTree = [
    {
      key: "tentang",
      label: "Tentang Manjah",
      children: [
        { label: "Cerita Manjah", href: `${rootPrefix}overview/story.html` },
        { label: "Layanan", href: `${rootPrefix}overview/services.html` },
      ],
    },
    {
      key: "paket",
      label: "Paket",
      children: [
        { label: "Paket Kapasitas (Pax)", href: `${rootPrefix}index.html#paket`, mode: "pax" },
        { label: "Kalkulator Estimasi", href: `${rootPrefix}index.html#kalkulator` },
      ],
    },
    {
      key: "performa",
      label: "Portofolio & Vendor",
      children: [
        { label: "Cerita Klien", href: `${rootPrefix}index.html#portofolio` },
        { label: "Profiling Vendor", href: `${rootPrefix}vendor-profiling/index.html` },
      ],
    },
    {
      key: "squad",
      label: "Squad",
      href: `${rootPrefix}crew-profiling/index.html`,
    },
    {
      key: "formulir",
      label: "Formulir",
      href: formHref,
      isForm: true,
    },
    {
      key: "janji",
      label: "Janji Temu",
      href: `${rootPrefix}appointment/index.html`,
    },
    {
      key: "kontak",
      label: "Kontak",
      href: `${rootPrefix}index.html#kontak`,
    },
  ];

  const primaryCtaHtml =
    mode === "landing"
      ? `<a href="${formHref}" data-manjah-form-link data-source="Navbar Konsultasi Gratis" class="hidden sm:inline-flex rounded-full bg-gold hover:bg-gold-light text-plum-950 text-xs font-bold px-4 py-2 transition-colors whitespace-nowrap">Konsultasi Gratis</a>`
      : `<a href="${formHref}" data-manjah-form-link data-source="Navbar Formulir" class="hidden sm:inline-flex rounded-full bg-plum-950 hover:bg-plum-900 text-white text-xs font-semibold px-3.5 py-2 transition-colors whitespace-nowrap">Formulir</a>`;

  const headerClasses = isTransparentHeroNav
    ? "fixed top-0 inset-x-0 z-40 bg-transparent text-white border-b border-transparent transition-all duration-300"
    : "sticky top-0 z-40 bg-plum-950 text-white border-b border-white/10 shadow-sm";

  try {
    if (headerMount) {
      try {
        const currentPath = (window.location.pathname || "").replace(/\\/g, "/");
        headerMount.innerHTML = `
          <header id="manjah-site-header" class="${headerClasses}">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
              <a href="${rootPrefix}index.html" class="flex items-center gap-3 shrink-0" aria-label="Beranda MANJAH">
                <div class="relative h-12 w-12 rounded-full overflow-hidden border border-gold/50 bg-plum-900 text-gold font-serif font-bold flex items-center justify-center">
                  <span class="text-base select-none">M</span>
                  <img
                    src="${rootPrefix}images/logo.png"
                    alt="Logo MANJAH"
                    class="absolute inset-0 w-full h-full object-cover"
                    onerror="this.style.display='none'"
                  />
                </div>
                <div class="leading-tight">
                  <p class="font-serif font-bold text-white text-lg tracking-tight">MANJAH</p>
                  <p class="text-[11px] text-plum-100/75">Wedding Organizer &amp; Planner</p>
                </div>
              </a>

              <nav id="manjah-desktop-nav" aria-label="Navigasi utama" class="hidden md:flex items-center gap-6 text-sm font-semibold">
                ${navTree
                  .map((item, idx) => {
                    const isOverviewMatch =
                      item.key === "tentang" &&
                      (activeNav === "cerita" ||
                        activeNav === "layanan" ||
                        activeNav === "tentang" ||
                        /\/overview\/(story|services)\.html/i.test(currentPath));

                    const isActive = Boolean(
                      isOverviewMatch ||
                        (activeNav &&
                          (activeNav === item.key ||
                            (item.key === "performa" && activeNav === "vendor") ||
                            (Array.isArray(item.children) &&
                              item.children.some((c) => c.href.toLowerCase().includes(activeNav)))))
                    );

                    if (item.children && item.children.length) {
                      return `
                        <div class="relative" data-nav-dropdown="${idx}">
                          <button
                            type="button"
                            data-nav-trigger
                            aria-expanded="false"
                            class="group inline-flex items-center gap-1.5 py-2 border-b-2 transition-colors whitespace-nowrap ${
                              isActive
                                ? "border-gold text-white"
                                : "border-transparent text-white/85 hover:text-white"
                            }"
                          >
                            <span>${item.label}</span>
                            <svg data-nav-chevron class="w-3.5 h-3.5 transition-transform duration-200" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2">
                              <path stroke-linecap="round" stroke-linejoin="round" d="M6 8l4 4 4-4" />
                            </svg>
                          </button>

                          <div
                            data-nav-menu
                            class="hidden absolute left-0 top-full mt-2 w-56 rounded-2xl bg-white text-plum-950 shadow-2xl border border-plum-100 py-2 z-50"
                          >
                            ${item.children
                              .map(
                                (child) => `
                                  <a
                                    href="${child.href}"
                                    ${child.mode ? `data-pkg-mode="${child.mode}"` : ""}
                                    class="block px-4 py-2.5 text-sm font-medium text-ink hover:bg-plum-50 hover:text-plum-950 transition-colors"
                                  >
                                    ${child.label}
                                  </a>
                                `
                              )
                              .join("")}
                          </div>
                        </div>
                      `;
                    }

                    return `
                      <a
                        href="${item.href}"
                        ${item.isForm ? `data-manjah-form-link data-source="Navbar Formulir"` : ""}
                        class="py-2 border-b-2 transition-colors whitespace-nowrap ${
                          isActive
                            ? "border-gold text-white"
                            : "border-transparent text-white/85 hover:text-white"
                        }"
                      >
                        ${item.label}
                      </a>
                    `;
                  })
                  .join("")}
              </nav>

              <div class="flex items-center gap-2 shrink-0">
                <a
                  id="open-lookup-btn"
                  href="${cekKodeHref}"
                  class="rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3.5 py-2 transition-colors whitespace-nowrap"
                >
                  🔑 Buka ID Booking
                </a>
                ${primaryCtaHtml}
              </div>
            </div>
          </header>
        `;

        const siteHeader = document.getElementById("manjah-site-header");
        if (isTransparentHeroNav && siteHeader) {
          const heroTarget =
            document.querySelector("[data-hero-video-nav]") ||
            document.querySelector("header.relative");

          const syncNavTransparency = () => {
            const threshold = heroTarget
              ? Math.max(80, heroTarget.offsetHeight - 110)
              : 120;
            const scrolledPastHero = (window.scrollY || window.pageYOffset || 0) >= threshold;

            siteHeader.classList.toggle("bg-transparent", !scrolledPastHero);
            siteHeader.classList.toggle("border-transparent", !scrolledPastHero);

            siteHeader.classList.toggle("bg-plum-950/95", scrolledPastHero);
            siteHeader.classList.toggle("backdrop-blur-md", scrolledPastHero);
            siteHeader.classList.toggle("border-white/10", scrolledPastHero);
            siteHeader.classList.toggle("shadow-sm", scrolledPastHero);
          };

          window.addEventListener("scroll", syncNavTransparency, { passive: true });
          window.addEventListener("resize", syncNavTransparency, { passive: true });
          syncNavTransparency();
        }

        const dropdowns = Array.from(headerMount.querySelectorAll("[data-nav-dropdown]"));
        const closeAllDropdowns = (exceptEl = null) => {
          dropdowns.forEach((dd) => {
            if (dd === exceptEl) return;
            const trigger = dd.querySelector("[data-nav-trigger]");
            const menu = dd.querySelector("[data-nav-menu]");
            const chevron = dd.querySelector("[data-nav-chevron]");
            menu?.classList.add("hidden");
            trigger?.setAttribute("aria-expanded", "false");
            trigger?.classList.remove("border-gold", "text-white");
            chevron?.classList.remove("rotate-180");
          });
        };

        dropdowns.forEach((dd) => {
          const trigger = dd.querySelector("[data-nav-trigger]");
          const menu = dd.querySelector("[data-nav-menu]");
          const chevron = dd.querySelector("[data-nav-chevron]");

          trigger?.addEventListener("click", (e) => {
            e.stopPropagation();
            const willOpen = menu?.classList.contains("hidden");
            closeAllDropdowns(dd);
            menu?.classList.toggle("hidden", !willOpen);
            trigger.setAttribute("aria-expanded", String(Boolean(willOpen)));
            trigger.classList.toggle("border-gold", Boolean(willOpen));
            chevron?.classList.toggle("rotate-180", Boolean(willOpen));
          });

          menu?.addEventListener("click", (e) => {
            const link = e.target.closest("a[data-pkg-mode]");
            if (link && typeof window.switchPackageMode === "function") {
              window.switchPackageMode(link.dataset.pkgMode);
            }
            closeAllDropdowns();
          });
        });

        document.addEventListener("click", (e) => {
          if (!e.target.closest("[data-nav-dropdown]")) {
            closeAllDropdowns();
          }
        });
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape") closeAllDropdowns();
        });
      } catch (err) {
        console.error("[manjah-nav] Header render error:", err);
      }
    }

    if (bottomMount) {
      try {
        const mobileItems = [
          {
            key: "paket",
            label: "Paket",
            href: `${rootPrefix}index.html#paket`,
            icon: `<path d="M12 3L2 8l10 5 10-5-10-5z"/><path d="M2 12l10 5 10-5"/><path d="M2 16l10 5 10-5"/>`,
          },
          {
            key: "squad",
            label: "Squad",
            href: `${rootPrefix}crew-profiling/index.html`,
            icon: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
          },
          {
            key: "vendor",
            label: "Vendor",
            href: `${rootPrefix}vendor-profiling/index.html`,
            icon: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>`,
          },
          {
            key: "formulir",
            label: "Formulir",
            href: formHref,
            icon: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>`,
            isForm: true,
          },
          {
            key: "janji",
            label: "Janji Temu",
            href: `${rootPrefix}appointment/index.html`,
            icon: `<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>`,
          },
          {
            key: "kontak",
            label: "Kontak",
            href: `${rootPrefix}index.html#kontak`,
            icon: `<path d="M21 15a4 4 0 0 1-4 4H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>`,
          },
        ];

        function resolveActiveMobileKey() {
          const attrRaw = (document.body.dataset.activeNav || "").trim().toLowerCase();
          const attrMapped = attrRaw === "crew" ? "squad" : attrRaw;
          if (attrMapped) return attrMapped;

          const pathname = (window.location.pathname || "").toLowerCase();
          if (pathname.includes("crew-profiling")) return "squad";
          if (pathname.includes("vendor-profiling")) return "vendor";
          if (pathname.includes("form-manjah")) return "formulir";
          if (pathname.includes("appointment")) return "janji";

          const hash = (window.location.hash || "").toLowerCase();
          if (hash === "#paket" || hash === "#kalkulator") return "paket";
          if (hash === "#kontak") return "kontak";
          return "";
        }

        function renderBottomNav() {
          const currentKey = resolveActiveMobileKey();
          bottomMount.innerHTML = `
            <nav
              id="manjah-bottom-nav"
              aria-label="Navigasi mobile bawah"
              class="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-plum-100 pb-[env(safe-area-inset-bottom)]"
            >
              <div class="grid grid-cols-6 gap-0.5 px-1.5 py-1.5 text-[10px] font-semibold">
                ${mobileItems
                  .map((item) => {
                    const isActive = currentKey === item.key;
                    const cls = isActive
                      ? "bg-plum-950 text-gold font-bold shadow-sm"
                      : "text-plum-900 hover:bg-plum-50";
                    const iconCls = isActive
                      ? "h-4 w-4 mb-0.5 text-gold"
                      : "h-4 w-4 mb-0.5 text-plum-900";
                    const extraAttr = item.isForm ? `data-manjah-form-link data-source="Mobile Nav Formulir"` : "";
                    const currentAttr = isActive ? `aria-current="page"` : "";
                    return `
                      <a href="${item.href}" ${extraAttr} ${currentAttr} class="flex flex-col items-center justify-center rounded-xl py-1 transition-colors ${cls}">
                        <svg class="${iconCls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${item.icon}</svg>
                        <span>${item.label}</span>
                      </a>
                    `;
                  })
                  .join("")}
              </div>
            </nav>
          `;
        }

        renderBottomNav();
        window.addEventListener("hashchange", renderBottomNav);
        window.addEventListener("manjah:active-nav-change", renderBottomNav);
      } catch (err) {
        console.error("[manjah-nav] Bottom nav render error:", err);
      }
    }
  } finally {
    document.dispatchEvent(new CustomEvent("manjah:nav-ready"));
  }

  document.addEventListener(
    "click",
    (e) => {
      const btn = e.target.closest("#open-lookup-btn");
      if (!btn) return;
      e.preventDefault();
      e.stopImmediatePropagation();

      const code =
        (document.getElementById("booking-code-input")?.value || "")
          .trim()
          .toUpperCase() ||
        (sessionStorage.getItem("manjah_active_booking_code") || "")
          .trim()
          .toUpperCase();

      window.location.href = buildTargetUrl("cek-kode/index.html", code);
    },
    true
  );

  // Sembunyikan header & bottom nav saat modal terbuka (baik via helper maupun overflow-hidden)
  if (!document.getElementById("manjah-nav-modal-style")) {
    const style = document.createElement("style");
    style.id = "manjah-nav-modal-style";
    style.textContent = `
      body.manjah-modal-open #manjah-header-mount,
      body.manjah-modal-open #manjah-bottom-nav-mount,
      body.manjah-modal-auto-hidden #manjah-header-mount,
      body.manjah-modal-auto-hidden #manjah-bottom-nav-mount {
        display: none !important;
      }
    `;
    document.head.appendChild(style);
  }

  window.setManjahNavHidden = function setManjahNavHidden(hidden) {
    document.body.classList.toggle("manjah-modal-open", Boolean(hidden));
  };

  function hasVisibleModal() {
    return Boolean(
      document.querySelector(
        '[role="dialog"]:not(.hidden), [aria-modal="true"]:not(.hidden), #manjah-vendor-modal:not(.hidden), #mhv-vendor-modal:not(.hidden)'
      )
    );
  }

  function syncNavWithModal() {
    const lockedByOverflow = document.body.classList.contains("overflow-hidden");
    const shouldHide = lockedByOverflow || hasVisibleModal();
    document.body.classList.toggle("manjah-modal-auto-hidden", shouldHide);
  }

  const bodyObserver = new MutationObserver(syncNavWithModal);
  bodyObserver.observe(document.body, {
    attributes: true,
    attributeFilter: ["class"],
  });
  document.addEventListener("DOMContentLoaded", syncNavWithModal, { once: true });

  // Tombol panah atas (scroll ke atas otomatis)
  if (!document.getElementById("manjah-scroll-top-style")) {
    const scrollStyle = document.createElement("style");
    scrollStyle.id = "manjah-scroll-top-style";
    scrollStyle.textContent = `
      body.manjah-modal-open #manjah-scroll-top-btn,
      body.manjah-modal-auto-hidden #manjah-scroll-top-btn {
        display: none !important;
      }
    `;
    document.head.appendChild(scrollStyle);
  }

  let scrollTopBtn = document.getElementById("manjah-scroll-top-btn");
  if (!scrollTopBtn) {
    scrollTopBtn = document.createElement("button");
    scrollTopBtn.id = "manjah-scroll-top-btn";
    scrollTopBtn.type = "button";
    scrollTopBtn.setAttribute("aria-label", "Kembali ke atas");
    scrollTopBtn.title = "Kembali ke atas";
    scrollTopBtn.className =
      "hidden fixed bottom-24 md:bottom-6 right-5 z-40 h-11 w-11 rounded-full bg-gold hover:bg-gold/90 text-plum-950 border-2 border-plum-900 shadow-xl items-center justify-center transition-all duration-200";
    scrollTopBtn.innerHTML = `
      <svg class="h-5 w-5 stroke-plum-950" viewBox="0 0 24 24" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 15l-6-6-6 6" />
      </svg>
    `;
    document.body.appendChild(scrollTopBtn);
  }

  function syncScrollTopBtn() {
    if (!scrollTopBtn) return;
    const show = (window.scrollY || window.pageYOffset || 0) > 260;
    scrollTopBtn.classList.toggle("hidden", !show);
    scrollTopBtn.classList.toggle("flex", show);
  }

  scrollTopBtn.addEventListener("click", () => {
    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  });

  window.addEventListener("scroll", syncScrollTopBtn, { passive: true });
  syncScrollTopBtn();
})();