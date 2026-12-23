(function initManjahZoomFoto() {
  function ensureModal() {
    let modal = document.getElementById("bento-zoom-modal");
    if (modal) return modal;

    const wrap = document.createElement("div");
    wrap.innerHTML = `
      <div id="bento-zoom-modal" class="fixed inset-0 z-[9999] hidden bg-plum-950/90 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center" role="dialog" aria-modal="true" aria-label="Album Zoom Foto">
        <div class="relative w-full max-w-4xl rounded-3xl bg-plum-950 border border-white/15 shadow-2xl overflow-hidden">
          <div class="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10">
            <div class="min-w-0 flex items-center gap-2.5">
              <p id="bento-zoom-caption" class="text-sm font-bold text-white truncate">Detail Foto</p>
              <span id="bento-zoom-counter" class="text-[11px] font-mono text-gold/90 bg-white/10 px-2 py-0.5 rounded-full shrink-0">1 / 1</span>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <button type="button" id="bento-zoom-out" class="h-8 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold" title="Perkecil">−</button>
              <span id="bento-zoom-pct" class="text-xs font-mono text-gold min-w-12 text-center">100%</span>
              <button type="button" id="bento-zoom-in" class="h-8 px-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold" title="Perbesar">+</button>
              <button type="button" id="bento-zoom-close" class="h-8 w-8 rounded-full bg-white/10 hover:bg-gold text-white hover:text-plum-950 font-bold" aria-label="Tutup">✕</button>
            </div>
          </div>

          <div id="bento-zoom-stage" class="relative h-[68vh] bg-black overflow-hidden flex items-center justify-center cursor-zoom-in select-none">
            <img id="bento-zoom-img" src="" alt="" class="max-h-full max-w-full object-contain transition-transform duration-150" draggable="false" />

            <button
              type="button"
              id="bento-zoom-prev"
              aria-label="Foto sebelumnya"
              title="Foto sebelumnya (←)"
              class="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-10 h-11 w-11 rounded-full bg-plum-950/75 hover:bg-gold text-white hover:text-plum-950 border border-white/20 flex items-center justify-center text-xl font-bold shadow-lg transition-colors"
            >
              ‹
            </button>

            <button
              type="button"
              id="bento-zoom-next"
              aria-label="Foto berikutnya"
              title="Foto berikutnya (→)"
              class="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-10 h-11 w-11 rounded-full bg-plum-950/75 hover:bg-gold text-white hover:text-plum-950 border border-white/20 flex items-center justify-center text-xl font-bold shadow-lg transition-colors"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    `;
    modal = wrap.firstElementChild;
    document.body.appendChild(modal);
    return modal;
  }

  function collectGalleryImages() {
    const seen = new Set();
    return Array.from(document.querySelectorAll("main img")).filter((el) => {
      if (el.closest("#bento-zoom-modal, #manjah-video-modal")) return false;
      const src = el.currentSrc || el.getAttribute("src");
      if (!src) return false;
      const rect = el.getBoundingClientRect();
      // Abaikan gambar tersembunyi/kosong yang belum ter-render
      if (rect.width === 0 && rect.height === 0 && el.offsetParent === null) return false;
      const key = `${src}|${el.alt || ""}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  function start() {
    const modal = ensureModal();
    const stage = document.getElementById("bento-zoom-stage");
    const img = document.getElementById("bento-zoom-img");
    const caption = document.getElementById("bento-zoom-caption");
    const counter = document.getElementById("bento-zoom-counter");
    const pct = document.getElementById("bento-zoom-pct");
    const btnIn = document.getElementById("bento-zoom-in");
    const btnOut = document.getElementById("bento-zoom-out");
    const btnPrev = document.getElementById("bento-zoom-prev");
    const btnNext = document.getElementById("bento-zoom-next");
    const btnClose = document.getElementById("bento-zoom-close");
    if (!modal || !stage || !img) return;

    let gallery = [];
    let currentIndex = 0;
    let scale = 1, tx = 0, ty = 0;
    let drag = false, moved = false, sx = 0, sy = 0, startClientX = 0;

    const apply = () => {
      img.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;
      if (pct) pct.textContent = `${Math.round(scale * 100)}%`;
      stage.classList.toggle("cursor-grab", scale > 1 && !drag);
    };

    const setScale = (v) => {
      scale = Math.min(3.5, Math.max(1, Number(v.toFixed(2))));
      if (scale === 1) { tx = 0; ty = 0; }
      apply();
    };

    const renderAt = (idx) => {
      if (!gallery.length) return;
      currentIndex = (idx + gallery.length) % gallery.length;
      const el = gallery[currentIndex];
      const src = el.currentSrc || el.getAttribute("src");
      const cardTitle = el.closest("article")?.querySelector("h3, p.font-serif, p.font-bold")?.textContent?.trim();
      const label = el.alt?.trim() || cardTitle || "Detail Foto";

      img.src = src;
      img.alt = label;
      if (caption) caption.textContent = label;
      if (counter) counter.textContent = `${currentIndex + 1} / ${gallery.length}`;

      const hasMultiple = gallery.length > 1;
      btnPrev?.classList.toggle("hidden", !hasMultiple);
      btnNext?.classList.toggle("hidden", !hasMultiple);
      setScale(1);
    };

    const openFromImg = (el) => {
      gallery = collectGalleryImages();
      const foundIdx = gallery.indexOf(el);
      if (foundIdx >= 0) {
        renderAt(foundIdx);
      } else {
        const src = el.currentSrc || el.getAttribute("src");
        if (!src) return;
        gallery = [el];
        renderAt(0);
      }
      modal.classList.remove("hidden");
      document.body.classList.add("overflow-hidden");
    };

    const closeModal = () => {
      modal.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
      setScale(1);
    };

    document.querySelectorAll("main img").forEach((el) => el.classList.add("cursor-zoom-in"));

    document.addEventListener("click", (e) => {
      if (e.target.closest("#bento-zoom-modal, #manjah-video-modal, button, a")) return;
      const targetImg = e.target.closest("main img");
      if (!targetImg) return;
      openFromImg(targetImg);
    });

    btnPrev?.addEventListener("click", (e) => {
      e.stopPropagation();
      renderAt(currentIndex - 1);
    });

    btnNext?.addEventListener("click", (e) => {
      e.stopPropagation();
      renderAt(currentIndex + 1);
    });

    btnIn?.addEventListener("click", () => setScale(scale + 0.5));
    btnOut?.addEventListener("click", () => setScale(scale - 0.5));

    stage.addEventListener("wheel", (e) => {
      e.preventDefault();
      setScale(scale + (e.deltaY < 0 ? 0.25 : -0.25));
    }, { passive: false });

    stage.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button")) return;
      drag = true;
      moved = false;
      startClientX = e.clientX;
      sx = e.clientX - tx;
      sy = e.clientY - ty;
      if (scale > 1) stage.classList.add("cursor-grabbing");
      stage.setPointerCapture(e.pointerId);
    });

    stage.addEventListener("pointermove", (e) => {
      if (!drag) return;
      if (Math.abs(e.clientX - startClientX) > 6) moved = true;
      if (scale > 1) {
        tx = e.clientX - sx;
        ty = e.clientY - sy;
        apply();
      }
    });

    const stopDrag = (e) => {
      if (!drag) return;
      const deltaX = e.clientX - startClientX;
      drag = false;
      stage.classList.remove("cursor-grabbing");
      if (stage.hasPointerCapture?.(e.pointerId)) stage.releasePointerCapture(e.pointerId);

      // Swipe album saat zoom 100%
      if (scale === 1 && Math.abs(deltaX) > 55 && gallery.length > 1) {
        renderAt(currentIndex + (deltaX < 0 ? 1 : -1));
      }
    };

    stage.addEventListener("pointerup", stopDrag);
    stage.addEventListener("pointercancel", stopDrag);

    stage.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      if (moved) {
        moved = false;
        return;
      }
      setScale(scale > 1 ? 1 : 2);
    });

    btnClose?.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

    document.addEventListener("keydown", (e) => {
      if (modal.classList.contains("hidden")) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") renderAt(currentIndex - 1);
      if (e.key === "ArrowRight") renderAt(currentIndex + 1);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();