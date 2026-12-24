/**
 * Komponen Modular: Section 3 Vendor Rekanan Unggulan (Root / Home)
 * File: assets/home-vendors.js
 */
(function () {
  const MOUNT_ID = "manjah-home-vendors-mount";

  function resolveAssetBase() {
    const script =
      document.currentScript ||
      document.querySelector('script[src*="home-vendors.js"]');
    if (!script) return "";
    const src = script.getAttribute("src") || "";
    const idx = src.lastIndexOf("assets/home-vendors.js");
    return idx >= 0 ? src.slice(0, idx) : "";
  }

  function mountVendors() {
    const mountEl = document.getElementById(MOUNT_ID);
    if (!mountEl) {
      console.warn(`[home-vendors] Mount #${MOUNT_ID} tidak ditemukan.`);
      return;
    }
    if (mountEl.dataset.mhvMounted === "1") return;
    mountEl.dataset.mhvMounted = "1";

    const base = resolveAssetBase();

    const FEATURED_VENDORS = [
      {
        id: "venue-1",
        category: "venue",
        categoryLabel: "Venue",
        name: "Pendopo & Glasshouse Partner",
        area: "Jakarta Selatan & Depok",
        priceNote: "400 – 1000 Pax",
        image: `${base}images/7.jpg`,
        igHandle: "@pendopoglasshouse",
        igUrl: "https://www.instagram.com/",
        address: "Jl. Margonda Raya No. 100, Kemiri Muka, Kecamatan Beji, Kota Depok, Jawa Barat",
        mapsUrl: "https://maps.google.com/?q=Margonda+Raya+Depok",
        mapsEmbedSrc: "https://www.google.com/maps?q=Margonda+Raya+Depok&output=embed",
        shortDesc: "Pilihan gedung, hotel, dan semi-outdoor dengan akses parkir serta alur tamu nyaman.",
        bio: "Kurasi venue yang sudah familiar dengan standar loading crew dan jalur katering.",
        perks: ["Ruang Akad Terpisah", "Akses Loading", "Area VIP", "Indoor / Semi-Outdoor"],
        waNumber: "6282261568909",
        docs: [
          {
            shortLabel: "Unduh Catalog",
            label: "Price List/Brosur/Pamfet/Catalog",
            href: `${base}download-docs/pendopo-brosur.pdf`,
          },
        ],
      },
      {
        id: "mc-1",
        category: "mc",
        categoryLabel: "Wedding MC",
        name: "Studio Kata MC",
        area: "Jabodetabek",
        priceNote: "Flexible / Sesuai Sesi",
        image: `${base}images/6.jpg`,
        igHandle: "@studiokatamc",
        igUrl: "https://www.instagram.com/",
        shortDesc: "Bilingual (ID/EN), hangat untuk keluarga besar, dan menjaga alur acara tetap cair.",
        bio: "Berpengalaman memandu akad hingga resepsi dengan pacing rapi dan koordinasi WO solid.",
        perks: ["MC Akad & Resepsi", "Bilingual (ID / EN)", "Briefing H-7", "Backup Host"],
        waNumber: "6282261568909",
        docs: [
          {
            shortLabel: "Unduh Catalog",
            label: "Price List/Brosur/Pamfet/Catalog",
            href: `${base}download-docs/studiokata-pricelist.pdf`,
          },
        ],
      },
      {
        id: "foto-1",
        category: "foto-video",
        categoryLabel: "Fotografi & Video",
        name: "Frame & Vow Visuals",
        area: "Jabodetabek & Bandung",
        priceNote: "Photo + Cinema",
        image: `${base}images/10.jpg`,
        igHandle: "@frameandvow",
        igUrl: "https://www.instagram.com/",
        shortDesc: "Dokumenter emosional dengan tone warna bersih dan editorial portrait.",
        bio: "Tim fotografer dan videografer yang terbiasa menangkap momen candid keluarga.",
        perks: ["Candid & Editorial", "Same-Day Teaser", "Album Cetak", "Drone Opsional"],
        waNumber: "6282261568909",
        docs: [
          {
            shortLabel: "Unduh Catalog",
            label: "Price List/Brosur/Pamfet/Catalog",
            href: `${base}download-docs/frameandvow-catalog.jpg`,
          },
        ],
      },
    ];

    if (!document.getElementById("mhv-styles")) {
      const style = document.createElement("style");
      style.id = "mhv-styles";
      style.textContent = `
        .mhv-card {
          transform: rotate(var(--rest-rot, 0deg)) translateY(0);
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease;
          will-change: transform;
        }
        .mhv-card:hover, .mhv-card:focus-within {
          transform: rotate(0deg) translateY(-6px);
          box-shadow: 0 24px 48px -18px rgba(34, 7, 35, 0.24);
          border-color: rgba(74, 21, 75, 0.28);
        }
        .mhv-photo-frame { position: relative; overflow: hidden; }
        .mhv-photo-frame > img { transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1); }
        .mhv-card:hover .mhv-photo-frame > img { transform: scale(1.04); }
        .mhv-washi-tape {
          background: linear-gradient(90deg, rgba(212, 175, 55, 0.42), rgba(212, 175, 55, 0.72), rgba(212, 175, 55, 0.42));
          backdrop-filter: blur(2px);
        }
      `;
      document.head.appendChild(style);
    }

    const tilts = ["-0.6deg", "0.5deg", "-0.4deg"];
    const tapes = ["-rotate-3", "rotate-3", "-rotate-2"];

    const cardsHtml = FEATURED_VENDORS.map(
      (v, idx) => `
      <article
        data-mhv-id="${v.id}"
        style="--rest-rot: ${tilts[idx % tilts.length]};"
        class="mhv-card cursor-pointer relative rounded-3xl bg-white border border-plum-100 shadow-card flex flex-col justify-between"
      >
        <span aria-hidden="true" class="mhv-washi-tape ${tapes[idx % tapes.length]} pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 h-3.5 w-14 rounded-full z-10"></span>
        <div>
          <div class="mhv-photo-frame h-52 rounded-t-3xl bg-gradient-to-br from-plum-950 via-plum-900 to-plum-800">
            <img src="${v.image}" alt="${v.name}" class="w-full h-full object-cover" loading="lazy" onerror="this.style.opacity='0'" />
            <span class="absolute top-3.5 left-3.5 z-10 rounded-full bg-plum-950/85 text-gold text-[11px] font-bold px-3 py-1 backdrop-blur-sm">
              ${v.categoryLabel}
            </span>
          </div>
          <div class="p-5 sm:p-6">
            <div class="flex items-start justify-between gap-3">
              <h3 class="font-serif text-xl font-bold text-plum-950 leading-snug">${v.name}</h3>
              <span class="text-xs font-semibold text-plum-800 shrink-0 pt-0.5">${v.area}</span>
            </div>
            <p class="text-sm text-gray-600 mt-2 leading-relaxed">${v.shortDesc}</p>
            ${v.address ? `<p class="text-xs text-plum-900/80 mt-2.5 leading-relaxed">📍 ${v.address}</p>` : ""}
            <a href="${v.igUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-xs font-bold text-plum-800 hover:underline mt-3">
              <span>IG: ${v.igHandle}</span><span>↗</span>
            </a>
          </div>
        </div>
        <div class="px-5 sm:px-6 pb-5 pt-2 flex items-center justify-between gap-3">
          <span class="text-[11px] font-bold text-plum-900/80">${v.priceNote}</span>
          <button type="button" data-mhv-id="${v.id}" class="rounded-xl bg-plum-900 hover:bg-plum-950 text-white text-xs font-bold px-4 py-2 transition-colors">
            Lihat Profil
          </button>
        </div>
      </article>
    `
    ).join("");

    mountEl.innerHTML = `
      <section id="vendor-rekanan-home" class="py-14 sm:py-20 bg-plum-50/40 border-y border-plum-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
            <div class="max-w-2xl">
              <p class="text-xs font-extrabold uppercase tracking-widest text-plum-800 mb-2">Rekanan Terkurasi MANJAH</p>
              <h2 class="font-serif text-3xl sm:text-4xl font-bold text-plum-950">Vendor Pilihan Kami</h2>
              <p class="text-sm sm:text-base text-gray-600 mt-2">Kolaborasi solid bersama vendor Venue, MC, dan Fotografi terbaik untuk hari bahagia Anda.</p>
            </div>
            <a href="${base}vendor-profiling/index.html" class="inline-flex items-center justify-center rounded-xl border border-plum-200 bg-white hover:bg-plum-100 text-plum-950 text-xs sm:text-sm font-bold px-4 py-2.5 transition-colors shrink-0">
              Lihat Semua Vendor →
            </a>
          </div>
          <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">${cardsHtml}</div>
        </div>
      </section>
    `;

    // Toast lokal untuk feedback salin URL/share
    let toastEl = document.getElementById("mhv-toast");
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.id = "mhv-toast";
      toastEl.className = "fixed bottom-24 md:bottom-6 right-5 z-[110] hidden max-w-sm rounded-2xl bg-plum-950 text-white px-4 py-3 text-xs sm:text-sm shadow-2xl border border-white/15 items-center gap-2.5";
      toastEl.innerHTML = `<span class="h-2.5 w-2.5 rounded-full bg-gold shrink-0"></span><span id="mhv-toast-msg">Tautan disalin.</span>`;
      document.body.appendChild(toastEl);
    }

    function showToast(msg) {
      const msgEl = document.getElementById("mhv-toast-msg");
      if (!msgEl) return;
      msgEl.textContent = msg;
      toastEl.classList.remove("hidden");
      toastEl.classList.add("flex");
      clearTimeout(window.__mhvToastTimer);
      window.__mhvToastTimer = setTimeout(() => {
        toastEl.classList.add("hidden");
        toastEl.classList.remove("flex");
      }, 2800);
    }

    let modalEl = document.getElementById("mhv-vendor-modal");
    if (!modalEl) {
      modalEl = document.createElement("div");
      modalEl.id = "mhv-vendor-modal";
      modalEl.className = "fixed inset-0 z-[95] hidden bg-plum-950/85 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center";
      modalEl.innerHTML = `
        <div class="relative w-full max-w-2xl rounded-3xl bg-white border border-plum-100 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
          <div class="flex items-start justify-between gap-4 px-6 py-4 bg-plum-950 text-white">
            <div>
              <p id="mhv-modal-cat" class="text-[11px] font-extrabold uppercase tracking-widest text-gold"></p>
              <h2 id="mhv-modal-name" class="font-serif text-2xl font-bold mt-0.5"></h2>
              <p id="mhv-modal-area" class="text-xs text-white/75 mt-0.5"></p>
            </div>
            <button id="mhv-modal-close" type="button" class="h-9 w-9 rounded-full bg-white/10 hover:bg-gold text-white hover:text-plum-950 font-bold shrink-0">✕</button>
          </div>
          <div class="p-6 overflow-y-auto space-y-5">
            <div class="relative rounded-2xl overflow-hidden h-64 sm:h-72 bg-plum-950">
              <img id="mhv-modal-img" src="" alt="" class="w-full h-full object-cover" onerror="this.style.opacity='0'" />
            </div>
            <p id="mhv-modal-bio" class="text-sm text-gray-700 leading-relaxed"></p>
            <div id="mhv-modal-location-box" class="hidden rounded-2xl bg-plum-50 border border-plum-100 p-4 space-y-3">
              <div>
                <p class="text-[11px] font-extrabold uppercase tracking-wider text-plum-900">Alamat Lokasi</p>
                <p id="mhv-modal-address" class="text-sm text-gray-700 mt-0.5"></p>
              </div>
              <div id="mhv-modal-map-wrap" class="hidden rounded-xl overflow-hidden border border-plum-200 aspect-video bg-plum-950"></div>
              <div class="flex justify-end">
                <a id="mhv-modal-maps-link" href="#" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-plum-950 underline">Buka di Google Maps ↗</a>
              </div>
            </div>
            <ul id="mhv-modal-perks" class="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-700"></ul>

            <!-- Dokumen Vendor (download-docs), Tombol Tautan, & Tombol Share -->
            <div class="relative rounded-2xl bg-plum-50/70 border border-plum-100 p-3 flex flex-wrap items-center justify-between gap-2.5">
              <div class="flex flex-wrap items-center gap-2">
                <div id="mhv-modal-docs-list" class="flex flex-wrap items-center gap-2"></div>

                <button
                  id="mhv-modal-copy-url"
                  type="button"
                  class="inline-flex items-center gap-1.5 rounded-xl border border-plum-200 bg-white hover:bg-plum-100 text-plum-950 text-xs font-bold px-3.5 py-2 transition-colors"
                >
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                  </svg>
                  <span>Tautan</span>
                </button>

                <button
                  id="mhv-modal-share-btn"
                  type="button"
                  class="inline-flex items-center gap-1.5 rounded-xl bg-gold hover:bg-gold/90 text-plum-950 text-xs font-extrabold px-3.5 py-2 transition-colors"
                >
                  <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <circle cx="18" cy="5" r="3" />
                    <circle cx="6" cy="12" r="3" />
                    <circle cx="18" cy="19" r="3" />
                    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
                  </svg>
                  <span>Share</span>
                </button>
              </div>

              <div
                id="mhv-share-popover"
                class="hidden absolute right-3 bottom-full mb-2 z-20 w-60 rounded-2xl bg-plum-950 text-white p-2.5 shadow-2xl border border-white/15 space-y-1.5 text-xs"
              >
                <p class="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-gold">Bagikan ke</p>
                <a id="mhv-share-wa" href="#" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-white/10 font-semibold">
                  <span>WhatsApp</span><span>↗</span>
                </a>
                <a id="mhv-share-tg" href="#" target="_blank" rel="noopener noreferrer" class="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-white/10 font-semibold">
                  <span>Telegram</span><span>↗</span>
                </a>
                <button id="mhv-share-copy-text" type="button" class="w-full flex items-center justify-between rounded-xl px-3 py-2 hover:bg-white/10 font-semibold text-left">
                  <span>Salin Ringkasan &amp; Link</span><span>📋</span>
                </button>
              </div>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-plum-100">
              <div>
                <p class="text-[11px] text-gray-500">Kisaran / Skema</p>
                <p id="mhv-modal-price" class="text-sm font-extrabold text-plum-950"></p>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <a id="mhv-modal-ig" href="#" target="_blank" rel="noopener noreferrer" class="rounded-xl border border-plum-200 bg-plum-50 hover:bg-plum-100 text-plum-950 text-xs sm:text-sm font-bold px-4 py-3">Instagram ↗</a>
                <a id="mhv-modal-wa" href="#" target="_blank" rel="noopener noreferrer" class="rounded-xl bg-plum-900 hover:bg-plum-950 text-white text-xs sm:text-sm font-bold px-5 py-3">Konsultasi WA ↗</a>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modalEl);
    }

    let currentVendor = null;
    const sharePopover = document.getElementById("mhv-share-popover");

    function resolveDocHref(href) {
      if (!href) return "#";
      if (/^https?:\/\//i.test(href)) return href;
      const clean = href.replace(/^\.?\//, "");
      return `${base}${clean}`;
    }

    function renderVendorDocs(vendor) {
      const list = document.getElementById("mhv-modal-docs-list");
      if (!list) return;

      const docs = Array.isArray(vendor?.docs) ? vendor.docs.filter((d) => d && d.href) : [];
      if (!docs.length) {
        list.innerHTML = "";
        return;
      }

      list.innerHTML = docs
        .map((doc) => {
          const safeHref = resolveDocHref(doc.href);
          const label = doc.shortLabel || "Unduh Catalog";
          return `
            <a
              href="${safeHref}"
              download
              target="_blank"
              rel="noopener noreferrer"
              title="${doc.label || "Price List/Brosur/Pamfet/Catalog"}"
              class="inline-flex items-center gap-1.5 rounded-xl bg-plum-950 hover:bg-plum-900 text-white text-xs font-bold px-3.5 py-2 transition-colors"
            >
              <svg class="w-3.5 h-3.5 text-gold shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>${label}</span>
            </a>
          `;
        })
        .join("");
    }

    function getShareUrl(v) {
      const origin = window.location.origin && window.location.origin !== "null"
        ? new URL(`${base}vendor-profiling/index.html`, window.location.href).href
        : window.location.href.split("#")[0];
      return `${origin}#vendor=${encodeURIComponent(v.id)}`;
    }

    function getShareText(v) {
      return `Profil Vendor Rekanan MANJAH: *${v.name}* (${v.categoryLabel} — ${v.area}). IG: ${v.igHandle}`;
    }

    async function copyText(text) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(ta);
        return ok;
      }
    }

    function openModal(id) {
      const v = FEATURED_VENDORS.find((item) => item.id === id);
      if (!v) return;
      currentVendor = v;
      sharePopover?.classList.add("hidden");

      document.getElementById("mhv-modal-cat").textContent = v.categoryLabel;
      document.getElementById("mhv-modal-name").textContent = v.name;
      document.getElementById("mhv-modal-area").textContent = `Area: ${v.area}`;
      const imgEl = document.getElementById("mhv-modal-img");
      imgEl.style.opacity = "1";
      imgEl.src = v.image;
      imgEl.alt = v.name;
      document.getElementById("mhv-modal-bio").textContent = v.bio;
      document.getElementById("mhv-modal-price").textContent = v.priceNote;

      renderVendorDocs(v);

      const shareUrl = getShareUrl(v);
      const shareText = getShareText(v);
      document.getElementById("mhv-share-wa").href = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;
      document.getElementById("mhv-share-tg").href = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;

      const locBox = document.getElementById("mhv-modal-location-box");
      const mapWrap = document.getElementById("mhv-modal-map-wrap");
      if (v.address || v.mapsUrl || v.mapsEmbedSrc) {
        locBox.classList.remove("hidden");
        document.getElementById("mhv-modal-address").textContent = v.address || v.area;
        document.getElementById("mhv-modal-maps-link").href = v.mapsUrl || "#";
        if (v.mapsEmbedSrc) {
          mapWrap.classList.remove("hidden");
          mapWrap.innerHTML = `<iframe src="${v.mapsEmbedSrc}" class="w-full h-full border-0" loading="lazy"></iframe>`;
        } else {
          mapWrap.classList.add("hidden");
          mapWrap.innerHTML = "";
        }
      } else {
        locBox.classList.add("hidden");
        mapWrap.innerHTML = "";
      }

      document.getElementById("mhv-modal-perks").innerHTML = v.perks
        .map((p) => `<li class="rounded-xl bg-plum-50 border border-plum-100 px-3 py-2 font-medium text-plum-950">✓ ${p}</li>`)
        .join("");

      const igBtn = document.getElementById("mhv-modal-ig");
      igBtn.href = v.igUrl;
      igBtn.textContent = `IG ${v.igHandle} ↗`;

      const msg = encodeURIComponent(`Halo Tim MANJAH Wedding, saya ingin tanya profiling vendor *${v.name}* (${v.categoryLabel}).`);
      document.getElementById("mhv-modal-wa").href = `https://wa.me/${v.waNumber}?text=${msg}`;

      modalEl.classList.remove("hidden");
      document.body.classList.add("overflow-hidden");
    }

    function closeModal() {
      const mapWrap = document.getElementById("mhv-modal-map-wrap");
      if (mapWrap) mapWrap.innerHTML = "";
      renderVendorDocs(null);
      sharePopover?.classList.add("hidden");
      modalEl.classList.add("hidden");
      document.body.classList.remove("overflow-hidden");
    }

    document.getElementById("mhv-modal-copy-url")?.addEventListener("click", async () => {
      if (!currentVendor) return;
      const ok = await copyText(getShareUrl(currentVendor));
      showToast(ok ? `URL profil ${currentVendor.name} disalin.` : "Gagal menyalin URL.");
    });

    document.getElementById("mhv-modal-share-btn")?.addEventListener("click", async (e) => {
      e.stopPropagation();
      if (!currentVendor) return;
      const url = getShareUrl(currentVendor);
      const text = getShareText(currentVendor);
      if (navigator.share) {
        try {
          await navigator.share({ title: `${currentVendor.name} — MANJAH Vendor`, text, url });
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }
      sharePopover?.classList.toggle("hidden");
    });

    document.getElementById("mhv-share-copy-text")?.addEventListener("click", async () => {
      if (!currentVendor) return;
      const ok = await copyText(`${getShareText(currentVendor)}\n${getShareUrl(currentVendor)}`);
      sharePopover?.classList.add("hidden");
      showToast(ok ? "Ringkasan & link vendor disalin." : "Gagal menyalin.");
    });

    mountEl.addEventListener("click", (e) => {
      if (e.target.closest("a[href]")) return;
      const card = e.target.closest("[data-mhv-id]");
      if (card) openModal(card.dataset.mhvId);
    });

    document.getElementById("mhv-modal-close")?.addEventListener("click", closeModal);
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) {
        closeModal();
      } else if (!e.target.closest("#mhv-share-popover") && !e.target.closest("#mhv-modal-share-btn")) {
        sharePopover?.classList.add("hidden");
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modalEl.classList.contains("hidden")) closeModal();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountVendors, { once: true });
  } else {
    mountVendors();
  }
})();