(function initManjahHeroShortcuts() {
  // Atur daftar tombol shortcut di satu tempat (mudah diubah kapan saja)
  const DEFAULT_SHORTCUTS = [
    {
      label: "Lihat Paket",
      href: "#paket",
      variant: "primary",
      icon: "package",
    },
    {
      label: "Cerita MANJAH",
      href: "./overview/story.html",
      variant: "secondary",
      icon: "story",
    },
    {
      label: "Layanan",
      href: "./overview/services.html",
      variant: "secondary",
      icon: "services",
    },
    {
      label: "MANJAH Squad",
      href: "./crew-profiling/index.html",
      variant: "secondary",
      icon: "squad",
    },
  ];

  const ICONS = {
    package:
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>',
    story:
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>',
    services:
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
    squad:
      '<svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderHeroShortcuts(items) {
    const container = document.getElementById("hero-shortcut-buttons");
    if (!container) return;

    const list = Array.isArray(items) && items.length ? items : DEFAULT_SHORTCUTS;

    container.className = "grid grid-cols-4 gap-2 sm:gap-2.5 pt-1 max-w-xl";

    container.innerHTML = list
      .map((btn) => {
        const isPrimary = btn.variant === "primary";
        const cardCls = isPrimary
          ? "bg-gold hover:bg-gold-light text-plum-950 border border-gold-light shadow-md"
          : "bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm";
        const iconHtml = ICONS[btn.icon] || ICONS.package;
        const targetAttr = btn.external ? ' target="_blank" rel="noopener noreferrer"' : "";

        return `
          <a
            href="${escapeHtml(btn.href)}"
            class="group flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2.5 text-center transition-all active:scale-[0.98] ${cardCls}"${targetAttr}
          >
            <span class="flex h-6 w-6 items-center justify-center transition-transform group-hover:-translate-y-0.5">
              ${iconHtml}
            </span>
            <span class="text-[10px] sm:text-[11px] font-extrabold leading-tight tracking-tight line-clamp-1">
              ${escapeHtml(btn.label)}
            </span>
          </a>
        `;
      })
      .join("");
  }

  window.MANJAH_HERO_SHORTCUTS = DEFAULT_SHORTCUTS;
  window.renderManjahHeroShortcuts = renderHeroShortcuts;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => renderHeroShortcuts(window.MANJAH_HERO_SHORTCUTS), {
      once: true,
    });
  } else {
    renderHeroShortcuts(window.MANJAH_HERO_SHORTCUTS);
  }
})();