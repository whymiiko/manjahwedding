(function initManjahRiwayat() {
  const STORE_BOOKINGS_KEY = "manjah_bookings_v1";
  const STORE_USER_APPTS_KEY = "manjah_user_appointments_v1";
  const DEFAULT_EVIDENCE_DOC = "../evidences/doc1.pdf";

  const SOP_STEPS_BY_SERVICE = {
    "Wedding Planner": [
      { key: "deal", title: "Deal Proses & Kontrak Kerja", actor: "Admin MANJAH & Klien", desc: "MOU & DP terkonfirmasi. Token ID Booking aktif 1 tahun.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "MOU & Kontrak (doc1.pdf)" },
      { key: "kickoff", title: "Kick-off Meeting & Penyusunan Budget", actor: "Wedding Planner & Klien", desc: "Penetapan timeline persiapan, alokasi budget, dan konsep utama.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Brief & Budget (doc1.pdf)" },
      { key: "vendor", title: "Kurasi & Booking Vendor Utama", actor: "Wedding Planner", desc: "Finalisasi venue, catering, dekorasi, MUA, foto/video, dan hiburan.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Daftar Vendor (doc1.pdf)" },
      { key: "concept", title: "Concepting, Styling & Layout Acara", actor: "Tim Kreatif & Klien", desc: "Moodboard visual, denah venue, dan alur prosesi adat/nasional.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Layout Acara (doc1.pdf)" },
      { key: "tm", title: "Technical Meeting", actor: "MANJAH & Seluruh Vendor", desc: "Sinkronisasi rundown, loading, listrik, sound, dan pembagian tugas.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Notulen TM (doc1.pdf)" },
      { key: "hari_h", title: "Eksekusi Hari-H", actor: "Full Crew MANJAH WO", desc: "Koordinasi penuh sejak persiapan subuh hingga closing acara.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Rundown Hari-H (doc1.pdf)" },
      { key: "closing", title: "Evaluasi & Serah Terima Closing", actor: "Admin MANJAH", desc: "Laporan akhir acara, pengecekan barang/vendor, dan selesai.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Berita Acara (doc1.pdf)" },
    ],
    "Wedding On The Day": [
      { key: "deal", title: "Deal Proses & Penyerahan Data Vendor", actor: "Admin MANJAH & Klien", desc: "MOU & DP terkonfirmasi. Token ID Booking aktif 1 tahun.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Kontrak WOTD (doc1.pdf)" },
      { key: "collect", title: "Pengumpulan Kontrak Vendor & Brief", actor: "Klien & Tim WO", desc: "Verifikasi daftar vendor yang sudah dipilih klien secara mandiri.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Rekap Vendor (doc1.pdf)" },
      { key: "pratm", title: "Pra Technical Meeting", actor: "Tim WO & Klien", desc: "Penyusunan draft rundown acara & daftar kebutuhan keluarga.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Draft Rundown (doc1.pdf)" },
      { key: "tm", title: "Technical Meeting", actor: "MANJAH & Seluruh Vendor", desc: "Finalisasi rundown, PIC keluarga, dan teknis lapangan.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Final TM (doc1.pdf)" },
      { key: "rehearsal", title: "Gladi Resik & Pengecekan Venue", actor: "PIC Lapangan MANJAH", desc: "Cek kesiapan loading venue, sound system, dan area akad/resepsi.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Cek Venue (doc1.pdf)" },
      { key: "hari_h", title: "Eksekusi Hari-H", actor: "Full Crew MANJAH WO", desc: "Pengawalan penuh timeline dan tamu pada hari pernikahan.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Log Hari-H (doc1.pdf)" },
      { key: "closing", title: "Closing & Handover Laporan Hari-H", actor: "Admin MANJAH", desc: "Serah terima laporan akhir dan acara selesai.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Handover (doc1.pdf)" },
    ],
    "Engagement Planner": [
      { key: "deal", title: "Deal Proses & MOU Lamaran", actor: "Admin MANJAH & Klien", desc: "Konfirmasi jadwal lamaran & DP. Token ID Booking aktif 1 tahun.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "MOU Lamaran (doc1.pdf)" },
      { key: "concept", title: "Konsep & Kurasi Vendor Lamaran", actor: "Planner & Klien", desc: "Penentuan tema, dekorasi, seserahan, catering, dan dokumentasi.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Proposal Lamaran (doc1.pdf)" },
      { key: "tm", title: "Briefing & Technical Meeting", actor: "MANJAH & Keluarga", desc: "Koordinasi susunan acara lamaran, MC, dan PIC keluarga.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Rundown Lamaran (doc1.pdf)" },
      { key: "hari_h", title: "Eksekusi Acara Lamaran", actor: "Crew MANJAH", desc: "Koordinasi prosesi lamaran dari kedatangan hingga ramah tamah.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Berita Acara (doc1.pdf)" },
      { key: "closing", title: "Closing Acara Lamaran", actor: "Admin MANJAH", desc: "Dokumentasi serah terima dan laporan selesai.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Closing (doc1.pdf)" },
    ],
    "All in Wedding": [
      { key: "deal", title: "Deal Proses All-In & Kunci Tanggal", actor: "Admin MANJAH & Klien", desc: "Kontrak paket All-In & DP. Token ID Booking aktif 1 tahun.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Kontrak All-In (doc1.pdf)" },
      { key: "venue", title: "Lock Venue, Catering & Paket Utama", actor: "Planner MANJAH", desc: "Konfirmasi gedung, menu catering, dan kapasitas tamu (pax).", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Invoice Utama (doc1.pdf)" },
      { key: "styling", title: "Fitting Busana, MUA & Food Tasting", actor: "Klien & Tim Vendor", desc: "Persetujuan menu, busana pengantin, orang tua, dan konsep dekor.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Catatan Tasting (doc1.pdf)" },
      { key: "pratm", title: "Pra Technical Meeting", actor: "Tim WO & Klien", desc: "Review progres vendor dan penyusunan draft rundown.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Draft Rundown (doc1.pdf)" },
      { key: "tm", title: "Technical Meeting", actor: "MANJAH & Seluruh Vendor", desc: "Finalisasi semua teknis, layout, dan PIC keluarga.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Final TM (doc1.pdf)" },
      { key: "hari_h", title: "Eksekusi Hari-H", actor: "Full Crew MANJAH WO", desc: "Eksekusi penuh seluruh layanan All-In pada hari pernikahan.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Rundown Hari-H (doc1.pdf)" },
      { key: "closing", title: "Evaluasi & Closing Proyek", actor: "Admin MANJAH", desc: "Penutupan proyek dan serah terima laporan akhir.", file: DEFAULT_EVIDENCE_DOC, fileLabel: "Closing Report (doc1.pdf)" },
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
    "All in Wedding": [
      { name: "Venue & Catering All-In", role: "Paket Utama", amount: 65000000, status: "Termin 2", file: DEFAULT_EVIDENCE_DOC },
      { name: "MUA & Busana Pengantin", role: "Bridal", amount: 16000000, status: "Lunas", file: DEFAULT_EVIDENCE_DOC },
      { name: "Dekorasi & Lighting", role: "Produksi", amount: 22000000, status: "Lunas", file: DEFAULT_EVIDENCE_DOC },
      { name: "Dokumentasi & Entertainment", role: "Hiburan", amount: 12000000, status: "DP", file: DEFAULT_EVIDENCE_DOC },
    ],
  };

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

  function formatDateOnly(isoOrTs) {
    if (!isoOrTs) return "-";
    const d = new Date(isoOrTs);
    if (Number.isNaN(d.getTime())) return String(isoOrTs);
    return d.toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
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
    return SOP_STEPS_BY_SERVICE[raw] ? raw : "Wedding Planner";
  }

  function ensureModalsExist() {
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
      frame.innerHTML = `
        <div class="text-center p-6 space-y-2">
          <p class="font-bold text-plum-950">File ${escapeHtml(ext.toUpperCase() || "DOKUMEN")}</p>
          <p class="text-xs text-gray-600">Klik <strong>Buka / Unduh ↗</strong> di kanan atas untuk melihat dokumen.</p>
        </div>
      `;
    }
    modal.classList.remove("hidden");
  }

  function openRiwayatDetailModal(entry) {
    ensureModalsExist();
    const modal = document.getElementById("riwayat-detail-modal");
    const badge = document.getElementById("riwayat-modal-status");
    badge.textContent = entry.statusLabel;
    badge.className = `inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${entry.badgeCls}`;

    document.getElementById("riwayat-modal-title").textContent = entry.title;
    document.getElementById("riwayat-modal-meta").textContent = `${entry.dateLabel} • PIC: ${entry.actor}`;

    const fileHtml = entry.file
      ? `<button type="button" data-preview-doc="${escapeHtml(entry.file)}" data-preview-title="${escapeHtml(entry.fileLabel || entry.title)}" class="rounded-xl bg-plum-950 hover:bg-plum-800 text-white text-xs font-bold px-3.5 py-2">
           Lihat Dokumen (${escapeHtml(entry.fileLabel || "Bukti")})
         </button>`
      : `<span class="text-xs text-gray-400 italic">Tidak ada lampiran dokumen.</span>`;

    const amountHtml = entry.amount ? `<p class="font-mono font-extrabold text-plum-950">Nominal: ${escapeHtml(formatRp(entry.amount))}</p>` : "";

    document.getElementById("riwayat-modal-body").innerHTML = `
      <div class="rounded-2xl bg-plum-50/60 border border-plum-100 p-4 space-y-2">
        <p class="text-gray-700 leading-relaxed">${escapeHtml(entry.desc || "-")}</p>
        ${amountHtml}
      </div>
      <div class="pt-1">${fileHtml}</div>
    `;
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
    const db = readBookingsDb();
    const record = db[code];

    if (!record) {
      container.innerHTML = `
        <div class="rounded-2xl border border-dashed border-plum-200 bg-plum-50/40 p-6 text-center text-xs text-gray-600">
          Data riwayat untuk kode <strong>${escapeHtml(code || "-")}</strong> tidak ditemukan.
        </div>
      `;
      return;
    }

    const history = record.history || {};
    const serviceName = getServiceName(record);
    const dealProses = Boolean(record.dealProses || history.dealProsesAt);
    const createdAt = record.createdAt || record.submittedAt || new Date().toISOString();
    const completedAt = history.completedAt || null;

    // Section 1: Konsultasi (terbaru di atas)
    const sec1 = [
      {
        id: "s1-3",
        dateLabel: history.contactedAt ? formatDateOnly(history.contactedAt) : "Menunggu",
        title: "Partner Konsultasi MANJAH menghubungi Anda",
        actor: "Partner Konsultasi MANJAH",
        desc: "Diskusi awal mengenai konsep, tanggal acara, dan penyesuaian layanan.",
        statusLabel: history.contactedAt || dealProses ? "Selesai" : "Menunggu Persetujuan",
        badgeCls: history.contactedAt || dealProses ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800",
        active: Boolean(history.contactedAt || dealProses),
        file: history.contactedAt ? DEFAULT_EVIDENCE_DOC : "",
        fileLabel: "Ringkasan Konsultasi",
      },
      {
        id: "s1-2",
        dateLabel: history.escalatedAt ? formatDateOnly(history.escalatedAt) : formatDateOnly(createdAt),
        title: "Admin MANJAH eskalasi form",
        actor: "Admin MANJAH",
        desc: "Data kebutuhan pernikahan & estimasi paket diteruskan ke Partner Konsultasi.",
        statusLabel: "Selesai",
        badgeCls: "bg-emerald-100 text-emerald-800",
        active: true,
        file: DEFAULT_EVIDENCE_DOC,
        fileLabel: "Log Eskalasi",
      },
      {
        id: "s1-1",
        dateLabel: formatDateOnly(createdAt),
        title: "Submit Formulir Konsultasi",
        actor: "Client",
        desc: `Formulir berhasil dikirim dengan kode booking ${code}.`,
        statusLabel: "Selesai",
        badgeCls: "bg-emerald-100 text-emerald-800",
        active: true,
        file: DEFAULT_EVIDENCE_DOC,
        fileLabel: "Bukti Submit Form",
      },
    ];

    // Section 2: Janji Temu (hanya menunggu persetujuan, disetujui, reschedule; batal/ditolak dihapus)
    const activeAppts = readAppointmentsByCode(code)
      .filter((a) => {
        const s = String(a.status || "").toLowerCase();
        return !["cancelled", "canceled", "rejected", "batal", "ditolak"].includes(s);
      })
      .slice()
      .reverse()
      .map((a, idx) => {
        const s = String(a.status || "").toLowerCase();
        const isApproved = s === "approved" || s === "disetujui";
        const isReschedule = s === "reschedule" || Boolean(a.rescheduledAt);
        return {
          id: `s2-${idx}`,
          dateLabel: a.date || "-",
          title: a.customActivity || a.category || "Janji Temu",
          actor: `${a.mode || "-"} • ${a.id}`,
          desc: a.notes || a.locationSummary || `Slot jam: ${a.timeSlot || "-"}`,
          statusLabel: isApproved ? "Disetujui" : isReschedule ? "Reschedule" : "Menunggu Persetujuan",
          badgeCls: isApproved
            ? "bg-emerald-100 text-emerald-800"
            : isReschedule
            ? "bg-amber-100 text-amber-800"
            : "bg-plum-950 text-gold border border-gold/60",
          active: true,
          file: isApproved ? DEFAULT_EVIDENCE_DOC : "",
          fileLabel: "Berita Acara Meeting",
        };
      });

    // Section 3: Tindak Lanjut & SOP sesuai Service Admin (terbaru di atas)
    const sopList = SOP_STEPS_BY_SERVICE[serviceName] || SOP_STEPS_BY_SERVICE["Wedding Planner"];
    const currentIdx = Number.isInteger(history.sopStepIndex) ? history.sopStepIndex : (dealProses ? 0 : -1);

    const sec3 = sopList
      .map((step, idx) => {
        let statusLabel = "Menunggu Persetujuan";
        let badgeCls = "bg-gray-100 text-gray-500";
        let active = false;

        if (completedAt || idx < currentIdx) {
          statusLabel = "Selesai";
          badgeCls = "bg-emerald-100 text-emerald-800";
          active = true;
        } else if (idx === currentIdx) {
          statusLabel = "Sedang Berlangsung";
          badgeCls = "bg-plum-950 text-gold border border-gold/60";
          active = true;
        }

        return {
          id: `s3-${idx}`,
          dateLabel: idx === 0 && history.dealProsesAt ? formatDateOnly(history.dealProsesAt) : (active ? "Aktif" : "Belum"),
          title: step.title,
          actor: step.actor,
          desc: step.desc,
          statusLabel,
          badgeCls,
          active,
          file: active ? step.file : "",
          fileLabel: step.fileLabel,
        };
      })
      .reverse();

    const vendors = VENDOR_TEMPLATES_BY_SERVICE[serviceName] || VENDOR_TEMPLATES_BY_SERVICE["Wedding Planner"];
    const totalVendor = vendors.reduce((sum, v) => sum + v.amount, 0);

    const sections = [
      { title: `Tindak Lanjut & SOP (${serviceName})`, tag: "Section 3 • Terbaru", items: sec3 },
      { title: "Janji Temu", tag: "Section 2", items: activeAppts },
      { title: "Konsultasi", tag: "Section 1 • Awal", items: sec1 },
    ];

    const entriesMap = {};
    sections.forEach((s) => s.items.forEach((it) => { entriesMap[it.id] = it; }));
    window.__manjahRiwayatEntries = entriesMap;

    const renderSectionCards = (sec) => {
      if (!sec.items.length) {
        return `<div class="rounded-2xl border border-dashed border-plum-200 p-4 text-xs text-gray-500">Belum ada janji temu aktif (menunggu persetujuan / disetujui).</div>`;
      }
      return `
        <div class="relative pl-6 space-y-2.5 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-plum-100">
          ${sec.items
            .map((it) => `
              <div class="relative">
                <span class="absolute -left-6 top-3.5 h-3.5 w-3.5 rounded-full ${it.active ? "bg-gold ring-4 ring-amber-100" : "bg-gray-300 ring-4 ring-gray-100"}"></span>
                <div
                  role="button"
                  tabindex="0"
                  data-riwayat-open="${escapeHtml(it.id)}"
                  class="rounded-2xl border ${it.active ? "border-plum-200 bg-white hover:border-plum-800" : "border-gray-200 bg-gray-50/70 opacity-80"} px-3.5 py-2.5 flex items-center justify-between gap-2 cursor-pointer transition-colors"
                >
                  <div class="min-w-0 flex-1 grid grid-cols-1 sm:grid-cols-12 items-center gap-1.5 sm:gap-2">
                    <span class="sm:col-span-3 font-mono text-[11px] text-gray-500">${escapeHtml(it.dateLabel)}</span>
                    <span class="sm:col-span-6 text-xs sm:text-sm font-bold text-plum-950 truncate">${escapeHtml(it.title)}</span>
                    <span class="sm:col-span-3 sm:justify-self-end rounded-full px-2.5 py-0.5 text-[10px] font-extrabold w-fit ${it.badgeCls}">${escapeHtml(it.statusLabel)}</span>
                  </div>

                  <div class="flex items-center gap-1.5 shrink-0">
                    ${
                      it.file
                        ? `<button type="button" data-preview-doc="${escapeHtml(it.file)}" data-preview-title="${escapeHtml(it.fileLabel || it.title)}" class="rounded-lg border border-plum-200 bg-plum-50 hover:bg-plum-100 text-plum-950 text-[10px] font-extrabold px-2 py-1.5">Doc</button>`
                        : ""
                    }
                    <button type="button" data-riwayat-open="${escapeHtml(it.id)}" title="Lihat Detail" class="h-8 w-8 rounded-lg border border-plum-200 bg-white hover:bg-plum-950 hover:text-gold text-plum-950 flex items-center justify-center">
                      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                  </div>
                </div>
              </div>
            `)
            .join("")}
        </div>
      `;
    };

    const latestActive = sec3.find((x) => x.active) || activeAppts[0] || sec1[0];
    const tokenBadge = dealProses
      ? `<span class="rounded-full bg-emerald-400/20 border border-emerald-300/50 px-3 py-1 text-[11px] font-extrabold text-emerald-200">Deal Proses • Token 1 Tahun</span>`
      : `<span class="rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[11px] font-bold text-gold">Belum Deal Proses</span>`;

    container.innerHTML = `
      <section class="rounded-3xl bg-gradient-to-br from-plum-950 via-plum-900 to-plum-800 text-white p-5 sm:p-6 shadow-plum space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p class="text-[11px] font-extrabold uppercase tracking-widest text-gold">Summary Riwayat</p>
            <h2 class="font-serif text-xl sm:text-2xl font-bold mt-0.5">${escapeHtml(latestActive?.statusLabel || "Aktif")}</h2>
          </div>
          ${tokenBadge}
        </div>

        <p class="text-xs sm:text-sm text-plum-100/95">
          Kegiatan terakhir: <strong class="text-white">${escapeHtml(latestActive?.title || "-")}</strong>
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div class="rounded-2xl bg-white/10 border border-white/15 p-3">
            <p class="text-[10px] uppercase text-gold font-bold">Tanggal Mulai</p>
            <p class="font-bold mt-0.5">${escapeHtml(formatDateOnly(createdAt))}</p>
          </div>
          <div class="rounded-2xl bg-white/10 border border-white/15 p-3">
            <p class="text-[10px] uppercase text-gold font-bold">Tanggal Selesai</p>
            <p class="font-bold mt-0.5">${completedAt ? escapeHtml(formatDateOnly(completedAt)) : "Belum Selesai"}</p>
          </div>
          <div class="rounded-2xl bg-white/10 border border-white/15 p-3">
            <p class="text-[10px] uppercase text-gold font-bold">Masa Berlaku Token</p>
            <p class="font-bold mt-0.5">${record.expiresAt ? escapeHtml(formatDateOnly(record.expiresAt)) : "Aktif"}</p>
          </div>
        </div>

        <div class="pt-2 border-t border-white/15 flex flex-wrap items-center justify-between gap-2">
          <label class="flex items-center gap-2 text-xs">
            <span class="text-gold font-bold">Service Admin:</span>
            <select id="admin-service-select" class="rounded-xl bg-white text-plum-950 font-bold text-xs px-3 py-1.5">
              ${Object.keys(SOP_STEPS_BY_SERVICE).map((srv) => `<option value="${escapeHtml(srv)}" ${srv === serviceName ? "selected" : ""}>${escapeHtml(srv)}</option>`).join("")}
            </select>
          </label>

          <div class="flex flex-wrap gap-2">
            ${
              !dealProses
                ? `<button type="button" data-riwayat-deal-btn class="rounded-xl bg-gold hover:bg-gold-light text-plum-950 font-extrabold text-xs px-3.5 py-2">✓ Deal Proses (Token 1 Tahun)</button>`
                : `<button type="button" data-riwayat-next-step class="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs px-3.5 py-2">Lanjut Step SOP →</button>`
            }
          </div>
        </div>
      </section>

      <section class="rounded-3xl bg-white border border-plum-100 shadow-card p-5 sm:p-6 space-y-6">
        ${sections.map((sec) => `
          <div class="space-y-2.5">
            <div class="flex items-center justify-between border-b border-plum-100 pb-2">
              <h3 class="font-serif text-lg font-bold text-plum-950">${escapeHtml(sec.title)}</h3>
              <span class="rounded-full bg-plum-100 text-plum-900 px-2.5 py-0.5 text-[10px] font-extrabold">${escapeHtml(sec.tag)}</span>
            </div>
            ${renderSectionCards(sec)}
          </div>
        `).join("")}

        <div class="space-y-2.5 pt-2 border-t border-plum-100">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 class="font-serif text-lg font-bold text-plum-950">Transparansi Pembayaran Vendor</h3>
              <p class="text-xs text-gray-500">${vendors.length} vendor terlibat • Total: <strong class="text-plum-950">${escapeHtml(formatRp(totalVendor))}</strong></p>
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
                <div class="flex items-center gap-1.5 shrink-0">
                  <span class="rounded-full bg-emerald-100 text-emerald-800 px-2 py-0.5 text-[10px] font-extrabold">${escapeHtml(v.status)}</span>
                  <button type="button" data-preview-doc="${escapeHtml(v.file)}" data-preview-title="Bukti Bayar — ${escapeHtml(v.name)}" class="rounded-lg bg-plum-950 text-gold text-[10px] font-extrabold px-2.5 py-1.5">Bukti</button>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;

    container.querySelectorAll("[data-riwayat-open]").forEach((node) => {
      node.addEventListener("click", (e) => {
        if (e.target.closest("[data-preview-doc]")) return;
        const entry = window.__manjahRiwayatEntries?.[node.dataset.riwayatOpen];
        if (entry) openRiwayatDetailModal(entry);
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
      currentDb[code].history = { ...(currentDb[code].history || {}), sopStepIndex: dealProses ? 0 : -1 };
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
      rec.dealProsesAt = now.toISOString();
      rec.expiresAt = oneYearLater.toISOString();
      rec.history = {
        ...(rec.history || {}),
        escalatedAt: rec.history?.escalatedAt || now.toISOString(),
        contactedAt: rec.history?.contactedAt || now.toISOString(),
        dealProsesAt: now.toISOString(),
        sopStepIndex: 0,
      };
      currentDb[code] = rec;
      writeBookingsDb(currentDb);

      const expiryTextEl = document.getElementById("active-expiry-text");
      if (expiryTextEl) {
        expiryTextEl.textContent = `Berlaku s/d ${oneYearLater.toLocaleString("id-ID")} (Deal Proses)`;
      }
      window.renderManjahRiwayatTab(opts);
    });

    container.querySelector("[data-riwayat-next-step]")?.addEventListener("click", () => {
      const currentDb = readBookingsDb();
      const rec = currentDb[code];
      if (!rec) return;

      const sopList = SOP_STEPS_BY_SERVICE[getServiceName(rec)] || SOP_STEPS_BY_SERVICE["Wedding Planner"];
      const prevIdx = Number.isInteger(rec.history?.sopStepIndex) ? rec.history.sopStepIndex : 0;
      const nextIdx = prevIdx + 1;

      rec.history = { ...(rec.history || {}), sopStepIndex: Math.min(nextIdx, sopList.length - 1) };
      if (nextIdx >= sopList.length) rec.history.completedAt = new Date().toISOString();
      currentDb[code] = rec;
      writeBookingsDb(currentDb);
      window.renderManjahRiwayatTab(opts);
    });
  };
})();