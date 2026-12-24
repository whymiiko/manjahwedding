/**
 * Komponen Modular: Section 3 Crew MANJAH Bulan Ini (Stiker Die-Cut + Zoom)
 * File: assets/home-crew.js
 * Standar: Self-contained DOM & CSS injection, null-safe, zero global pollution.
 */
(function initManjahHomeCrew() {
  const MOUNT_ID = "manjah-home-crew-mount";

  function resolveAssetBase() {
    const script =
      document.currentScript ||
      document.querySelector('script[src*="home-crew.js"]');
    if (!script) return "";
    const src = script.getAttribute("src") || "";
    const idx = src.lastIndexOf("assets/home-crew.js");
    return idx >= 0 ? src.slice(0, idx) : "";
  }

  function mountCrew() {
    const mountEl = document.getElementById(MOUNT_ID);
    if (!mountEl) {
      console.warn(`[home-crew] Mount #${MOUNT_ID} tidak ditemukan.`);
      return;
    }
    if (mountEl.dataset.mhcMounted === "1") return;
    mountEl.dataset.mhcMounted = "1";

    const base = resolveAssetBase();

    const CREW_MONTH = [
      {
        id: "crew-novi",
        name: "Novi Indriyani",
        nickname: "Novi",
        role: "Leader",
        message:
          "Tenang ya Kak, kami jaga rundown dan detail keluarga dari pagi sampai selesai biar kalian tinggal menikmati momen.",
        igHandle: "@novindrianie",
        igUrl: "https://www.instagram.com/novindrianie",
        image: `${base}images/crew-novi-1.jpg`,
        tilt: "-2.2deg",
        tapeRot: "-rotate-3",
      },
      {
        id: "crew-salma",
        name: "Salma Farah",
        nickname: "Salma",
        role: "Stage Manager",
        message:
          "Semua koordinasi vendor, foto-foto dipelaminan lancar, dan waktu akad kita sinkronkan rapi supaya acara mengalir tanpa drama.",
        igHandle: "@salmafrhh",
        igUrl: "https://www.instagram.com/salmafrhh",
        image: `${base}images/crew-salma-1.jpg`,
        tilt: "1.8deg",
        tapeRot: "rotate-2",
      },
      {
        id: "crew-desy",
        name: "Desy Indriyani",
        nickname: "Desy",
        role: "Bride & Family Concierge",
        message:
          "Fokus kami bikin pengantin dan orang tua merasa nyaman, terarah, dan tetap rileks di setiap sesi foto.",
        igHandle: "@desyindriany",
        igUrl: "https://www.instagram.com/desyindriany",
        image: `${base}images/crew-desy-1.jpg`,
        tilt: "-1.4deg",
        tapeRot: "-rotate-2",
      },
    ];

    if (!document.getElementById("mhc-styles")) {
      const style = document.createElement("style");
      style.id = "mhc-styles";
      style.textContent = `
        .mhc-sticker-item {
          transform: rotate(var(--mhc-tilt, 0deg)) translateY(0);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        .mhc-sticker-item:hover,
        .mhc-sticker-item:focus-within {
          transform: rotate(0deg) translateY(-6px);
        }
        .mhc-diecut {
          position: relative;
          border-radius: 38% 62% 54% 46% / 44% 38% 62% 56%;
          padding: 7px;
          background: #ffffff;
          filter:
            drop-shadow(0 0 0 2px rgba(59, 8, 40, 0.12))
            drop-shadow(0 16px 26px rgba(34, 7, 35, 0.18));
          transition: border-radius 0.45s ease, transform 0.35s ease;
        }
        .mhc-sticker-item:nth-child(2) .mhc-diecut {
          border-radius: 56% 44% 41% 59% / 48% 58% 42% 52%;
        }
        .mhc-sticker-item:nth-child(3) .mhc-diecut {
          border-radius: 45% 55% 63% 37% / 55% 42% 58% 45%;
        }
        .mhc-sticker-item:hover .mhc-diecut {
          border-radius: 32px;
        }
        .mhc-diecut-inner {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 5;
          overflow: hidden;
          border-radius: inherit;
          background: linear-gradient(145deg, #2d051f, #540d3a);
        }
        .mhc-diecut-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center top;
          transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .mhc-sticker-item:hover .mhc-diecut-inner img {
          transform: scale(1.05);
        }
        .mhc-tape {
          background: linear-gradient(90deg, rgba(212, 175, 55, 0.45), rgba(230, 202, 103, 0.85), rgba(212, 175, 55, 0.45));
          backdrop-filter: blur(2px);
          box-shadow: 0 2px 6px rgba(34, 7, 35, 0.12);
        }
        .mhc-zoom-stage {
          cursor: zoom-in;
          touch-action: none;
        }
        .mhc-zoom-stage.is-zoomed {
          cursor: grab;
        }
        .mhc-zoom-stage.is-dragging {
          cursor: grabbing;
        }
        .mhc-zoom-canvas {
          transform-origin: center center;
          transition: transform 0.18s ease-out;
          will-change: transform;
        }
        .mhc-zoom-stage.is-dragging .mhc-zoom-canvas {
          transition: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .mhc-sticker-item,
          .mhc-sticker-item:hover,
          .mhc-diecut,
          .mhc-diecut-inner img {
            transform: none !important;
            transition: none !important;
          }
        }
      `;
      document.head.appendChild(style);
    }

    const itemsHtml = CREW_MONTH.map(
      (c) => `
      <div
        style="--mhc-tilt: ${c.tilt};"
        class="mhc-sticker-item flex flex-col items-center text-center px-2"
      >
        <div class="relative w-60 sm:w-64 mb-5">
          <span
            aria-hidden="true"
            class="mhc-tape ${c.tapeRot} pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-16 rounded-sm z-20"
          ></span>

          <button
            type="button"
            data-mhc-zoom="${c.id}"
            aria-label="Perbesar foto ${c.name}"
            class="mhc-diecut group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span class="mhc-diecut-inner block">
              <img
                src="${c.image}"
                alt="Foto ${c.name} (${c.nickname})"
                loading="lazy"
                onerror="this.style.opacity='0'"
              />
            </span>
            <span class="pointer-events-none absolute bottom-3 right-3 z-20 rounded-full bg-plum-950/85 text-gold text-[11px] font-bold px-2.5 py-1 backdrop-blur-sm opacity-95 group-hover:bg-gold group-hover:text-plum-950 transition-colors">
              🔍 Zoom
            </span>
          </button>
        </div>

        <div class="max-w-xs space-y-1.5">
          <span class="inline-block rounded-full bg-plum-100 text-plum-900 text-[11px] font-extrabold uppercase tracking-wider px-3 py-0.5">
            ${c.role}
          </span>
          <h3 class="font-serif text-xl font-bold text-plum-950 leading-snug">
            ${c.name}
            <span class="font-sans text-xs font-semibold text-plum-800">(${c.nickname})</span>
          </h3>
          <p class="text-sm text-gray-600 italic leading-relaxed">
            "${c.message}"
          </p>
          <a
            href="${c.igUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 text-xs font-bold text-plum-800 hover:underline pt-1"
          >
            <span>${c.igHandle}</span>
            <span>↗</span>
          </a>
        </div>
      </div>
    `
    ).join("");

    mountEl.innerHTML = `
      <section id="crew-manjah-bulan-ini" class="py-16 sm:py-20 bg-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-2xl mx-auto mb-12">
            <p class="text-xs font-extrabold uppercase tracking-widest text-plum-800 mb-2">
              Tim Di Balik Layar
            </p>
            <h2 class="font-serif text-3xl sm:text-4xl font-bold text-plum-950">
              Crew MANJAH Bulan Ini
            </h2>
            <p class="text-sm sm:text-base text-gray-600 mt-2">
              Kenali lebih dekat wajah-wajah hangat dan manjah yang siap menjaga setiap detail acara tetap tenang, hangat, dan tentunya bahagia. Klik foto untuk berkenalan lebih dekat.
            </p>
          </div>

          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-8 items-start justify-items-center">
            ${itemsHtml}
          </div>

          <div class="mt-12 text-center">
            <a
              href="${base}crew-profiling/index.html"
              class="inline-flex items-center gap-2.5 rounded-2xl bg-plum-950 hover:bg-plum-800 text-gold font-extrabold text-sm px-6 py-3.5 shadow-lg transition-all"
            >
              <span>Lihat Halaman Squad &amp; Rekrutmen</span>
              <span>→</span>
            </a>
          </div>
        </div>
      </section>
    `;

    // Lightbox Zoom Modal (khusus foto crew)
    let zoomModal = document.getElementById("mhc-zoom-modal");
    if (!zoomModal) {
      zoomModal = document.createElement("div");
      zoomModal.id = "mhc-zoom-modal";
      zoomModal.className =
        "fixed inset-0 z-[98] hidden bg-plum-950/90 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center";
      zoomModal.setAttribute("role", "dialog");
      zoomModal.setAttribute("aria-modal", "true");
      zoomModal.innerHTML = `
        <div class="w-full max-w-2xl rounded-3xl bg-white overflow-hidden shadow-2xl">
          <div class="flex items-center justify-between gap-4 px-5 py-3.5 bg-plum-950 text-white">
            <div>
              <p id="mhc-zoom-role" class="text-[11px] font-extrabold uppercase tracking-widest text-gold"></p>
              <h3 id="mhc-zoom-title" class="font-serif text-lg font-bold"></h3>
            </div>
            <button id="mhc-zoom-close" type="button" aria-label="Tutup" class="h-8 w-8 rounded-full bg-white/10 hover:bg-gold text-white hover:text-plum-950 font-bold">✕</button>
          </div>

          <div class="p-4 sm:p-5 space-y-3">
            <div id="mhc-zoom-stage" class="mhc-zoom-stage relative h-80 sm:h-[28rem] rounded-2xl overflow-hidden bg-plum-950 select-none">
              <div id="mhc-zoom-canvas" class="mhc-zoom-canvas w-full h-full flex items-center justify-center">
                <img id="mhc-zoom-img" src="" alt="" draggable="false" class="max-h-full max-w-full object-contain" />
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-plum-50 border border-plum-100 px-3.5 py-2 text-xs">
              <span class="text-plum-900 font-medium">Klik foto untuk zoom • Scroll / geser saat diperbesar</span>
              <div class="flex items-center gap-1.5">
                <button id="mhc-zoom-out" type="button" class="rounded-lg bg-white border border-plum-200 px-2.5 py-1 font-bold text-plum-950">−</button>
                <span id="mhc-zoom-label" class="min-w-12 text-center font-extrabold text-plum-950">100%</span>
                <button id="mhc-zoom-in" type="button" class="rounded-lg bg-white border border-plum-200 px-2.5 py-1 font-bold text-plum-950">+</button>
                <button id="mhc-zoom-reset" type="button" class="rounded-lg bg-plum-900 px-2.5 py-1 font-bold text-white">Reset</button>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(zoomModal);
    }

    const stage = document.getElementById("mhc-zoom-stage");
    const canvas = document.getElementById("mhc-zoom-canvas");
    const label = document.getElementById("mhc-zoom-label");
    let scale = 1;
    let tx = 0;
    let ty = 0;
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;

    function applyZoom() {
      const rect = stage.getBoundingClientRect();
      const maxX = Math.max(0, ((scale - 1) * rect.width) / 2);
      const maxY = Math.max(0, ((scale - 1) * rect.height) / 2);
      tx = Math.min(maxX, Math.max(-maxX, tx));
      ty = Math.min(maxY, Math.max(-maxY, ty));
      canvas.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
      stage.classList.toggle("is-zoomed", scale > 1);
      if (label) label.textContent = `${Math.round(scale * 100)}%`;
    }

    function setZoom(next) {
      scale = Math.min(3.5, Math.max(1, Number(next.toFixed(2))));
      if (scale === 1) {
        tx = 0;
        ty = 0;
      }
      applyZoom();
    }

    function openZoom(id) {
      const crew = CREW_MONTH.find((item) => item.id === id);
      if (!crew) return;
      document.getElementById("mhc-zoom-role").textContent = crew.role;
      document.getElementById("mhc-zoom-title").textContent = `${crew.name} (${crew.nickname})`;
      const img = document.getElementById("mhc-zoom-img");
      img.style.opacity = "1";
      img.src = crew.image;
      img.alt = crew.name;
      setZoom(1);
      zoomModal.classList.remove("hidden");
      document.body.classList.add("overflow-hidden");
    }

    function closeZoom() {
      setZoom(1);
      zoomModal.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
    }

    mountEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mhc-zoom]");
      if (!btn) return;
      openZoom(btn.dataset.mhcZoom);
    });

    document.getElementById("mhc-zoom-close")?.addEventListener("click", closeZoom);
    document.getElementById("mhc-zoom-in")?.addEventListener("click", () => setZoom(scale + 0.5));
    document.getElementById("mhc-zoom-out")?.addEventListener("click", () => setZoom(scale - 0.5));
    document.getElementById("mhc-zoom-reset")?.addEventListener("click", () => setZoom(1));

    stage?.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        setZoom(scale + (e.deltaY < 0 ? 0.3 : -0.3));
      },
      { passive: false }
    );

    stage?.addEventListener("pointerdown", (e) => {
      if (scale <= 1) return;
      dragging = true;
      moved = false;
      startX = e.clientX - tx;
      startY = e.clientY - ty;
      stage.classList.add("is-dragging");
      stage.setPointerCapture(e.pointerId);
    });

    stage?.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const nx = e.clientX - startX;
      const ny = e.clientY - startY;
      if (Math.abs(nx - tx) > 3 || Math.abs(ny - ty) > 3) moved = true;
      tx = nx;
      ty = ny;
      applyZoom();
    });

    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove("is-dragging");
      if (stage.hasPointerCapture?.(e.pointerId)) stage.releasePointerCapture(e.pointerId);
    }

    stage?.addEventListener("pointerup", endDrag);
    stage?.addEventListener("pointercancel", endDrag);
    stage?.addEventListener("click", () => {
      if (moved) {
        moved = false;
        return;
      }
      setZoom(scale > 1 ? 1 : 2);
    });

    zoomModal.addEventListener("click", (e) => {
      if (e.target === zoomModal) closeZoom();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !zoomModal.classList.contains("hidden")) closeZoom();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountCrew, { once: true });
  } else {
    mountCrew();
  }
})();