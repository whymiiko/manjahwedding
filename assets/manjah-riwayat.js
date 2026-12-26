(function initManjahRiwayat() {
  const STORE_BOOKINGS_KEY = "manjah_bookings_v1";
  const STORE_USER_APPTS_KEY = "manjah_user_appointments_v1";
  const DEFAULT_EVIDENCE_DOC = "evidences/doc1.pdf";

  const WA_PICS = [
    { name: "Mr Addo", phone: "0822-6156-8909", wa: "6282261568909" },
    { name: "Ms Novi", phone: "0811-805-1426", wa: "628118051426" },
  ];

  const PHASES_BY_SERVICE = {
    "Wedding Planner": [
      {
        phase: "Fase 1",
        title: "Konsultasi & Deal",
        owner: "Admin MANJAH & Klien",
        items: [
          { id: "p1-1", title: "Submit Formulir Konsultasi", pic: "Anda & Pasangan", actorType: "client", needsApproval: false, status: "done", dateLabel: "26 Des 2026 • 10:00", desc: "Data kebutuhan pernikahan & estimasi paket terkirim.", isConsultationForm: true, file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
          { id: "p1-2", title: "Eskalasi Form ke Partner", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "done", dateLabel: "26 Des 2026 • 13:30", desc: "Brief diteruskan ke Partner Konsultasi MANJAH.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
          { id: "p1-3", title: "Kontrak Kerja & Konfirmasi DP", pic: "Mr Addo", actorType: "client", needsApproval: true, status: "pending_client", dateLabel: "Menunggu", desc: "Tinjau MOU & DP untuk mengaktifkan token booking 1 tahun.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      {
        phase: "Fase 2",
        title: "Konsep & Budgeting",
        owner: "Planner & Klien",
        items: [
          { id: "p2-1", title: "Kick-off Meeting & Alokasi Budget", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "H-90 • TBD", desc: "Penyusunan timeline persiapan dan pembagian anggaran.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
          { id: "p2-2", title: "Moodboard & Kurasi Vendor Utama", pic: "Mr Addo", actorType: "client", needsApproval: true, status: "upcoming", dateLabel: "H-75 • TBD", desc: "Persetujuan arah visual, venue, catering, dan dekorasi.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      {
        phase: "Fase 3",
        title: "Administrasi & KUA",
        owner: "Klien & Keluarga",
        items: [
          { id: "p3-1", title: "Berkas Nikah, Test Food & Fitting", pic: "Anda & Pasangan", actorType: "client", needsApproval: false, status: "upcoming", dateLabel: "H-45 • TBD", desc: "Kelengkapan administrasi KUA/Catatan Sipil, menu, dan busana.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      {
        phase: "Fase 4",
        title: "Koordinasi Teknis",
        owner: "MANJAH & Vendor",
        items: [
          { id: "p4-1", title: "Pra-TM, TM Vendor & TM Keluarga", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "H-14 • TBD", desc: "Sinkronisasi rundown, loading venue, sound, dan PIC keluarga.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      {
        phase: "Fase 5",
        title: "Hari-H (Execution)",
        owner: "Full Crew MANJAH WO",
        items: [
          { id: "p5-1", title: "Ceklis Crew & Rundown Live", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "Hari-H • 05:00", desc: "Pengawalan penuh prosesi akad/resepsi hingga selesai.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      {
        phase: "Fase 6",
        title: "Wrap Up & Selesai",
        owner: "Admin MANJAH",
        items: [
          { id: "p6-1", title: "Serah Terima, Pelunasan & Review", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "Selesai • TBD", desc: "Berita acara closing, rekap vendor, dan evaluasi.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
    ],
    "Wedding On The Day": [
      {
        phase: "Fase 1",
        title: "Konsultasi & Deal (H-30)",
        owner: "Admin MANJAH & Klien",
        items: [
          { id: "w1-1", title: "Submit Form, Eskalasi & Kontrak/DP", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "done", dateLabel: "26 Des 2026 • 10:00", desc: "Kontrak WOTD & DP terkonfirmasi.", isConsultationForm: true, file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      { phase: "Fase 2", title: "Konsep & Budgeting", owner: "Dilewati / Skip", skipped: true, items: [] },
      {
        phase: "Fase 3",
        title: "Administrasi & KUA",
        owner: "Opsional / Ceklis Mandiri",
        items: [
          { id: "w3-1", title: "Rekap Kontrak Vendor & Berkas", pic: "Anda & Pasangan", actorType: "client", needsApproval: false, status: "upcoming", dateLabel: "H-21 • TBD", desc: "Ceklis mandiri vendor yang sudah dipilih klien.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      {
        phase: "Fase 4",
        title: "Koordinasi Teknis",
        owner: "Tim WO & Vendor",
        items: [
          { id: "w4-1", title: "Handover Vendor, Pra-TM & TM", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "H-10 • TBD", desc: "Finalisasi rundown, HT, dan teknis lapangan.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      {
        phase: "Fase 5",
        title: "Hari-H (Execution)",
        owner: "Full Crew MANJAH WO",
        items: [
          { id: "w5-1", title: "Ceklis Crew & Rundown Live", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "Hari-H • 05:00", desc: "Eksekusi timeline hari pernikahan.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      {
        phase: "Fase 6",
        title: "Wrap Up & Selesai",
        owner: "Admin MANJAH",
        items: [
          { id: "w6-1", title: "Serah Terima, Pelunasan & Review", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "Selesai • TBD", desc: "Handover laporan akhir acara.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
    ],
    "Engagement Planner": [
      {
        phase: "Fase 1",
        title: "Konsultasi & Deal",
        owner: "Admin MANJAH & Klien",
        items: [
          { id: "e1-1", title: "Submit Form, Eskalasi & MOU/DP", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "done", dateLabel: "26 Des 2026 • 10:00", desc: "Jadwal lamaran & DP terkonfirmasi.", isConsultationForm: true, file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      {
        phase: "Fase 2",
        title: "Konsep & Budgeting",
        owner: "Planner & Klien",
        items: [
          { id: "e2-1", title: "Konsep Dekor & Hantaran", pic: "Mr Addo", actorType: "client", needsApproval: true, status: "upcoming", dateLabel: "H-30 • TBD", desc: "Persetujuan tema, seserahan, dan dokumentasi.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      { phase: "Fase 3", title: "Administrasi & KUA", owner: "Dilewati", skipped: true, items: [] },
      {
        phase: "Fase 4",
        title: "Koordinasi Teknis",
        owner: "MANJAH & Keluarga",
        items: [
          { id: "e4-1", title: "TM Keluarga & MC Lamaran", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "H-7 • TBD", desc: "Koordinasi susunan acara & PIC keluarga.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      {
        phase: "Fase 5",
        title: "Hari-H (Execution)",
        owner: "Crew MANJAH",
        items: [
          { id: "e5-1", title: "Ceklis Crew & Rundown Live", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "Hari-H • 08:00", desc: "Koordinasi prosesi lamaran hingga ramah tamah.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
      {
        phase: "Fase 6",
        title: "Wrap Up & Selesai",
        owner: "Admin MANJAH",
        items: [
          { id: "e6-1", title: "Serah Terima & Review", pic: "Mr Addo", actorType: "team", needsApproval: false, status: "upcoming", dateLabel: "Selesai • TBD", desc: "Penutupan acara lamaran.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Dokumen" },
        ],
      },
    ],
  };

  const VENDOR_TEMPLATES_BY_SERVICE = {
    "Wedding Planner": [
      {
        id: "vnd-venue-1",
        name: "Venue & Gedung",
        role: "Lokasi Acara",
        amount: 25000000,
        status: "Lunas",
        file: DEFAULT_EVIDENCE_DOC,
        isPartner: true,
        location: "Balai Kartini, Jakarta Selatan",
        instagram: "@balaikartini.official",
        rating: "4.9",
        tier: "Platinum Partner",
        desc: "Venue ikonik berkapasitas besar dengan akses loading mudah, parkir luas, dan dukungan tata suara standar acara pernikahan nasional maupun internasional.",
        highlights: ["Kapasitas 1.500 tamu", "Area Parkir Luas", "Ruang Rias VIP"],
        profileUrl: "../vendor-profiling/index.html",
      },
      {
        id: "vnd-catering-1",
        name: "Catering Utama",
        role: "Konsumsi Tamu",
        amount: 35000000,
        status: "Term 1",
        file: DEFAULT_EVIDENCE_DOC,
        isPartner: true,
        location: "Jl. Kemang Raya No. 18, Jakarta",
        instagram: "@manjah.catering",
        rating: "4.8",
        tier: "Gold Partner",
        desc: "Layanan katering buffet dan pondokan dengan standar higienis tinggi serta opsi menu Nusantara, Asian, dan Western yang dapat disesuaikan.",
        highlights: ["Food Tasting Gratis", "Standar Halal", "Saji Tepat Waktu"],
        profileUrl: "../vendor-profiling/index.html",
      },
      {
        id: "vnd-dekor-1",
        name: "Dekorasi Pelaminan",
        role: "Styling & Bunga",
        amount: 0,
        status: "Belum Bayar",
        file: "",
        isPartner: false,
        location: "Gedung Menara Hijau Lt. 3, Pancoran",
        instagram: "@senjadekor.id",
      },
      {
        id: "vnd-dok-1",
        name: "Dokumentasi Foto & Video",
        role: "Liputan",
        amount: 10000000,
        status: "DP",
        file: DEFAULT_EVIDENCE_DOC,
        isPartner: false,
        location: "Ruko Cibubur Times Square Blok B2",
        instagram: "@kisahkita.lens",
      },
    ],
    "Wedding On The Day": [
      {
        id: "vnd-wo-1",
        name: "Koordinasi Crew WO Hari-H",
        role: "Operasional",
        amount: 5000000,
        status: "Lunas",
        file: DEFAULT_EVIDENCE_DOC,
        isPartner: true,
        location: "HQ MANJAH, Depok",
        instagram: "@manjah.wo",
        rating: "5.0",
        tier: "Official Internal",
        desc: "Tim koordinator lapangan profesional lintas divisi yang bekerja dengan SOP Anti-Drama Club dari persiapan pagi hingga acara usai.",
        highlights: ["Time-blocking Ketat", "Crew HT Lengkap", "Cue Card MC"],
        profileUrl: "../vendor-profiling/index.html",
      },
      {
        id: "vnd-sound-1",
        name: "Sound & HT Komunikasi",
        role: "Teknis",
        amount: 0,
        status: "Menunggu",
        file: "",
        isPartner: false,
        location: "Gudang Teknis Jl. Margonda, Depok",
        instagram: "@suarapro.event",
      },
    ],
    "Engagement Planner": [
      {
        id: "vnd-eng-dekor",
        name: "Dekorasi Lamaran",
        role: "Backdrop & Seserahan",
        amount: 6500000,
        status: "Lunas",
        file: DEFAULT_EVIDENCE_DOC,
        isPartner: true,
        location: "Studio Dekor, Bintaro",
        instagram: "@tunasdekor.id",
        rating: "4.9",
        tier: "Silver Partner",
        desc: "Spesialis backdrop lamaran minimalis dan modern lengkap dengan tataan kotak seserahan akrilik yang elegan.",
        highlights: ["Custom Warna", "Hias Seserahan", "Bongkar Pasang Cepat"],
        profileUrl: "../vendor-profiling/index.html",
      },
      {
        id: "vnd-eng-dok",
        name: "Dokumentasi Lamaran",
        role: "Foto",
        amount: 3500000,
        status: "DP",
        file: DEFAULT_EVIDENCE_DOC,
        isPartner: false,
        location: "Gedung Graha Pratama, Jakarta Selatan",
        instagram: "@ceritalamaran.pic",
      },
    ],
  };

  const filterStateMap = new WeakMap();
  let pendingConfirmAction = null;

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

  function formatShortDateId(isoOrDate, timeSlot = "") {
    if (!isoOrDate) return "-";
    const d = new Date(isoOrDate);
    if (Number.isNaN(d.getTime())) return String(isoOrDate);
    const datePart = d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
    return timeSlot ? `${datePart} • ${timeSlot}` : datePart;
  }

  function getPaymentStatusMeta(rawStatus, amount) {
    const s = String(rawStatus || "").trim().toLowerCase();
    const numericAmount = Number(amount || 0);
    if (s === "lunas" || s === "paid") {
      return { label: "Lunas", cls: "bg-emerald-100 text-emerald-800 border border-emerald-200", displayAmount: formatRp(numericAmount) };
    }
    if (s === "dp") {
      return { label: "DP", cls: "bg-blue-100 text-blue-800 border border-blue-200", displayAmount: formatRp(numericAmount) };
    }
    if (s === "term 1" || s === "termin 1" || s === "termin 2") {
      return { label: s === "termin 2" ? "Term 2" : "Term 1", cls: "bg-amber-100 text-amber-800 border border-amber-300", displayAmount: formatRp(numericAmount) };
    }
    if (s === "belum bayar" || s === "unpaid") {
      return { label: "Belum Bayar", cls: "bg-red-100 text-red-800 border border-red-200", displayAmount: "Rp 0" };
    }
    return { label: rawStatus || "Menunggu", cls: "bg-red-100 text-red-800 border border-red-200", displayAmount: numericAmount > 0 ? formatRp(numericAmount) : "Rp 0" };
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

  function resolveVendorProfileData(vendor) {
    if (!vendor) return null;
    const globalList = window.MANJAH_VENDOR_PROFILES || window.VENDOR_PROFILES || [];
    if (Array.isArray(globalList) && globalList.length) {
      const matched = globalList.find(
        (p) =>
          (vendor.id && String(p.id) === String(vendor.id)) ||
          String(p.name || "").toLowerCase() === String(vendor.name || "").toLowerCase()
      );
      if (matched) return { ...vendor, ...matched, isPartner: true };
    }
    return vendor;
  }

  function goToConsultationTab(opts = {}) {
    if (typeof opts.onOpenConsultationTab === "function") {
      opts.onOpenConsultationTab();
      return;
    }
    if (typeof window.openManjahConsultationTab === "function") {
      window.openManjahConsultationTab();
      return;
    }
    if (typeof window.setActiveTab === "function") {
      window.setActiveTab("form");
      const panel = document.getElementById("tab-panel-form");
      if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const tabBtn = document.querySelector(
      '#tab-btn-form, [role="tab"][data-tab="form"], [data-tab="formulir-konsultasi"], [data-main-tab="formulir-konsultasi"], #tab-btn-formulir-konsultasi'
    );
    if (tabBtn) {
      tabBtn.click();
      return;
    }

    const formPanel = document.querySelector("#tab-panel-form, #tab-formulir-konsultasi, #formulir-konsultasi");
    if (formPanel) {
      document.querySelectorAll('[role="tabpanel"], [id^="tab-panel-"], [id^="tab-"]').forEach((el) => el.classList.add("hidden"));
      formPanel.classList.remove("hidden");
      formPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function ensureModalsExist() {
    if (!document.getElementById("riwayat-confirm-modal")) {
      const c = document.createElement("div");
      c.id = "riwayat-confirm-modal";
      c.className = "fixed inset-0 z-[140] hidden bg-plum-950/75 backdrop-blur-sm p-3 sm:p-5 flex items-center justify-center";
      c.innerHTML = `
        <div class="w-full max-w-md rounded-3xl bg-white p-5 sm:p-6 shadow-2xl space-y-4">
          <div class="space-y-1.5">
            <p id="riwayat-confirm-badge" class="inline-block rounded-full bg-amber-100 text-amber-900 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">Konfirmasi</p>
            <h3 id="riwayat-confirm-title" class="font-serif text-xl font-bold text-plum-950">Yakin lanjutkan tindakan ini?</h3>
            <p id="riwayat-confirm-desc" class="text-xs sm:text-sm text-gray-600 leading-relaxed">-</p>
          </div>
          <div class="flex items-center justify-end gap-2 pt-2 border-t border-plum-100">
            <button id="riwayat-confirm-cancel" type="button" class="rounded-xl border border-plum-200 bg-plum-50 hover:bg-plum-100 text-plum-950 text-xs font-bold px-4 py-2">Batal</button>
            <button id="riwayat-confirm-ok" type="button" class="rounded-xl bg-plum-950 hover:bg-plum-800 text-gold text-xs font-extrabold px-4 py-2">Ya, Lanjutkan</button>
          </div>
        </div>
      `;
      document.body.appendChild(c);

      const closeConfirm = () => {
        c.classList.add("hidden");
        pendingConfirmAction = null;
      };
      c.addEventListener("click", (e) => { if (e.target === c) closeConfirm(); });
      c.querySelector("#riwayat-confirm-cancel").addEventListener("click", closeConfirm);
      c.querySelector("#riwayat-confirm-ok").addEventListener("click", () => {
        const fn = pendingConfirmAction;
        closeConfirm();
        if (typeof fn === "function") fn();
      });
    }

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

    if (!document.getElementById("riwayat-vendor-modal")) {
      const vm = document.createElement("div");
      vm.id = "riwayat-vendor-modal";
      vm.className = "fixed inset-0 z-[120] hidden bg-plum-950/75 backdrop-blur-sm p-3 sm:p-5 flex items-end sm:items-center justify-center";
      vm.innerHTML = `
        <div class="w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
          <div class="flex items-start justify-between gap-3 border-b border-plum-100 pb-3.5">
            <div id="riwayat-vendor-modal-header" class="space-y-1"></div>
            <button id="close-riwayat-vendor-modal" type="button" class="h-9 w-9 rounded-full bg-plum-50 hover:bg-plum-100 text-plum-950 font-bold shrink-0">✕</button>
          </div>
          <div id="riwayat-vendor-modal-body" class="space-y-3 text-xs sm:text-sm text-gray-700"></div>
        </div>
      `;
      document.body.appendChild(vm);
      vm.addEventListener("click", (e) => { if (e.target === vm) vm.classList.add("hidden"); });
      vm.querySelector("#close-riwayat-vendor-modal").addEventListener("click", () => vm.classList.add("hidden"));
      vm.addEventListener("click", (e) => {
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
          <div id="doc-modal-frame" class="flex-1 min-h-[400px] rounded-2xl border border-plum-100 bg-plum-50/40 overflow-hidden flex items-center justify-center p-2"></div>
        </div>
      `;
      document.body.appendChild(d);
      d.addEventListener("click", (e) => { if (e.target === d) d.classList.add("hidden"); });
      d.querySelector("#close-doc-modal").addEventListener("click", () => d.classList.add("hidden"));
    }
  }

  function openConfirmModal({ badge = "Konfirmasi", title = "Konfirmasi Tindakan", desc = "", okLabel = "Ya, Lanjutkan", okClass = "bg-plum-950 hover:bg-plum-800 text-gold", onConfirm }) {
    ensureModalsExist();
    const modal = document.getElementById("riwayat-confirm-modal");
    document.getElementById("riwayat-confirm-badge").textContent = badge;
    document.getElementById("riwayat-confirm-title").textContent = title;
    document.getElementById("riwayat-confirm-desc").textContent = desc;
    const okBtn = document.getElementById("riwayat-confirm-ok");
    okBtn.textContent = okLabel;
    okBtn.className = `rounded-xl text-xs font-extrabold px-4 py-2 ${okClass}`;
    pendingConfirmAction = onConfirm;
    modal.classList.remove("hidden");
  }

  window.openManjahRiwayatWaPicker = function openManjahRiwayatWaPicker({ code = "", topic = "Konsultasi" } = {}) {
    ensureModalsExist();
    const modal = document.getElementById("riwayat-wa-picker-modal");
    const listEl = document.getElementById("riwayat-wa-list");
    const ctxEl = document.getElementById("riwayat-wa-context");

    ctxEl.textContent = `Kode: ${code || "-"} • Topik: ${topic}`;
    listEl.innerHTML = WA_PICS.map((pic) => {
      const text = encodeURIComponent(
        `Halo ${pic.name}, saya ingin diskusi terkait *${topic}* (Kode Booking: ${code || "-"}).`
      );
      return `
        <a
          href="https://wa.me/${pic.wa}?text=${text}"
          target="_blank"
          rel="noopener noreferrer"
          class="flex items-center justify-between gap-3 rounded-2xl bg-plum-950 hover:bg-plum-800 text-white px-4 py-3.5 transition-colors"
        >
          <p class="text-sm font-bold">${escapeHtml(pic.name)}</p>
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

    document.getElementById("doc-modal-title").textContent = title || "Dokumen";
    document.getElementById("doc-modal-download").href = cleanUrl;

    if (["jpg", "jpeg", "png", "webp", "gif"].includes(ext)) {
      frame.innerHTML = `<img src="${escapeHtml(cleanUrl)}" alt="${escapeHtml(title)}" class="max-h-[68vh] w-auto object-contain rounded-xl" />`;
    } else {
      frame.innerHTML = `<iframe src="${escapeHtml(cleanUrl)}" class="w-full h-[68vh] rounded-xl bg-white" title="${escapeHtml(title || "Dokumen")}"></iframe>`;
    }
    modal.classList.remove("hidden");
  }

  function openRiwayatDetailModal(entry, code, opts, isAdmin) {
    ensureModalsExist();
    const modal = document.getElementById("riwayat-detail-modal");
    const badge = document.getElementById("riwayat-modal-status");
    badge.textContent = entry.statusLabel;
    badge.className = `inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${entry.badgeCls}`;

    const canClientApprove = entry.status !== "done" && entry.needsApproval;
    const canAdminComplete = isAdmin && entry.status !== "done" && !entry.needsApproval;

    if (entry.isAppointment && entry.apptData) {
      const a = entry.apptData;
      document.getElementById("riwayat-modal-title").textContent = a.customActivity || a.category || entry.title;
      document.getElementById("riwayat-modal-meta").textContent = `ID: ${a.id || "-"}`;

      document.getElementById("riwayat-modal-body").innerHTML = `
        <div class="space-y-3 text-xs sm:text-sm pt-1">
          <div class="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-2">
            <span class="font-bold text-plum-950">Klien</span>
            <span class="text-gray-700">${escapeHtml(a.clientName || "-")}</span>
          </div>
          <div class="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-2">
            <span class="font-bold text-plum-950">Tanggal</span>
            <span class="font-mono text-gray-700">${escapeHtml(a.date || "-")}</span>
          </div>
          <div class="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-2">
            <span class="font-bold text-plum-950">Jam</span>
            <span class="font-mono text-gray-700">${escapeHtml(a.timeSlot || "-")}</span>
          </div>
          <div class="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-2">
            <span class="font-bold text-plum-950">Mode</span>
            <span class="text-gray-700">${escapeHtml(a.mode || "-")}</span>
          </div>
          <div class="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-2">
            <span class="font-bold text-plum-950">Lokasi</span>
            <span class="text-gray-700 leading-relaxed">${escapeHtml(a.locationSummary || "-")}</span>
          </div>
          <div class="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-2">
            <span class="font-bold text-plum-950">Kontak</span>
            <span class="font-mono text-gray-700">${escapeHtml(a.phone || "-")}</span>
          </div>
          <div class="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-2">
            <span class="font-bold text-plum-950">Email</span>
            <span class="text-gray-700 break-all">${escapeHtml(a.email || "-")}</span>
          </div>
          <div class="grid grid-cols-[100px_1fr] sm:grid-cols-[120px_1fr] gap-2">
            <span class="font-bold text-plum-950">Catatan</span>
            <span class="text-gray-700">${escapeHtml(a.notes || "")}</span>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2 pt-3 border-t border-plum-100">
          ${
            entry.file
              ? `<button type="button" data-preview-doc="${escapeHtml(entry.file)}" data-preview-title="Dokumen" class="rounded-xl bg-plum-950 hover:bg-plum-800 text-white text-xs font-bold px-4 py-2">Dokumen</button>`
              : ""
          }
          <button type="button" data-riwayat-wa-trigger="${escapeHtml(a.customActivity || entry.title)}" class="rounded-xl border border-plum-200 bg-plum-50 hover:bg-plum-100 text-plum-950 text-xs font-bold px-4 py-2">
            Chat PIC WA
          </button>
        </div>
      `;
    } else {
      document.getElementById("riwayat-modal-title").textContent = entry.title;
      document.getElementById("riwayat-modal-meta").textContent = `${entry.dateLabel} • PIC: ${entry.pic}`;

      document.getElementById("riwayat-modal-body").innerHTML = `
        <div class="rounded-2xl bg-plum-50/60 border border-plum-100 p-4 space-y-2">
          <p class="text-gray-700 leading-relaxed">${escapeHtml(entry.desc || "-")}</p>
        </div>
        <div class="flex flex-wrap items-center gap-2 pt-1">
          ${
            canClientApprove
              ? `<button type="button" id="modal-complete-step-btn" class="rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold px-3.5 py-2">Tinjau &amp; Setujui</button>`
              : ""
          }
          ${
            canAdminComplete
              ? `<button type="button" id="modal-complete-step-btn" class="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold px-3.5 py-2">✓ Tandai Selesai</button>`
              : ""
          }
          ${
            entry.isConsultationForm
              ? `<button type="button" id="modal-go-form-tab-btn" class="rounded-xl bg-plum-950 hover:bg-plum-800 text-white text-xs font-bold px-4 py-2">Form Konsultasi</button>`
              : entry.file
              ? `<button type="button" data-preview-doc="${escapeHtml(entry.file)}" data-preview-title="Dokumen" class="rounded-xl bg-plum-950 hover:bg-plum-800 text-white text-xs font-bold px-4 py-2">Dokumen</button>`
              : ""
          }
          <button type="button" data-riwayat-wa-trigger="${escapeHtml(entry.title)}" class="rounded-xl border border-plum-200 bg-plum-50 hover:bg-plum-100 text-plum-950 text-xs font-bold px-4 py-2">
            Chat PIC WA
          </button>
        </div>
      `;

      modal.querySelector("#modal-go-form-tab-btn")?.addEventListener("click", () => {
        modal.classList.add("hidden");
        goToConsultationTab(opts);
      });

      modal.querySelector("#modal-complete-step-btn")?.addEventListener("click", () => {
        modal.classList.add("hidden");
        triggerCompleteStepConfirm(entry.id, entry.title, code, opts, isAdmin);
      });
    }

    modal.querySelector("[data-riwayat-wa-trigger]")?.addEventListener("click", () => {
      window.openManjahRiwayatWaPicker({ code, topic: entry.title });
    });

    modal.classList.remove("hidden");
  }

  function openVendorDetailModal(rawVendor) {
    ensureModalsExist();
    const v = resolveVendorProfileData(rawVendor);
    const payMeta = getPaymentStatusMeta(v.status, v.amount);
    const igHandle = String(v.instagram || "").replace(/^@/, "");
    const igUrl = igHandle ? `https://instagram.com/${encodeURIComponent(igHandle)}` : "#";

    const modal = document.getElementById("riwayat-vendor-modal");
    const header = document.getElementById("riwayat-vendor-modal-header");
    const body = document.getElementById("riwayat-vendor-modal-body");

    if (v.isPartner) {
      header.innerHTML = `
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="inline-block rounded-full bg-plum-950 text-gold px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">★ Rekanan MANJAH</span>
          ${v.tier ? `<span class="inline-block rounded-full bg-gold/20 text-plum-950 px-2.5 py-0.5 text-[10px] font-extrabold">${escapeHtml(v.tier)}</span>` : ""}
          <span class="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${payMeta.cls}">${escapeHtml(payMeta.label)}</span>
        </div>
        <h3 class="font-serif text-xl sm:text-2xl font-bold text-plum-950 mt-1">${escapeHtml(v.name)}</h3>
        <p class="text-xs text-gray-500">${escapeHtml(v.role)} ${v.rating ? `• ⭐ ${escapeHtml(v.rating)}/5.0` : ""}</p>
      `;

      body.innerHTML = `
        <div class="rounded-2xl bg-plum-50/60 border border-plum-100 p-4 space-y-2.5">
          <p class="text-gray-700 leading-relaxed">${escapeHtml(v.desc || "Vendor resmi terkurasi dalam ekosistem MANJAH.")}</p>
          ${
            Array.isArray(v.highlights) && v.highlights.length
              ? `<div class="flex flex-wrap gap-1.5 pt-1">${v.highlights.map((h) => `<span class="rounded-full bg-white border border-plum-200 px-2.5 py-0.5 text-[10px] font-bold text-plum-900">✓ ${escapeHtml(h)}</span>`).join("")}</div>`
              : ""
          }
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
          <div class="rounded-xl border border-plum-100 p-3">
            <p class="text-[10px] font-bold uppercase text-gray-400">Lokasi / Gedung Office</p>
            <p class="font-semibold text-plum-950 mt-0.5">${escapeHtml(v.location || "-")}</p>
          </div>
          <div class="rounded-xl border border-plum-100 p-3">
            <p class="text-[10px] font-bold uppercase text-gray-400">Instagram</p>
            ${igHandle ? `<a href="${escapeHtml(igUrl)}" target="_blank" rel="noopener noreferrer" class="font-semibold text-plum-800 hover:underline mt-0.5 inline-block">@${escapeHtml(igHandle)} ↗</a>` : `<p class="text-gray-500 mt-0.5">-</p>`}
          </div>
        </div>
        <div class="rounded-xl border border-plum-100 bg-gray-50 p-3 flex items-center justify-between gap-2">
          <span class="text-xs text-gray-600 font-semibold">Nominal Pembayaran</span>
          <span class="font-mono text-sm font-extrabold text-plum-950">${escapeHtml(payMeta.displayAmount)}</span>
        </div>
        <div class="flex flex-wrap items-center gap-2 pt-1">
          ${
            v.file
              ? `<button type="button" data-preview-doc="${escapeHtml(v.file)}" data-preview-title="Dokumen" class="rounded-xl bg-plum-950 hover:bg-plum-800 text-gold text-xs font-extrabold px-4 py-2">Dokumen</button>`
              : ""
          }
          ${
            v.profileUrl
              ? `<a href="${escapeHtml(v.profileUrl)}" target="_blank" rel="noopener noreferrer" class="rounded-xl border border-plum-200 bg-plum-50 hover:bg-plum-100 text-plum-950 text-xs font-bold px-3.5 py-2">Buka Vendor Profiling ↗</a>`
              : ""
          }
        </div>
      `;
    } else {
      header.innerHTML = `
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="inline-block rounded-full bg-gray-100 text-gray-600 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">Vendor Non-Rekanan</span>
          <span class="inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${payMeta.cls}">${escapeHtml(payMeta.label)}</span>
        </div>
        <h3 class="font-serif text-xl sm:text-2xl font-bold text-plum-950 mt-1">${escapeHtml(v.name)}</h3>
      `;

      body.innerHTML = `
        <div class="rounded-2xl border border-plum-100 bg-plum-50/40 p-4 space-y-3 text-xs sm:text-sm">
          <div>
            <p class="text-[10px] font-bold uppercase text-gray-400">Nama Vendor</p>
            <p class="font-bold text-plum-950">${escapeHtml(v.name)}</p>
          </div>
          <div>
            <p class="text-[10px] font-bold uppercase text-gray-400">Lokasi (Gedung / Office)</p>
            <p class="font-semibold text-plum-950">${escapeHtml(v.location || "-")}</p>
          </div>
          <div>
            <p class="text-[10px] font-bold uppercase text-gray-400">Instagram</p>
            ${igHandle ? `<a href="${escapeHtml(igUrl)}" target="_blank" rel="noopener noreferrer" class="font-semibold text-plum-800 hover:underline inline-block">@${escapeHtml(igHandle)} ↗</a>` : `<p class="text-gray-500">-</p>`}
          </div>
        </div>
        ${
          v.file
            ? `<div class="pt-1"><button type="button" data-preview-doc="${escapeHtml(v.file)}" data-preview-title="Dokumen" class="rounded-xl bg-plum-950 hover:bg-plum-800 text-gold text-xs font-extrabold px-4 py-2">Dokumen</button></div>`
            : ""
        }
      `;
    }

    modal.classList.remove("hidden");
  }

  function triggerCompleteStepConfirm(stepId, stepTitle, code, opts, isAdmin) {
    openConfirmModal({
      badge: isAdmin ? "Aksi Admin MANJAH" : "Persetujuan Klien",
      title: isAdmin ? "Tandai Langkah Selesai?" : "Setujui Tahapan Ini?",
      desc: `Apakah Anda yakin ingin menandai "${stepTitle}" sebagai SELESAI? Progress journey tracker akan diperbarui otomatis.`,
      okLabel: "Ya, Selesaikan",
      okClass: "bg-emerald-600 hover:bg-emerald-700 text-white",
      onConfirm: () => {
        const currentDb = readBookingsDb();
        const rec = currentDb[code];
        if (!rec) return;
        const prevIds = Array.isArray(rec.history?.completedStepIds) ? rec.history.completedStepIds : [];
        const nextIds = Array.from(new Set([...prevIds, stepId]));
        rec.history = { ...(rec.history || {}), completedStepIds: nextIds };
        if (stepId === "p1-3") {
          const now = new Date();
          const oneYearLater = new Date(now);
          oneYearLater.setFullYear(oneYearLater.getFullYear() + 1);
          rec.dealProses = true;
          rec.expiresAt = oneYearLater.toISOString();
          rec.history.dealProsesAt = now.toISOString();
        }
        currentDb[code] = rec;
        writeBookingsDb(currentDb);
        window.renderManjahRiwayatTab(opts);
      },
    });
  }

  window.renderManjahRiwayatTab = function renderManjahRiwayatTab(opts = {}) {
    const container =
      typeof opts.container === "string"
        ? document.querySelector(opts.container)
        : opts.container;
    if (!container) return;

    ensureModalsExist();

    const isAdmin = Boolean(opts.isAdmin || opts.role === "admin");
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
    const completedIds = new Set(Array.isArray(history.completedStepIds) ? history.completedStepIds : []);

    const basePhases = JSON.parse(JSON.stringify(PHASES_BY_SERVICE[serviceName] || PHASES_BY_SERVICE["Wedding Planner"]));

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
          pic: "Mr Addo",
          actorType: "client",
          needsApproval: !isApproved,
          status: isApproved ? "done" : "pending_client",
          dateLabel: formatShortDateId(a.date, a.timeSlot || ""),
          desc: a.notes || a.locationSummary || `Slot: ${a.timeSlot || "-"}`,
          file: isApproved ? DEFAULT_EVIDENCE_DOC : "",
          fileLabel: "Dokumen",
          isAppointment: true,
          apptData: { ...a, clientName: a.clientName || coupleLabel },
        });
      });
    }

    const statusBadge = (it) => {
      if (it.status === "done") return { label: "Selesai", cls: "bg-emerald-100 text-emerald-800" };
      if (it.needsApproval) return { label: "Butuh Persetujuan Anda", cls: "bg-amber-100 text-amber-900 border border-amber-300" };
      if (it.actorType === "team") return { label: "Diproses Tim", cls: "bg-plum-950 text-gold" };
      return { label: "Menunggu Jadwal", cls: "bg-gray-100 text-gray-600" };
    };

    let totalItems = 0;
    let doneItems = 0;
    const entriesMap = {};

    basePhases.forEach((phase, pIdx) => {
      if (phase.skipped) return;
      phase.items.forEach((it, iIdx) => {
        totalItems += 1;
        if (completedIds.has(it.id)) {
          it.status = "done";
          it.needsApproval = false;
        } else if (dealProses && pIdx === 0 && iIdx === 2) {
          it.status = "done";
          it.needsApproval = false;
        }
        const meta = statusBadge(it);
        it.statusLabel = meta.label;
        it.badgeCls = meta.cls;
        if (it.status === "done") doneItems += 1;
        entriesMap[it.id] = it;
      });
    });
    window.__manjahRiwayatEntries = entriesMap;

    const progressPct = totalItems ? Math.round((doneItems / totalItems) * 100) : 0;

    const vendors = Array.isArray(record.vendors) && record.vendors.length
      ? record.vendors
      : (VENDOR_TEMPLATES_BY_SERVICE[serviceName] || VENDOR_TEMPLATES_BY_SERVICE["Wedding Planner"]);
    window.__manjahRiwayatVendors = vendors;

    const totalVendor = vendors.reduce((sum, v) => sum + Math.max(0, Number(v.amount || 0)), 0);

    container.innerHTML = `
      <section class="sticky top-20 z-20 rounded-3xl bg-gradient-to-br from-plum-950 via-plum-900 to-plum-800 text-white p-4 sm:p-6 shadow-plum space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div class="space-y-2">
            <p class="text-[10px] font-extrabold uppercase tracking-widest text-gold">Anti-Drama Journey Tracker</p>
            <h2 class="font-serif text-xl sm:text-3xl font-bold">💍 ${escapeHtml(coupleLabel)}</h2>

            <div class="flex flex-wrap items-center gap-2 pt-0.5">
              <div class="inline-flex items-center gap-2 rounded-xl bg-white/15 border border-gold/40 px-3 py-1.5 backdrop-blur-sm">
                <span class="text-[10px] font-extrabold uppercase tracking-wider text-gold">Paket Layanan</span>
                <span class="text-xs font-bold text-white">${escapeHtml(serviceName)}</span>
              </div>
              <div class="inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/20 px-3 py-1.5 backdrop-blur-sm">
                <span class="text-xs font-semibold text-plum-100">📅 ${escapeHtml(countdownLabel)}</span>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-2">
            ${
              dealProses
                ? `<span class="rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-200 px-3 py-1 text-[11px] font-extrabold">✓ Aktif</span>`
                : `<span class="rounded-full bg-white/10 border border-gold/40 text-gold px-3 py-1 text-[11px] font-extrabold">Tahap Konsultasi</span>`
            }
            <button type="button" data-riwayat-open-wa class="rounded-xl bg-gold hover:bg-gold-light text-plum-950 font-extrabold text-xs px-3.5 py-1.5">
              Chat PIC WA
            </button>
          </div>
        </div>

        <div class="space-y-1.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-plum-100">
            <span>Progress: <strong class="text-white">${progressPct}% Selesai</strong> (${doneItems} dari ${totalItems} langkah)</span>
            ${
              isAdmin
                ? `
                  <div class="flex items-center gap-2">
                    <select id="admin-service-select" class="rounded-lg bg-white text-plum-950 font-bold text-[11px] px-2 py-1">
                      ${Object.keys(PHASES_BY_SERVICE).map((srv) => `<option value="${escapeHtml(srv)}" ${srv === serviceName ? "selected" : ""}>${escapeHtml(srv)}</option>`).join("")}
                    </select>
                    ${
                      !dealProses
                        ? `<button type="button" data-riwayat-deal-btn class="rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-[11px] px-2.5 py-1">✓ Deal Proses</button>`
                        : ""
                    }
                  </div>
                `
                : ""
            }
          </div>
          <div class="h-2.5 w-full rounded-full bg-white/15 overflow-hidden">
            <div class="h-full bg-gold transition-all duration-500" style="width:${progressPct}%"></div>
          </div>
        </div>
      </section>

      <div class="flex flex-wrap items-center gap-2 mt-4">
        ${[
          { key: "all", label: "Semua Aktivitas" },
          { key: "action", label: "Menunggu Aksi Anda" },
          { key: "docs", label: "Dokumen" },
        ].map((t) => `
          <button type="button" data-riwayat-filter="${t.key}" class="rounded-xl px-3.5 py-1.5 text-xs font-extrabold transition-colors ${filterState.tab === t.key ? "bg-plum-950 text-gold" : "bg-plum-50 text-plum-900 border border-plum-200 hover:bg-plum-100"}">
            ${t.label}
          </button>
        `).join("")}
      </div>

      <section class="rounded-3xl bg-white border border-plum-100 shadow-card p-5 sm:p-6 space-y-4 mt-3">
        ${basePhases.map((phase, idx) => {
          const filteredItems = phase.items.filter((it) => {
            if (filterState.tab === "action") return it.needsApproval && it.status !== "done";
            if (filterState.tab === "docs") return Boolean(it.file);
            return true;
          });

          const phaseDoneCount = phase.items.filter((x) => x.status === "done").length;
          const isCollapsedDefault = !phase.skipped && idx >= 2 && filteredItems.every((x) => x.status === "upcoming");

          if (filterState.tab !== "all" && !filteredItems.length) return "";

          return `
            <details ${isCollapsedDefault ? "" : "open"} class="rounded-2xl border ${phase.skipped ? "border-gray-200 bg-gray-50/70 opacity-75" : "border-plum-100 bg-plum-50/20"} p-3.5">
              <summary class="cursor-pointer list-none flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="rounded-full bg-plum-950 text-gold px-2.5 py-0.5 text-[10px] font-extrabold">${escapeHtml(phase.phase)}</span>
                  <h3 class="font-serif text-base sm:text-lg font-bold text-plum-950">${escapeHtml(phase.title)}</h3>
                </div>
                <span class="text-[11px] font-bold ${phase.skipped ? "text-gray-400" : "text-plum-800"}">
                  ${phase.skipped ? escapeHtml(phase.owner) : `${phaseDoneCount}/${phase.items.length} Selesai`}
                </span>
              </summary>

              <div class="mt-3 space-y-2">
                ${
                  phase.skipped
                    ? `<p class="text-xs text-gray-500 italic">Fase dilewati untuk paket ${escapeHtml(serviceName)}.</p>`
                    : filteredItems.map((it) => {
                        const meta = statusBadge(it);
                        return `
                          <div data-riwayat-open="${escapeHtml(it.id)}" class="rounded-2xl border ${it.needsApproval && it.status !== "done" ? "border-amber-300 bg-amber-50/70" : "border-plum-100 bg-white"} px-4 py-3 flex items-center justify-between gap-3 cursor-pointer hover:border-plum-800 transition-colors">
                            <div class="min-w-0 space-y-0.5">
                              <p class="font-mono text-[11px] text-gray-500">${escapeHtml(it.dateLabel)}</p>
                              <p class="text-xs sm:text-sm font-bold text-plum-950 truncate">${escapeHtml(it.title)}</p>
                              <p class="text-[11px] text-gray-500">PIC: <strong class="text-plum-900">${escapeHtml(it.pic)}</strong></p>
                            </div>
                            <div class="shrink-0 flex items-center justify-end">
                              <span class="rounded-full px-3 py-1 text-[10px] font-extrabold whitespace-nowrap ${meta.cls}">${escapeHtml(meta.label)}</span>
                            </div>
                          </div>
                        `;
                      }).join("")
                }
              </div>
            </details>
          `;
        }).join("")}

        <div class="space-y-2.5 pt-3 border-t border-plum-100">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-serif text-lg font-bold text-plum-950">Transparansi Pembayaran Vendor</h3>
              <p class="text-xs text-gray-500">${vendors.length} vendor • Total: <strong class="text-plum-950">${escapeHtml(formatRp(totalVendor))}</strong></p>
            </div>
            <span class="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[10px] font-extrabold">Klik kartu untuk detail</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${vendors.map((v, vIdx) => {
              const payMeta = getPaymentStatusMeta(v.status, v.amount);
              return `
                <div data-riwayat-vendor-idx="${vIdx}" class="rounded-2xl border border-plum-100 bg-plum-50/40 hover:bg-plum-50 hover:border-plum-800 p-3.5 flex items-center justify-between gap-3 cursor-pointer transition-colors">
                  <div class="min-w-0 space-y-0.5">
                    <p class="text-xs sm:text-sm font-extrabold text-plum-950 truncate">${escapeHtml(v.name)}</p>
                    <p class="text-[11px] text-gray-500 truncate">${escapeHtml(v.role)} • <span class="font-mono font-bold text-plum-800">${escapeHtml(payMeta.displayAmount)}</span></p>
                  </div>
                  <span class="rounded-full px-2.5 py-1 text-[10px] font-extrabold whitespace-nowrap shrink-0 ${payMeta.cls}">${escapeHtml(payMeta.label)}</span>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      </section>
    `;

    container.querySelector("[data-riwayat-open-wa]")?.addEventListener("click", () => {
      window.openManjahRiwayatWaPicker({ code, topic: `Paket ${serviceName}` });
    });

    container.querySelectorAll("[data-riwayat-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterStateMap.set(container, { tab: btn.dataset.riwayatFilter });
        window.renderManjahRiwayatTab(opts);
      });
    });

    container.querySelectorAll("[data-riwayat-open]").forEach((node) => {
      node.addEventListener("click", () => {
        const entry = window.__manjahRiwayatEntries?.[node.dataset.riwayatOpen];
        if (entry) openRiwayatDetailModal(entry, code, opts, isAdmin);
      });
    });

    container.querySelectorAll("[data-riwayat-vendor-idx]").forEach((node) => {
      node.addEventListener("click", () => {
        const idx = Number(node.dataset.riwayatVendorIdx);
        const vendor = window.__manjahRiwayatVendors?.[idx];
        if (vendor) openVendorDetailModal(vendor);
      });
    });

    container.querySelector("#admin-service-select")?.addEventListener("change", (e) => {
      const nextService = e.target.value;
      e.target.value = serviceName;
      openConfirmModal({
        badge: "Aksi Admin MANJAH",
        title: "Ubah Paket Layanan?",
        desc: `Yakin ingin mengubah paket ${coupleLabel} dari "${serviceName}" menjadi "${nextService}"? Daftar fase akan menyesuaikan.`,
        okLabel: "Ya, Ubah Paket",
        onConfirm: () => {
          const currentDb = readBookingsDb();
          if (!currentDb[code]) return;
          currentDb[code].adminService = nextService;
          writeBookingsDb(currentDb);
          window.renderManjahRiwayatTab(opts);
        },
      });
    });

    container.querySelector("[data-riwayat-deal-btn]")?.addEventListener("click", () => {
      openConfirmModal({
        badge: "Aksi Admin MANJAH",
        title: "Aktifkan Deal Proses?",
        desc: `Apakah Anda yakin ingin mengaktifkan status Deal Proses (token berlaku 1 tahun) untuk ${coupleLabel}?`,
        okLabel: "Ya, Aktifkan",
        okClass: "bg-emerald-600 hover:bg-emerald-700 text-white",
        onConfirm: () => {
          const currentDb = readBookingsDb();
          const rec = currentDb[code];
          if (!rec) return;
          const now = new Date();
          const oneYearLater = new Date(now);
          oneYearLater.setFullYear(oneYearLater.getFullYear() + 1);
          rec.dealProses = true;
          rec.expiresAt = oneYearLater.toISOString();
          rec.history = { ...(rec.history || {}), dealProsesAt: now.toISOString() };
          currentDb[code] = rec;
          writeBookingsDb(currentDb);
          window.renderManjahRiwayatTab(opts);
        },
      });
    });
  };
})();