/**
 * Komponen Modular: Section 3 Vendor Rekanan Unggulan (Root / Home)
 * File: assets/home-vendors.js
 * Standar: Self-contained DOM & CSS injection, null-safe, zero global pollution.
 */
(function initManjahHomeVendors() {
  const MOUNT_ID = "manjah-home-vendors-mount";
  const mountEl = document.getElementById(MOUNT_ID);
  if (!mountEl) return;

  // 1. Data 3 Vendor Unggulan (Path gambar disesuaikan untuk root index.html)
  const FEATURED_VENDORS = [
    {
      id: "venue-1",
      category: "venue",
      categoryLabel: "Venue",
      name: "Pendopo & Glasshouse Partner",
      area: "Jakarta Selatan & Depok",
      priceNote: "400 – 1000 Pax",
      image: "images/7.jpg",
      igHandle: "@pendopoglasshouse",
      igUrl: "https://www.instagram.com/",
      address: "Jl. Margonda Raya No. 100, Kemiri Muka, Kecamatan Beji, Kota Depok, Jawa Barat",
      mapsUrl: "https://maps.google.com/?q=Margonda+Raya+Depok",
      mapsEmbedSrc: "https://www.google.com/maps?q=Margonda+Raya+Depok&output=embed",
      shortDesc: "Pilihan gedung, hotel, dan semi-outdoor dengan akses parkir serta alur tamu nyaman.",
      bio: "Kurasi venue yang sudah familiar dengan standar loading crew dan jalur katering.",
      perks: ["Ruang Akad Terpisah", "Akses Loading", "Area VIP", "Indoor / Semi-Outdoor"],
      waNumber: "6282261568909",
    },
    {
      id: "mc-1",
      category: "mc",
      categoryLabel: "Wedding MC",
      name: "Studio Kata MC",
      area: "Jabodetabek",
      priceNote: "Flexible / Sesuai Sesi",
      image: "images/6.jpg",
      igHandle: "@studiokatamc",
      igUrl: "https://www.instagram.com/",
      shortDesc: "Bilingual (ID/EN), hangat untuk keluarga besar, dan menjaga alur acara tetap cair.",
      bio: "Berpengalaman memandu akad hingga resepsi dengan pacing rapi dan koordinasi WO solid.",
      perks: ["MC Akad & Resepsi", "Bilingual (ID / EN)", "Briefing H-7", "Backup Host"],
      waNumber: "6282261568909",
    },
    {
      id: "foto-1",
      category: "foto-video",
      categoryLabel: "Fotografi & Video",
      name: "Frame & Vow Visuals",
      area: "Jabodetabek & Bandung",
      priceNote: "Photo + Cinema",
      image: "images/10.jpg",
      igHandle: "@frameandvow",
      igUrl: "https://www.instagram.com/",
      shortDesc: "Dokumenter emosional dengan tone warna bersih dan editorial portrait.",
      bio: "Tim fotografer dan videografer yang terbiasa menangkap momen candid keluarga.",
      perks: ["Candid & Editorial", "Same-Day Teaser", "Album Cetak", "Drone Opsional"],
      waNumber: "6282261568909",
    },
  ];

  // 2. Inject CSS khusus card & modal (di-scope dengan prefix .mhv-)
  if (!document.getElementById("mhv-styles")) {
    const style = document.createElement("style");
    style.id = "mhv-styles";
    style.textContent = `
      .mhv-card {
        transform: rotate(var(--rest-rot, 0deg)) translateY(0);
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease, border-color 0.35s ease;
        will-change: transform;
      }
      .mhv-card:hover,
      .mhv-card:focus-within {
        transform: rotate(0deg) translateY(-6px);
        box-shadow: 0 24px 48px -18px rgba(34, 7, 35, 0.24);
        border-color: rgba(74, 21, 75, 0.28);
      }
      .mhv-photo-frame {
        position: relative;
        overflow: hidden;
      }
      .mhv-photo-frame > img {
        transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .mhv-card:hover .mhv-photo-frame > img,
      .mhv-card:focus-within .mhv-photo-frame > img {
        transform: scale(1.04);
      }
      .mhv-bottom-blur {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 36%;
        pointer-events: none;
        overflow: hidden;
        -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.65) 45%, #000 100%);
        mask-image: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.65) 45%, #000 100%);
      }
      .mhv-bottom-blur > img {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        width: 100%;
        height: 13rem;
        object-fit: cover;
        filter: blur(10px) saturate(1.08);
        transform: scale(1.08);
      }
      .mhv-bottom-tint {
        position: absolute;
        inset: 0;
        background: linear-gradient(to bottom, transparent 0%, rgba(255, 255, 255, 0.22) 55%, rgba(255, 255, 255, 0.92) 100%);
      }
      .mhv-washi-tape {
        background: linear-gradient(90deg, rgba(212, 175, 55, 0.42), rgba(212, 175, 55, 0.72), rgba(212, 175, 55, 0.42));
        backdrop-filter: blur(2px);
      }
      @media (prefers-reduced-motion: reduce) {
        .mhv-card, .mhv-card:hover, .mhv-photo-frame > img {
          transform: none !important;
          transition: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  // 3. Render Section 3 Card
  const tilts = ["-0.6deg", "0.5deg", "-0.4deg"];
  const tapes = ["-rotate-3", "rotate-3", "-rotate-2"];

  const cardsHtml = FEATURED_VENDORS.map((v, idx) => `
    <article
      data-mhv-id="${v.id}"
      style="--rest-rot: ${tilts[idx % tilts.length]};"
      class="mhv-card cursor-pointer relative rounded-3xl bg-white border border-plum-100 shadow-card flex flex-col justify-between"
    >
      <span
        aria-hidden="true"
        class="mhv-washi-tape ${tapes[idx % tapes.length]} pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 h-3.5 w-14 rounded-full z-10"
      ></span>

      <div>
        <div class="mhv-photo-frame h-52 rounded-t-3xl bg-gradient-to-br from-plum-950 via-plum-900 to-plum-800">
          <img
            src="${v.image}"
            alt="${v.name}"
            class="w-full h-full object-cover"
            loading="lazy"
            onerror="this.style.opacity='0'"
          />
          <div class="mhv-bottom-blur" aria-hidden="true">
            <img src="${v.image}" alt="" loading="lazy" onerror="this.style.opacity='0'" />
            <div class="mhv-bottom-tint"></div>
          </div>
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
          <a
            href="${v.igUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-xs font-bold text-plum-800 hover:underline mt-3"
          >
            <span>IG: ${v.igHandle}</span>
            <span>↗</span>
          </a>
        </div>
      </div>

      <div class="px-5 sm:px-6 pb-5 pt-2 flex items-center justify-between gap-3">
        <span class="text-[11px] font-bold text-plum-900/80">${v.priceNote}</span>
        <button
          type="button"
          data-mhv-id="${v.id}"
          class="rounded-xl bg-plum-900 hover:bg-plum-950 text-white text-xs font-bold px-4 py-2 transition-colors"
        >
          Lihat Profil
        </button>
      </div>
    </article>
  `).join("");

  mountEl.innerHTML = `
    <section id="vendor-rekanan-home" class="py-14 sm:py-20 bg-plum-50/40 border-y border-plum-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
          <div class="max-w-2xl">
            <p class="text-xs font-extrabold uppercase tracking-widest text-plum-800 mb-2">
              Rekanan Terkurasi MANJAH
            </p>
            <h2 class="font-serif text-3xl sm:text-4xl font-bold text-plum-950">
              Vendor Pilihan Kami
            </h2>
            <p class="text-sm sm:text-base text-gray-600 mt-2">
              Kolaborasi solid bersama vendor Venue, MC, dan Fotografi terbaik untuk hari bahagia Anda.
            </p>
          </div>
          <a
            href="vendor-profiling/index.html"
            class="inline-flex items-center justify-center rounded-xl border border-plum-200 bg-white hover:bg-plum-100 text-plum-950 text-xs sm:text-sm font-bold px-4 py-2.5 transition-colors shrink-0"
          >
            Lihat Semua Vendor →
          </a>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          ${cardsHtml}
        </div>
      </div>
    </section>
  `;

  // 4. Inject Modal Detail Profil ke <body> (sekali saja)
  let modalEl = document.getElementById("mhv-vendor-modal");
  if (!modalEl) {
    modalEl = document.createElement("div");
    modalEl.id = "mhv-vendor-modal";
    modalEl.className = "fixed inset-0 z-[95] hidden bg-plum-950/85 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center";
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "true");
    modalEl.innerHTML = `
      <div class="relative w-full max-w-2xl rounded-3xl bg-white border border-plum-100 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div class="flex items-start justify-between gap-4 px-6 py-4 bg-plum-950 text-white">
          <div>
            <p id="mhv-modal-cat" class="text-[11px] font-extrabold uppercase tracking-widest text-gold"></p>
            <h2 id="mhv-modal-name" class="font-serif text-2xl font-bold mt-0.5"></h2>
            <p id="mhv-modal-area" class="text-xs text-white/75 mt-0.5"></p>
          </div>
          <button id="mhv-modal-close" type="button" aria-label="Tutup" class="h-9 w-9 rounded-full bg-white/10 hover:bg-gold text-white hover:text-plum-950 font-bold shrink-0">✕</button>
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
              <a id="mhv-modal-maps-link" href="#" target="_blank" rel="noopener noreferrer" class="text-xs font-bold text-plum-950 underline hover:text-plum-800">
                Buka di Google Maps ↗
              </a>
            </div>
          </div>

          <ul id="mhv-modal-perks" class="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-gray-700"></ul>

          <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-plum-100">
            <div>
              <p class="text-[11px] text-gray-500">Kisaran / Skema</p>
              <p id="mhv-modal-price" class="text-sm font-extrabold text-plum-950"></p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <a id="mhv-modal-ig" href="#" target="_blank" rel="noopener noreferrer" class="rounded-xl border border-plum-200 bg-plum-50 hover:bg-plum-100 text-plum-950 text-xs sm:text-sm font-bold px-4 py-3">
                Instagram ↗
              </a>
              <a id="mhv-modal-wa" href="#" target="_blank" rel="noopener noreferrer" class="rounded-xl bg-plum-900 hover:bg-plum-950 text-white text-xs sm:text-sm font-bold px-5 py-3">
                Konsultasi WA ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modalEl);
  }

  // 5. Logika Buka / Tutup Modal
  function openModal(id) {
    const v = FEATURED_VENDORS.find((item) => item.id === id);
    if (!v) return;

    document.getElementById("mhv-modal-cat").textContent = v.categoryLabel;
    document.getElementById("mhv-modal-name").textContent = v.name;
    document.getElementById("mhv-modal-area").textContent = `Area: ${v.area}`;

    const imgEl = document.getElementById("mhv-modal-img");
    imgEl.style.opacity = "1";
    imgEl.src = v.image;
    imgEl.alt = v.name;

    document.getElementById("mhv-modal-bio").textContent = v.bio;
    document.getElementById("mhv-modal-price").textContent = v.priceNote;

    const locBox = document.getElementById("mhv-modal-location-box");
    const addrEl = document.getElementById("mhv-modal-address");
    const mapWrap = document.getElementById("mhv-modal-map-wrap");
    const mapsLink = document.getElementById("mhv-modal-maps-link");

    if (v.address || v.mapsUrl || v.mapsEmbedSrc) {
      locBox.classList.remove("hidden");
      addrEl.textContent = v.address || v.area;
      mapsLink.href = v.mapsUrl || `https://maps.google.com/?q=${encodeURIComponent(v.address || v.name)}`;
      if (v.mapsEmbedSrc) {
        mapWrap.classList.remove("hidden");
        mapWrap.innerHTML = `<iframe src="${v.mapsEmbedSrc}" class="w-full h-full border-0" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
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
    igBtn.href = v.igUrl || "https://www.instagram.com/";
    igBtn.textContent = `IG ${v.igHandle || ""} ↗`.trim();

    const msg = encodeURIComponent(`Halo Tim MANJAH Wedding, saya ingin tanya profiling vendor *${v.name}* (${v.categoryLabel}).`);
    document.getElementById("mhv-modal-wa").href = `https://wa.me/${v.waNumber}?text=${msg}`;

    modalEl.classList.remove("hidden");
    document.body.classList.add("overflow-hidden");
  }

  function closeModal() {
    const mapWrap = document.getElementById("mhv-modal-map-wrap");
    if (mapWrap) mapWrap.innerHTML = "";
    modalEl.classList.add("hidden");
    document.body.classList.remove("overflow-hidden");
  }

  mountEl.addEventListener("click", (e) => {
    if (e.target.closest("a[href]")) return;
    const card = e.target.closest("[data-mhv-id]");
    if (!card || !mountEl.contains(card)) return;
    openModal(card.dataset.mhvId);
  });

  document.getElementById("mhv-modal-close")?.addEventListener("click", closeModal);
  modalEl.addEventListener("click", (e) => {
    if (e.target === modalEl) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalEl.classList.contains("hidden")) closeModal();
  });
})();