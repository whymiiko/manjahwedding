(function initManjahNav() {
  const headerMount = document.getElementById("manjah-header-mount");
  const bottomMount = document.getElementById("manjah-bottom-nav-mount");
  if (!headerMount && !bottomMount) return;

  const pathname = window.location.pathname.replace(/\\/g, "/");
  const isSubfolder = /\/(form-manjah|vendor-profiling|appointment|cek-kode)\//i.test(pathname);
  const rootPrefix = isSubfolder ? "../" : "";

  const isFileProtocol = window.location.protocol === "file:";
  const formHref = isFileProtocol
    ? "file:///E:/manjahwedding.com/form-manjah/index.html"
    : `${rootPrefix}form-manjah/index.html`;

  const mode = document.body.dataset.navMode || "default"; // "landing" | "form" | "default"
  const activeNav = document.body.dataset.activeNav || "";

  // Struktur menu desktop bergaya dropdown seperti referensi
  const navTree = [
    {
      key: "layanan",
      label: "Layanan",
      children: [
        { label: "Anti-Drama Club", href: `${rootPrefix}index.html#layanan` },
        { label: "Wedding Service", href: `${rootPrefix}index.html#paket`, mode: "detail" },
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
      ? `<a href="${formHref}" data-manjah-form-link data-source="Navbar Konsultasi Gratis" class="hidden sm:inline-flex rounded-full bg-plum-950 hover:bg-plum-900 text-white text-xs font-semibold px-4 py-2 transition-colors whitespace-nowrap">Konsultasi Gratis</a>`
      : `<a href="${formHref}" data-manjah-form-link data-source="Navbar Formulir" class="hidden sm:inline-flex rounded-full bg-plum-950 hover:bg-plum-900 text-white text-xs font-semibold px-3.5 py-2 transition-colors whitespace-nowrap">Formulir</a>`;

  if (headerMount) {
    headerMount.innerHTML = `
      <header class="sticky top-0 z-40 bg-plum-950 text-white border-b border-white/10 shadow-sm">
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
                const isActive =
                  activeNav === item.key ||
                  (item.children && item.children.some((c) => c.href.includes(activeNav) && activeNav));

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
            <button
              id="open-lookup-btn"
              type="button"
              class="rounded-full border border-white/25 bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3.5 py-2 transition-colors whitespace-nowrap"
            >
              🔑 Buka ID Booking
            </button>
            ${primaryCtaHtml}
          </div>
        </div>
      </header>
    `;

    // Interaksi dropdown desktop (klik, klik di luar, Esc, dan sinkronisasi mode paket di index.html)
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
  }

  // // Bottom Nav Mobile tetap standar 6-grid seperti yang sudah ada
  // if (bottomMount) {
  //   const mobileItems = [
  //     { key: "layanan", label: "Layanan", href: `${rootPrefix}index.html#layanan`, icon: `<path d="M4 6h16M4 12h16M4 18h10"/>` },
  //     { key: "paket", label: "Paket", href: `${rootPrefix}index.html#paket`, icon: `<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 16l9 5 9-5"/>` },
  //     { key: "kalkulator", label: "Kalkulator", href: `${rootPrefix}index.html#kalkulator`, icon: `<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h8M8 14h4M14 14h2"/>` },
  //     { key: "vendor", label: "Vendor", href: `${rootPrefix}vendor-profiling/index.html`, icon: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/>` },
  //     { key: "formulir", label: "Formulir", href: formHref, icon: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>`, isForm: true },
  //     { key: "kontak", label: "Kontak", href: `${rootPrefix}index.html#kontak`, icon: `<path d="M21 15a4 4 0 0 1-4 4H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>` },
  //   ];

  // Bottom Nav Mobile tetap standar 6-grid seperti yang sudah ada
  if (bottomMount) {
    const mobileItems = [
      { key: "paket", label: "Paket", href: `${rootPrefix}index.html#paket`, icon: `<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 16l9 5 9-5"/>` },
      { key: "kalkulator", label: "Kalkulator", href: `${rootPrefix}index.html#kalkulator`, icon: `<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h8M8 14h4M14 14h2"/>` },
      { key: "vendor", label: "Profil", href: `${rootPrefix}vendor-profiling/index.html`, icon: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/>` },
      { key: "formulir", label: "Formulir", href: formHref, icon: `<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>`, isForm: true },
      { key: "janji", label: "Janji Temu", href: `${rootPrefix}appointment/index.html`, icon: `<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>` },
      { key: "kontak", label: "Kontak", href: `${rootPrefix}index.html#kontak`, icon: `<path d="M21 15a4 4 0 0 1-4 4H7l-4 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z"/>` },
    ];

    bottomMount.innerHTML = `
      <nav
        aria-label="Navigasi mobile bawah"
        class="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-plum-100 pb-[env(safe-area-inset-bottom)]"
      >
        <div class="grid grid-cols-6 gap-0.5 px-1.5 py-1.5 text-[10px] font-semibold">
          ${mobileItems
            .map((item) => {
              const isActive = activeNav === item.key;
              const cls = isActive
                ? "bg-plum-950 text-gold font-bold"
                : "text-plum-900 hover:bg-plum-50";
              const extraAttr = item.isForm ? `data-manjah-form-link data-source="Mobile Nav Formulir"` : "";
              const currentAttr = isActive ? `aria-current="page"` : "";
              return `
                <a href="${item.href}" ${extraAttr} ${currentAttr} class="flex flex-col items-center justify-center rounded-xl py-1 ${cls}">
                  <svg class="h-4 w-4 mb-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${item.icon}</svg>
                  <span>${item.label}</span>
                </a>
              `;
            })
            .join("")}
        </div>
      </nav>
    `;
  }

  document.dispatchEvent(new CustomEvent("manjah:nav-ready"));

  document.addEventListener("click", (e) => {
  const btn = e.target.closest("#open-lookup-btn");
  if (!btn) return;
  e.preventDefault();
  window.location.href = `${rootPrefix}cek-kode/index.html`;
  });
})();