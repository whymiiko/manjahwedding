(function initManjahMotion() {
  function detectRootPrefix() {
    const scriptEl =
      document.currentScript ||
      document.querySelector('script[src*="manjah-motion.js"]');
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

  // Otomatis inject CSS jika halaman belum memuatnya
  if (!document.querySelector('link[href*="manjah-motion.css"]')) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = `${rootPrefix}assets/manjah-motion.css`;
    document.head.appendChild(link);
  }

  function autoTagTargets() {
    // Judul utama & section
    document
      .querySelectorAll("h1, h2, h3, [data-animate-title]")
      .forEach((el) => {
        if (el.closest("#manjah-header-mount, #manjah-bottom-nav-mount")) return;
        if (!el.hasAttribute("data-manjah-title")) {
          el.setAttribute("data-manjah-title", "");
        }
      });

    // Card di dalam grid/list
    document
      .querySelectorAll("article, [data-manjah-card]")
      .forEach((card) => {
        if (card.closest("#manjah-header-mount, #manjah-bottom-nav-mount")) return;
        if (!card.hasAttribute("data-manjah-card")) {
          card.setAttribute("data-manjah-card", "");
        }
      });

    // Stagger otomatis per grup parent
    const groups = new Map();
    document.querySelectorAll("[data-manjah-card]").forEach((card) => {
      const parent = card.parentElement || document.body;
      const idx = groups.get(parent) || 0;
      if (!card.style.getPropertyValue("--manjah-delay")) {
        card.style.setProperty("--manjah-delay", `${Math.min(idx * 90, 450)}ms`);
      }
      groups.set(parent, idx + 1);
    });
  }

  function revealVisibleNow(targets) {
    const vh = window.innerHeight || document.documentElement.clientHeight || 800;
    targets.forEach((el) => {
      if (el.classList.contains("is-inview")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96 && rect.bottom > 0) {
        el.classList.add("is-inview");
      }
    });
  }

  function run() {
    initBannerHoverReveal();
    autoTagTargets();
    const targets = Array.from(
      document.querySelectorAll("[data-manjah-title], [data-manjah-card]")
    );
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-inview"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach((el) => observer.observe(el));

    // Fallback saat load & scroll agar elemen yang sudah terlihat tidak tertinggal
    revealVisibleNow(targets);
    window.addEventListener("scroll", () => revealVisibleNow(targets), { passive: true });
    window.addEventListener("resize", () => revealVisibleNow(targets), { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }

  function initBannerHoverReveal() {
    const containers = document.querySelectorAll("[data-hover-scope]");
    if (!containers.length) return;

    const coarsePointer =
      window.matchMedia && window.matchMedia("(hover: none), (pointer: coarse)").matches;

    containers.forEach((scope) => {
      const targets = scope.querySelectorAll("[data-hover-reveal]");
      if (!targets.length) return;

      if (coarsePointer) {
        scope.classList.add("is-hover-active");
        return;
      }

      if (scope.dataset.hoverBound === "1") return;
      scope.dataset.hoverBound = "1";

      const show = () => scope.classList.add("is-hover-active");
      const hide = () => {
        if (scope.contains(document.activeElement)) return;
        scope.classList.remove("is-hover-active");
      };

      scope.addEventListener("pointerenter", show);
      scope.addEventListener("pointerleave", hide);
      scope.addEventListener("focusin", show);
      scope.addEventListener("focusout", () => setTimeout(hide, 0));
    });
  }

  // Expose helper kalau ada card/judul yang di-render dinamis (misal tab vendor)
  window.manjahMotionRefresh = run;
})();