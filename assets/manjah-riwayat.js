(function initManjahRiwayat() {
  const STORE_BOOKINGS_KEY = "manjah_bookings_v1";
  const STORE_USER_APPTS_KEY = "manjah_user_appointments_v1";
  const DEFAULT_EVIDENCE_DOC = "../evidences/doc1.pdf";

  const WA_PICS = [
    { name: "Mr. Addo", role: "Lead Coordinator & PIC WA", phone: "0822-6156-8909", wa: "6282261568909" },
    { name: "Ms. Novi", role: "Client Relations & PIC WA", phone: "0811-805-1426", wa: "628118051426" },
  ];

  const PHASES_BY_SERVICE = {
    "Wedding Planner": [
      {
        phase: "Fase 1",
        title: "Konsultasi & Deal",
        owner: "Admin MANJAH & Klien",
        items: [
          { id: "p1-1", title: "Submit Formulir Konsultasi", pic: "Anda & Pasangan", actorType: "client", needsApproval: false, status: "done", dateLabel: "26 Des 2026", desc: "Data kebutuhan pernikahan & estimasi paket terkirim.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Form Konsultasi" },
          { id: "p1-2", title: "Eskalasi Form ke Partner", pic: "Tim Admin MANJAH", actorType: "team", needsApproval: false, status: "done", dateLabel: "26 Des 2026", desc: "Brief diteruskan ke Partner Konsultasi MANJAH.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Log Eskalasi" },
          { id: "p1-3", title: "Kontrak Kerja & Konfirmasi DP", pic: "Kak Rara (Lead Planner)", actorType: "client", needsApproval: true, status: "pending_client", dateLabel: "Menunggu", desc: "Tinjau MOU & DP untuk mengaktifkan token booking 1 tahun.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Kontrak & MOU" },
        ],
      },
      {
        phase: "Fase 2",
        title: "Konsep & Budgeting",
        owner: "Planner & Klien",
        items: [
          { id: "p2-1", title: "Kick-off Meeting & Alokasi Budget", pic: "Kak Rara (Lead Planner)", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "H-90", desc: "Penyusunan timeline persiapan dan pembagian anggaran.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Brief & Budget" },
          { id: "p2-2", title: "Moodboard & Kurasi Vendor Utama", pic: "Tim Kreatif MANJAH", actorType: "client", needsApproval: true, status: "upcoming", dateLabel: "H-75", desc: "Persetujuan arah visual, venue, catering, dan dekorasi.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Moodboard" },
        ],
      },
      {
        phase: "Fase 3",
        title: "Administrasi & KUA",
        owner: "Klien & Keluarga",
        items: [
          { id: "p3-1", title: "Berkas Nikah, Test Food & Fitting", pic: "Anda & Pasangan", actorType: "client", needsApproval: false, status: "upcoming", dateLabel: "H-45", desc: "Kelengkapan administrasi KUA/Catatan Sipil, menu, dan busana.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Checklist Berkas" },
        ],
      },
      {
        phase: "Fase 4",
        title: "Koordinasi Teknis",
        owner: "MANJAH & Vendor",
        items: [
          { id: "p4-1", title: "Pra-TM, TM Vendor & TM Keluarga", pic: "Tim Operasional MANJAH", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "H-14", desc: "Sinkronisasi rundown, loading venue, sound, dan PIC keluarga.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Rundown TM" },
        ],
      },
      {
        phase: "Fase 5",
        title: "Hari-H (Execution)",
        owner: "Full Crew MANJAH WO",
        items: [
          { id: "p5-1", title: "Ceklis Crew & Rundown Live", pic: "Full Crew MANJAH", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "Hari-H", desc: "Pengawalan penuh prosesi akad/resepsi hingga selesai.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Rundown Hari-H" },
        ],
      },
      {
        phase: "Fase 6",
        title: "Wrap Up & Selesai",
        owner: "Admin MANJAH",
        items: [
          { id: "p6-1", title: "Serah Terima, Pelunasan & Review", pic: "Admin MANJAH", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "Selesai", desc: "Berita acara closing, rekap vendor, dan evaluasi.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Berita Acara" },
        ],
      },
    ],
    "Wedding On The Day": [
      {
        phase: "Fase 1",
        title: "Konsultasi & Deal (H-30)",
        owner: "Admin MANJAH & Klien",
        items: [
          { id: "w1-1", title: "Submit Form, Eskalasi & Kontrak/DP", pic: "Admin MANJAH", actorType: "team", needsApproval: false, status: "done", dateLabel: "26 Des 2026", desc: "Kontrak WOTD & DP terkonfirmasi.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Kontrak WOTD" },
        ],
      },
      {
        phase: "Fase 2",
        title: "Konsep & Budgeting",
        owner: "Dilewati / Skip",
        skipped: true,
        items: [],
      },
      {
        phase: "Fase 3",
        title: "Administrasi & KUA",
        owner: "Opsional / Ceklis Mandiri",
        items: [
          { id: "w3-1", title: "Rekap Kontrak Vendor & Berkas", pic: "Anda & Pasangan", actorType: "client", needsApproval: false, status: "upcoming", dateLabel: "H-21", desc: "Ceklis mandiri vendor yang sudah dipilih klien.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Rekap Vendor" },
        ],
      },
      {
        phase: "Fase 4",
        title: "Koordinasi Teknis",
        owner: "Tim WO & Vendor",
        items: [
          { id: "w4-1", title: "Handover Vendor, Pra-TM & TM", pic: "PIC Lapangan MANJAH", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "H-10", desc: "Finalisasi rundown, HT, dan teknis lapangan.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Final TM" },
        ],
      },
      {
        phase: "Fase 5",
        title: "Hari-H (Execution)",
        owner: "Full Crew MANJAH WO",
        items: [
          { id: "w5-1", title: "Ceklis Crew & Rundown Live", pic: "Full Crew MANJAH", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "Hari-H", desc: "Eksekusi timeline hari pernikahan.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Log Hari-H" },
        ],
      },
      {
        phase: "Fase 6",
        title: "Wrap Up & Selesai",
        owner: "Admin MANJAH",
        items: [
          { id: "w6-1", title: "Serah Terima, Pelunasan & Review", pic: "Admin MANJAH", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "Selesai", desc: "Handover laporan akhir acara.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Handover" },
        ],
      },
    ],
    "Engagement Planner": [
      {
        phase: "Fase 1",
        title: "Konsultasi & Deal",
        owner: "Admin MANJAH & Klien",
        items: [
          { id: "e1-1", title: "Submit Form, Eskalasi & MOU/DP", pic: "Admin MANJAH", actorType: "team", needsApproval: false, status: "done", dateLabel: "26 Des 2026", desc: "Jadwal lamaran & DP terkonfirmasi.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • MOU Lamaran" },
        ],
      },
      {
        phase: "Fase 2",
        title: "Konsep & Budgeting",
        owner: "Planner & Klien",
        items: [
          { id: "e2-1", title: "Konsep Dekor & Hantaran", pic: "Planner MANJAH", actorType: "client", needsApproval: true, status: "upcoming", dateLabel: "H-30", desc: "Persetujuan tema, seserahan, dan dokumentasi.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Proposal Lamaran" },
        ],
      },
      {
        phase: "Fase 3",
        title: "Administrasi & KUA",
        owner: "Dilewati",
        skipped: true,
        items: [],
      },
      {
        phase: "Fase 4",
        title: "Koordinasi Teknis",
        owner: "MANJAH & Keluarga",
        items: [
          { id: "e4-1", title: "TM Keluarga & MC Lamaran", pic: "Tim WO MANJAH", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "H-7", desc: "Koordinasi susunan acara & PIC keluarga.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Rundown Lamaran" },
        ],
      },
      {
        phase: "Fase 5",
        title: "Hari-H (Execution)",
        owner: "Crew MANJAH",
        items: [
          { id: "e5-1", title: "Ceklis Crew & Rundown Live", pic: "Crew MANJAH", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "Hari-H", desc: "Koordinasi prosesi lamaran hingga ramah tamah.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Berita Acara" },
        ],
      },
      {
        phase: "Fase 6",
        title: "Wrap Up & Selesai",
        owner: "Admin MANJAH",
        items: [
          { id: "e6-1", title: "Serah Terima & Review", pic: "Admin MANJAH", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "Selesai", desc: "Penutupan acara lamaran.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "PDF • Closing" },
        ],
      },
    ],
  };

  const VENDOR_TEMPLATES_BY_SERVICE = {
    "Wedding Planner": [
      { name: "Venue & Gedung", role: "Lokasi Acara", amount: 25000000, status: "Lunas", file: DEFAULT_EVIDENCE_DOC },
      { name: "Catering Utama", role: "Konsumsi Tamu", amount: 35000000, status: "Termin 2", file: DEFAULT_EVIDENCE_DOC },
      { name: "Dekorasi Pelaminan", role: "Styling & Bunga", amount: 18000000, status: "Lunas", file: DEFAULT_EVIDENCE_DOC },
      { name: "Dokumentasi Foto & Video", role: "Liputan", amount: 10000000, status: "DP", file: DEFAULT_EVIDENCE_DOC },
    ],
    "Wedding On The Day": [
      { name: "Koordinasi Crew WO Hari-H", role: "Operasional", amount: 5000000, status: "Lunas", file: DEFAULT_EVIDENCE_DOC },
      { name: "Sound & HT Komunikasi", role: "Teknis", amount: 1500000, status: "Lunas", file: DEFAULT_EVIDENCE_DOC },
    ],
    "Engagement Planner": [
      { name: "Dekorasi Lamaran", role: "Backdrop & Seserahan", amount: 6500000, status: "Lunas", file: DEFAULT_EVIDENCE_DOC },
      { name: "Dokumentasi Lamaran", role: "Foto", amount: 3500000, status: "DP", file: DEFAULT_EVIDENCE_DOC },
    ],
  };

  const filterStateMap = new WeakMap();

  function escapeHtml(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRp(n) {
    return "Rp " + Math.max(0, Number(n || 0)).toLocaleString("id-ID");
  }

  function formatShortDateId(isoOrDate) {
    if (!isoOrDate) return "-";
    const d = new Date(isoOrDate);
    if (Number.isNaN(d.getTime())) return String(isoOrDate);
    return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
  }

  function readBookingsDb() {
    try { return JSON.parse(localStorage.getItem(STORE_BOOKINGS_KEY) || "{}"); } catch (_) { return {}; }
  }

  function writeBookingsDb(db) {
    try { localStorage.setItem(STORE_BOOKINGS_KEY, JSON.stringify(db)); } catch (_) {}
  }

  function readAppointmentsByCode(code) {
    try {
      const list = JSON.parse(localStorage.getItem(STORE_USER_APPTS_KEY) || "[]");
      if (!Array.isArray(list)) return [];
      const clean = String(code || "").trim().toUpperCase();
      return list.filter((a) => String(a.bookingCode || "").toUpperCase() === clean);
    } catch (_) {
      return [];
    }
  }

  function getServiceName(record) {
    const raw =
      record?.adminService ||
      record?.weddingPax?.serviceName ||
      record?.data?.weddingService ||
      "Wedding Planner";
    if (raw === "All in Wedding") return "Wedding Planner";
    return PHASES_BY_SERVICE[raw] ? raw : "Wedding Planner";
  }

  function getCoupleLabel(record, code) {
    const d = record?.data || record || {};
    if (d.cpw?.nick && d.cpp?.nick) return `${d.cpw.nick} & ${d.cpp.nick}`;
    return record?.bookingReceiver?.name || d.bookingName || d.clientName || code;
  }

  function getCountdownLabel(record) {
    const rawDate = record?.data?.weddingDate || record?.weddingDate || "";
    if (!rawDate) return "Tanggal Hari-H belum diatur";
    const target = new Date(`${rawDate}T00:00:00`);
    if (Number.isNaN(target.getTime())) return "Tanggal Hari-H belum diatur";
    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diffDays = Math.ceil((target - todayMidnight) / (1000 * 60 * 60 * 24));
    if (diffDays > 0) return `H-${diffDays} Menuju Hari Bahagia`;
    if (diffDays === 0) return "Hari Ini Hari Bahagia!";
    return `Selesai (${Math.abs(diffDays)} hari lalu)`;
  }

  function ensureModalsExist() {
    if (!document.getElementById("riwayat-wa-picker-modal")) {
      const waModal = document.createElement("div");
      waModal.id = "riwayat-wa-picker-modal";
      waModal.className = "fixed inset-0 z-[130] hidden bg-plum-950/75 backdrop-blur-sm p-3 sm:p-5 flex items-end sm:items-center justify-center";
      waModal.innerHTML = `
        <div class="w-full max-w-md rounded-t-3xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-2xl space-y-4">
          <div class="flex items-start justify-between gap-3 border-b border-plum-100 pb-3">
            <div>
              <p class="text-[11px] font-extrabold uppercase tracking-widest text-plum-800">Anti-Drama Club • Chat WA</p>
              <h3 class="font-serif text-xl font-bold text-plum-950">Pilih PIC WhatsApp</h3>
              <p id="riwayat-wa-context" class="text-xs text-gray-500 mt-0.5">Pilih tim MANJAH yang ingin dihubungi.</p>
            </div>
            <button id="close-riwayat-wa-modal" type="button" class="h-9 w-9 rounded-full bg-plum-50 hover:bg-plum-100 text-plum-950 font-bold">✕</button>
          </div>
          <div id="riwayat-wa-list" class="space-y-2.5"></div>
        </div>
      `;
      document.body.appendChild(waModal);
      waModal.addEventListener("click", (e) => { if (e.target === waModal) waModal.classList.add("hidden"); });
      waModal.querySelector("#close-riwayat-wa-modal").addEventListener("click", () => waModal.classList.add("hidden"));
    }

    if (!document.getElementById("riwayat-detail-modal")) {
      const m = document.createElement("div");
      m.id = "riwayat-detail-modal";
      m.className = "fixed inset-0 z-[115] hidden bg-plum-950/75 backdrop-blur-sm p-3 sm:p-5 flex items-end sm:items-center justify-center";
      m.innerHTML = `
        <div class="w-full max-w-xl rounded-t-3xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 border-b border-plum-100 pb-3.5">
            <div>
              <span id="riwayat-modal-status" class="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold">-</span>
              <h3 id="riwayat-modal-title" class="font-serif text-xl sm:text-2xl font-bold text-plum-950 mt-2">-</h3>
              <p id="riwayat-modal-meta" class="font-mono text-xs text-gray-500 mt-0.5">-</p>
            </div>
            <button id="close-riwayat-detail-modal" type="button" class="h-9 w-9 rounded-full bg-plum-50 hover:bg-plum-100 text-plum-950 font-bold shrink-0">✕</button>
          </div>
          <div id="riwayat-modal-body" class="space-y-3 text-xs sm:text-sm text-gray-700"></div>
        </div>
      `;
      document.body.appendChild(m);
      m.addEventListener("click", (e) => { if (e.target === m) m.classList.add("hidden"); });
      m.querySelector("#close-riwayat-detail-modal").addEventListener("click", () => m.classList.add("hidden"));
      m.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-preview-doc]");
        if (btn) openDocPreview(btn.dataset.previewTitle, btn.dataset.previewDoc);
      });
    }

    if (!document.getElementById("doc-preview-modal")) {
      const d = document.createElement("div");
      d.id = "doc-preview-modal";
      d.className = "fixed inset-0 z-[125] hidden bg-plum-950/80 backdrop-blur-sm p-3 sm:p-5 flex items-center justify-center";
      d.innerHTML = `
        <div class="w-full max-w-3xl rounded-3xl bg-white p-4 sm:p-6 shadow-2xl space-y-3 max-h-[92vh] flex flex-col">
          <div class="flex items-center justify-between gap-3 border-b border-plum-100 pb-3">
            <div>
              <p class="text-[11px] font-extrabold uppercase tracking-wider text-plum-800">Bukti Resmi</p>
              <h3 id="doc-modal-title" class="font-serif text-lg sm:text-xl font-bold text-plum-950">Dokumen</h3>
            </div>
            <div class="flex items-center gap-2">
              <a id="doc-modal-download" href="#" target="_blank" rel="noopener noreferrer" class="rounded-xl bg-plum-950 hover:bg-plum-800 text-white text-xs font-bold px-3.5 py-2">Buka / Unduh ↗</a>
              <button id="close-doc-modal" type="button" class="h-9 w-9 rounded-full bg-plum-50 hover:bg-plum-100 text-plum-950 font-bold">✕</button>
            </div>
          </div>
          <div id="doc-modal-frame" class="flex-1 min-h-[360px] rounded-2xl border border-plum-100 bg-plum-50/40 overflow-hidden flex items-center justify-center p-2"></div>
        </div>
      `;
      document.body.appendChild(d);
      d.addEventListener("click", (e) => { if (e.target === d) d.classList.add("hidden"); });
      d.querySelector("#close-doc-modal").addEventListener("click", () => d.classList.add("hidden"));
    }
  }

  window.openManjahRiwayatWaPicker = function openManjahRiwayatWaPicker({ code = "", topic = "Konsultasi" } = {}) {
    ensureModalsExist();
    const modal = document.getElementById("riwayat-wa-picker-modal");
    const listEl = document.getElementById("riwayat-wa-list");
    const ctxEl = document.getElementById("riwayat-wa-context");

    ctxEl.textContent = `Kode: ${code || "-"} • Topik: ${topic}`;
    listEl.innerHTML = WA_PICS.map((pic) => {
      const text = encodeURIComponent(
        `Halo ${pic.name} (Tim MANJAH), saya ingin diskusi terkait *${topic}* (Kode Booking: ${code || "-"}).`
      );
      return `
        <a
          href="https://wa.me/${pic.wa}?text=${text}"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between gap-3 rounded-2xl bg-plum-950 hover:bg-plum-800 text-white px-4 py-3.5 transition-colors"
        >
          <div>
            <p class="text-sm font-bold">${escapeHtml(pic.name)}</p>
            <p class="text-[11px] text-plum-100/80">${escapeHtml(pic.role)}</p>
          </div>
          <span class="font-mono text-xs font-extrabold text-gold">${escapeHtml(pic.phone)} ↗</span>
        </a>
      `;
    }).join("");

    modal.classList.remove("hidden");
  };

  function openDocPreview(title, fileUrl) {
    ensureModalsExist();
    const cleanUrl = fileUrl || DEFAULT_EVIDENCE_DOC;
    const ext = cleanUrl.split("?")[0].split(".").pop().toLowerCase();
    const modal = document.getElementById("doc-preview-modal");
    const frame = document.getElementById("doc-modal-frame");

    document.getElementById("doc-modal-title").textContent = title || "Dokumen Bukti";
    document.getElementById("doc-modal-download").href = cleanUrl;

    if (["jpg", "jpeg", "png", "webp", "gif"].includes(ext)) {
      frame.innerHTML = `<img src="${escapeHtml(cleanUrl)}" alt="${escapeHtml(title)}" class="max-h-[65vh] w-auto object-contain rounded-xl" />`;
    } else if (ext === "pdf") {
      frame.innerHTML = `<iframe src="${escapeHtml(cleanUrl)}" class="w-full h-[65vh] rounded-xl bg-white" title="${escapeHtml(title)}"></iframe>`;
    } else {
      frame.innerHTML = `<div class="text-center p-6 space-y-2"><p class="font-bold text-plum-950">File ${escapeHtml(ext.toUpperCase())}</p></div>`;
    }
    modal.classList.remove("hidden");
  }

  function openRiwayatDetailModal(entry, code) {
    ensureModalsExist();
    const modal = document.getElementById("riwayat-detail-modal");
    const badge = document.getElementById("riwayat-modal-status");
    badge.textContent = entry.statusLabel;
    badge.className = `inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${entry.badgeCls}`;

    document.getElementById("riwayat-modal-title").textContent = entry.title;
    document.getElementById("riwayat-modal-meta").textContent = `${entry.dateLabel} • PIC: ${entry.pic}`;

    document.getElementById("riwayat-modal-body").innerHTML = `
      <div class="rounded-2xl bg-plum-50/60 border border-plum-100 p-4 space-y-2">
        <p class="text-gray-700 leading-relaxed">${escapeHtml(entry.desc || "-")}</p>
      </div>
      <div class="flex flex-wrap items-center gap-2 pt-1">
        ${
          entry.file
            ? `<button type="button" data-preview-doc="${escapeHtml(entry.file)}" data-preview-title="${escapeHtml(entry.fileLabel || entry.title)}" class="rounded-xl bg-plum-950 hover:bg-plum-800 text-white text-xs font-bold px-3.5 py-2">${escapeHtml(entry.fileLabel || "Lihat Dokumen")}</button>`
            : ""
        }
        <button type="button" data-riwayat-wa-trigger="${escapeHtml(entry.title)}" class="rounded-xl border border-plum-200 bg-plum-50 hover:bg-plum-100 text-plum-950 text-xs font-bold px-3.5 py-2">
          Chat PIC WA
        </button>
      </div>
    `;

    modal.querySelector("[data-riwayat-wa-trigger]")?.addEventListener("click", () => {
      window.openManjahRiwayatWaPicker({ code, topic: entry.title });
    });

    modal.classList.remove("hidden");
  }

  window.renderManjahRiwayatTab = function renderManjahRiwayatTab(opts = {}) {
    const container =
      typeof opts.container === "string"
        ? document.querySelector(opts.container)
        : opts.container;
    if (!container) return;

    ensureModalsExist();

    const code = String(opts.bookingCode || "").trim().toUpperCase();
    const record = readBookingsDb()[code];
    if (!record) {
      container.innerHTML = `<div class="rounded-2xl border border-dashed border-plum-200 bg-plum-50/40 p-6 text-center text-xs text-gray-600">Data riwayat untuk kode <strong>${escapeHtml(code || "-")}</strong> tidak ditemukan.</div>`;
      return;
    }

    const filterState = filterStateMap.get(container) || { tab: "all" };
    const serviceName = getServiceName(record);
    const coupleLabel = getCoupleLabel(record, code);
    const countdownLabel = getCountdownLabel(record);
    const history = record.history || {};
    const dealProses = Boolean(record.dealProses || history.dealProsesAt);
    const sopIdx = Number.isInteger(history.sopStepIndex) ? history.sopStepIndex : (dealProses ? 0 : -1);

    const basePhases = JSON.parse(JSON.stringify(PHASES_BY_SERVICE[serviceName] || PHASES_BY_SERVICE["Wedding Planner"]));

    // Sisipkan Janji Temu aktif (bukan batal/ditolak) ke Fase 4 (Koordinasi Teknis)
    const activeAppts = readAppointmentsByCode(code).filter((a) => {
      const s = String(a.status || "").toLowerCase();
      return !["cancelled", "canceled", "rejected", "batal", "ditolak"].includes(s);
    });
    const phase4 = basePhases.find((p) => p.phase === "Fase 4");
    if (phase4 && activeAppts.length) {
      activeAppts.forEach((a, i) => {
        const s = String(a.status || "").toLowerCase();
        const isApproved = s === "approved" || s === "disetujui";
        phase4.items.unshift({
          id: `appt-${a.id || i}`,
          title: `Janji Temu: ${a.customActivity || a.category || "Meeting"}`,
          pic: `${a.mode || "Jadwal"} • ${a.id}`,
          actorType: "client",
          needsApproval: !isApproved,
          status: isApproved ? "done" : "pending_client",
          dateLabel: formatShortDateId(a.date),
          desc: a.notes || a.locationSummary || `Slot: ${a.timeSlot || "-"}`,
          file: isApproved ? DEFAULT_EVIDENCE_DOC : "",
          fileLabel: "PDF • Berita Acara",
        });
      });
    }

    // Hitung status & progres
    let totalItems = 0;
    let doneItems = 0;
    const entriesMap = {};

    basePhases.forEach((phase, pIdx) => {
      if (phase.skipped) return;
      phase.items.forEach((it, iIdx) => {
        totalItems += 1;
        if (dealProses && pIdx === 0 && iIdx === 2) it.status = "done";
        if (dealProses && pIdx >= 3 && pIdx - 3 < sopIdx && it.status === "upcoming") it.status = "done";
        if (it.status === "done") doneItems += 1;
        entriesMap[it.id] = it;
      });
    });
    window.__manjahRiwayatEntries = entriesMap;

    const progressPct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;

    const statusBadge = (it) => {
      if (it.status === "done") return { label: "Selesai", cls: "bg-emerald-100 text-emerald-800" };
      if (it.needsApproval) return { label: "Butuh Persetujuan Anda", cls: "bg-amber-100 text-amber-900 border border-amber-300" };
      if (it.actorType === "team") return { label: "Diproses Tim", cls: "bg-plum-950 text-gold" };
      return { label: "Menunggu Penjadwalan", cls: "bg-gray-100 text-gray-600" };
    };

    const vendors = VENDOR_TEMPLATES_BY_SERVICE[serviceName] || VENDOR_TEMPLATES_BY_SERVICE["Wedding Planner"];
    const totalVendor = vendors.reduce((sum, v) => sum + v.amount, 0);

    container.innerHTML = `
      <!-- Sticky Summary Card -->
      <section class="sticky top-20 z-20 rounded-3xl bg-gradient-to-br from-plum-950 via-plum-900 to-plum-800 text-white p-4 sm:p-5 shadow-plum space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p class="text-[10px] font-extrabold uppercase tracking-widest text-gold">Anti-Drama Journey Tracker</p>
            <h2 class="font-serif text-lg sm:text-2xl font-bold">💍 ${escapeHtml(coupleLabel)} • Paket ${escapeHtml(serviceName)}</h2>
          </div>
          <div class="flex items-center gap-2">
            <span class="rounded-full bg-white/10 border border-gold/40 px-3 py-1 text-xs font-extrabold text-gold">${escapeHtml(countdownLabel)}</span>
            <button type="button" data-riwayat-open-wa class="rounded-xl bg-gold hover:bg-gold-light text-plum-950 font-extrabold text-xs px-3 py-1.5">
              Chat PIC WA
            </button>
          </div>
        </div>

        <div class="space-y-1">
          <div class="flex items-center justify-between text-[11px] text-plum-100">
            <span>Progress: <strong class="text-white">${progressPct}% Selesai</strong> (${doneItems}/${totalItems} langkah)</span>
            <label class="flex items-center gap-1.5">
              <span class="text-gold font-bold">Paket:</span>
              <select id="admin-service-select" class="rounded-lg bg-white text-plum-950 font-bold text-[11px] px-2 py-1">
                ${Object.keys(PHASES_BY_SERVICE).map((srv) => `<option value="${escapeHtml(srv)}" ${srv === serviceName ? "selected" : ""}>${escapeHtml(srv)}</option>`).join("")}
              </select>
            </label>
          </div>
          <div class="h-2 w-full rounded-full bg-white/15 overflow-hidden">
            <div class="h-full bg-gold transition-all" style="width:${progressPct}%"></div>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div class="flex flex-wrap gap-1.5 text-xs">
            ${[
              { key: "all", label: "Semua" },
              { key: "action", label: "Menunggu Aksi Anda" },
              { key: "docs", label: "Dokumen" },
            ].map((t) => `
              <button type="button" data-riwayat-filter="${t.key}" class="rounded-xl px-3 py-1.5 text-[11px] font-extrabold transition-colors ${filterState.tab === t.key ? "bg-gold text-plum-950" : "bg-white/10 text-white hover:bg-white/20"}">
                ${t.label}
              </button>
            `).join("")}
          </div>

          <div class="flex gap-2">
            ${
              !dealProses
                ? `<button type="button" data-riwayat-deal-btn class="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-[11px] px-3 py-1.5">✓ Deal Proses (Token 1 Thn)</button>`
                : `<button type="button" data-riwayat-next-step class="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-[11px] px-3 py-1.5">Lanjut Fase SOP →</button>`
            }
          </div>
        </div>
      </section>

      <!-- Modular Phase Timeline (Fase 1 -> Fase 6) -->
      <section class="rounded-3xl bg-white border border-plum-100 shadow-card p-5 sm:p-6 space-y-4 mt-4">
        ${basePhases.map((phase, idx) => {
          const filteredItems = phase.items.filter((it) => {
            if (filterState.tab === "action") return it.needsApproval;
            if (filterState.tab === "docs") return Boolean(it.file);
            return true;
          });

          const isCollapsedDefault = !phase.skipped && idx >= 2 && filteredItems.every((x) => x.status === "upcoming");

          if (filterState.tab !== "all" && !filteredItems.length) return "";

          return `
            <details ${isCollapsedDefault ? "" : "open"} class="rounded-2xl border ${phase.skipped ? "border-gray-200 bg-gray-50/70 opacity-75" : "border-plum-100 bg-plum-50/20"} p-3.5">
              <summary class="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="rounded-full bg-plum-950 text-gold px-2.5 py-0.5 text-[10px] font-extrabold">${escapeHtml(phase.phase)}</span>
                  <h3 class="font-serif text-base sm:text-lg font-bold text-plum-950">${escapeHtml(phase.title)}</h3>
                </div>
                <span class="text-[11px] font-bold ${phase.skipped ? "text-gray-400" : "text-plum-800"}">${escapeHtml(phase.owner)}</span>
              </summary>

              <div class="mt-3 space-y-2">
                ${
                  phase.skipped
                    ? `<p class="text-xs text-gray-500 italic">Fase dilewati untuk paket ${escapeHtml(serviceName)}.</p>`
                    : filteredItems.map((it) => {
                        const meta = statusBadge(it);
                        return `
                          <div data-riwayat-open="${escapeHtml(it.id)}" class="rounded-2xl border ${it.needsApproval ? "border-amber-300 bg-amber-50/70" : "border-plum-100 bg-white"} px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 cursor-pointer hover:border-plum-800 transition-colors">
                            <div class="min-w-0 space-y-0.5">
                              <div class="flex flex-wrap items-center gap-2">
                                <span class="font-mono text-[11px] text-gray-500">${escapeHtml(it.dateLabel)}</span>
                                <span class="text-xs sm:text-sm font-bold text-plum-950">${escapeHtml(it.title)}</span>
                                <span class="rounded-full px-2 py-0.5 text-[10px] font-extrabold ${meta.cls}">${escapeHtml(meta.label)}</span>
                              </div>
                              <p class="text-[11px] text-gray-500">PIC: <strong class="text-plum-900">${escapeHtml(it.pic)}</strong></p>
                            </div>
                            <div class="flex items-center gap-1.5 shrink-0">
                              ${
                                it.needsApproval
                                  ? `<button type="button" data-riwayat-approve="${escapeHtml(it.id)}" class="rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-extrabold px-2.5 py-1.5">Tinjau &amp; Setujui</button>`
                                  : ""
                              }
                              ${
                                it.file
                                  ? `<button type="button" data-preview-doc="${escapeHtml(it.file)}" data-preview-title="${escapeHtml(it.fileLabel || it.title)}" title="${escapeHtml(it.fileLabel)}" class="rounded-lg border border-plum-200 bg-plum-50 hover:bg-plum-100 text-plum-950 text-[10px] font-extrabold px-2.5 py-1.5">${escapeHtml(it.fileLabel)}</button>`
                                  : ""
                              }
                            </div>
                          </div>
                        `;
                      }).join("")
                }
              </div>
            </details>
          `;
        }).join("")}

        <!-- Transparansi Vendor -->
        <div class="space-y-2.5 pt-3 border-t border-plum-100">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-serif text-lg font-bold text-plum-950">Transparansi Pembayaran Vendor</h3>
              <p class="text-xs text-gray-500">${vendors.length} vendor • Total: <strong class="text-plum-950">${escapeHtml(formatRp(totalVendor))}</strong></p>
            </div>
            <span class="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[10px] font-extrabold">Bukti Resmi</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${vendors.map((v) => `
              <div class="rounded-2xl border border-plum-100 bg-plum-50/40 p-3.5 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <p class="text-xs font-extrabold text-plum-950 truncate">${escapeHtml(v.name)}</p>
                  <p class="text-[11px] text-gray-500">${escapeHtml(v.role)} • <span class="font-mono font-bold text-plum-800">${escapeHtml(formatRp(v.amount))}</span></p>
                </div>
                <button type="button" data-preview-doc="${escapeHtml(v.file)}" data-preview-title="PDF • Bukti Bayar ${escapeHtml(v.name)}" class="rounded-lg bg-plum-950 text-gold text-[10px] font-extrabold px-2.5 py-1.5 shrink-0">PDF • Bukti</button>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;

    // Bindings
    container.querySelector("[data-riwayat-open-wa]")?.addEventListener("click", () => {
      window.openManjahRiwayatWaPicker({ code, topic: `Paket ${serviceName}` });
    });

    container.querySelectorAll("[data-riwayat-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterStateMap.set(container, { tab: btn.dataset.riwayatFilter });
        window.renderManjahRiwayatTab(opts);
      });
    });

    container.querySelectorAll("[data-riwayat-approve]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const currentDb = readBookingsDb();
        const rec = currentDb[code];
        if (!rec) return;
        const now = new Date();
        const oneYearLater = new Date(now);
        oneYearLater.setFullYear(oneYearLater.getFullYear() + 1);
        rec.dealProses = true;
        rec.expiresAt = oneYearLater.toISOString();
        rec.history = { ...(rec.history || {}), dealProsesAt: now.toISOString(), sopStepIndex: Math.max(0, sopIdx) };
        currentDb[code] = rec;
        writeBookingsDb(currentDb);
        window.renderManjahRiwayatTab(opts);
      });
    });

    container.querySelectorAll("[data-riwayat-open]").forEach((node) => {
      node.addEventListener("click", (e) => {
        if (e.target.closest("[data-preview-doc], [data-riwayat-approve]")) return;
        const entry = window.__manjahRiwayatEntries?.[node.dataset.riwayatOpen];
        if (entry) openRiwayatDetailModal(entry, code);
      });
    });

    container.querySelectorAll("[data-preview-doc]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openDocPreview(btn.dataset.previewTitle, btn.dataset.previewDoc);
      });
    });

    container.querySelector("#admin-service-select")?.addEventListener("change", (e) => {
      const currentDb = readBookingsDb();
      if (!currentDb[code]) return;
      currentDb[code].adminService = e.target.value;
      writeBookingsDb(currentDb);
      window.renderManjahRiwayatTab(opts);
    });

    container.querySelector("[data-riwayat-deal-btn]")?.addEventListener("click", () => {
      const currentDb = readBookingsDb();
      const rec = currentDb[code];
      if (!rec) return;
      const now = new Date();
      const oneYearLater = new Date(now);
      oneYearLater.setFullYear(oneYearLater.getFullYear() + 1);
      rec.dealProses = true;
      rec.expiresAt = oneYearLater.toISOString();
      rec.history = { ...(rec.history || {}), dealProsesAt: now.toISOString(), sopStepIndex: 0 };
      currentDb[code] = rec;
      writeBookingsDb(currentDb);
      window.renderManjahRiwayatTab(opts);
    });

    container.querySelector("[data-riwayat-next-step]")?.addEventListener("click", () => {
      const currentDb = readBookingsDb();
      const rec = currentDb[code];
      if (!rec) return;
      rec.history = { ...(rec.history || {}), sopStepIndex: sopIdx + 1 };
      currentDb[code] = rec;
      writeBookingsDb(currentDb);
      window.renderManjahRiwayatTab(opts);
    });
  };
})();