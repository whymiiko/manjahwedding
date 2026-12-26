(function initManjahRiwayat() {
  const STORE_BOOKINGS_KEY = "manjah_bookings_v1";
  const STORE_USER_APPTS_KEY = "manjah_user_appointments_v1";

  function escapeHtml(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDateTime(isoOrTs) {
    if (!isoOrTs) return "Belum terjadwal";
    const d = new Date(isoOrTs);
    if (Number.isNaN(d.getTime())) return String(isoOrTs);
    return (
      d.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }) +
      ", " +
      d.toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }) +
      " WIB"
    );
  }

  function formatDateOnly(isoOrTs) {
    if (!isoOrTs) return "-";
    const d = new Date(isoOrTs);
    if (Number.isNaN(d.getTime())) return String(isoOrTs);
    return d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  function readBookingsDb() {
    try {
      return JSON.parse(localStorage.getItem(STORE_BOOKINGS_KEY) || "{}");
    } catch (_) {
      return {};
    }
  }

  function writeBookingsDb(db) {
    try {
      localStorage.setItem(STORE_BOOKINGS_KEY, JSON.stringify(db));
    } catch (_) {}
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

  /**
   * SOP Standar Wedding Service (urutan kronologis dari awal ke akhir).
   * Saat dirender, otomatis dibalik agar step TERBARU berada di PALING ATAS.
   */
  const SOP_STEPS_BY_SERVICE = {
    "Wedding Planner": [
      { key: "deal", title: "Deal Proses & Kontrak Kerja", actor: "Admin MANJAH & Klien", desc: "Penandatanganan MOU & DP. Token ID Booking aktif 1 tahun." },
      { key: "kickoff", title: "Kick-off Meeting & Penyusunan Budget", actor: "Wedding Planner & Klien", desc: "Penetapan timeline persiapan, alokasi budget, dan konsep utama." },
      { key: "vendor", title: "Kurasi & Booking Vendor Utama", actor: "Wedding Planner", desc: "Finalisasi venue, catering, dekorasi, MUA, foto/video, dan hiburan." },
      { key: "concept", title: "Concepting, Styling & Layout Acara", actor: "Tim Kreatif & Klien", desc: "Moodboard visual, denah venue, dan alur prosesi adat/nasional." },
      { key: "tm", title: "Technical Meeting (TM) Seluruh Vendor", actor: "MANJAH & Seluruh Vendor", desc: "Sinkronisasi rundown, loading, listrik, sound, dan pembagian tugas." },
      { key: "hari_h", title: "Eksekusi Hari-H (Wedding Day)", actor: "Full Crew MANJAH WO", desc: "Koordinasi penuh sejak persiapan subuh hingga closing acara." },
      { key: "closing", title: "Evaluasi & Serah Terima Closing", actor: "Admin MANJAH", desc: "Laporan akhir acara, pengecekan barang/vendor, dan selesai." },
    ],
    "Wedding On The Day": [
      { key: "deal", title: "Deal Proses & Penyerahan Data Vendor", actor: "Admin MANJAH & Klien", desc: "MOU & DP terkonfirmasi. Token ID Booking aktif 1 tahun." },
      { key: "collect", title: "Pengumpulan Kontrak Vendor & Brief", actor: "Klien & Tim WO", desc: "Verifikasi daftar vendor yang sudah dipilih klien secara mandiri." },
      { key: "pratm", title: "Pra Technical Meeting (Pra TM)", actor: "Tim WO & Klien", desc: "Penyusunan draft rundown acara & daftar kebutuhan keluarga." },
      { key: "tm", title: "Technical Meeting (TM) H-14 / H-7", actor: "MANJAH & Seluruh Vendor", desc: "Finalisasi rundown, PIC keluarga, dan teknis lapangan." },
      { key: "rehearsal", title: "Gladi Resik / Pengecekan Venue", actor: "PIC Lapangan MANJAH", desc: "Cek kesiapan loading venue, sound system, dan area akad/resepsi." },
      { key: "hari_h", title: "Eksekusi Hari-H (Wedding Day)", actor: "Full Crew MANJAH WO", desc: "Pengawalan penuh timeline dan tamu pada hari pernikahan." },
      { key: "closing", title: "Closing & Handover Laporan Hari-H", actor: "Admin MANJAH", desc: "Serah terima laporan akhir, angpau/logistik, dan acara selesai." },
    ],
    "Engagement Planner": [
      { key: "deal", title: "Deal Proses & MOU Lamaran", actor: "Admin MANJAH & Klien", desc: "Konfirmasi jadwal lamaran & DP. Token ID Booking aktif 1 tahun." },
      { key: "concept", title: "Konsep & Kurasi Vendor Lamaran", actor: "Planner & Klien", desc: "Penentuan tema, dekorasi, seserahan, catering, dan dokumentasi." },
      { key: "tm", title: "Briefing & Technical Meeting Ringkas", actor: "MANJAH & Keluarga", desc: "Koordinasi susunan acara lamaran, MC, dan PIC keluarga." },
      { key: "hari_h", title: "Eksekusi Acara Lamaran", actor: "Crew MANJAH", desc: "Koordinasi prosesi lamaran dari kedatangan hingga ramah tamah." },
      { key: "closing", title: "Closing Acara Lamaran", actor: "Admin MANJAH", desc: "Dokumentasi serah terima dan laporan selesai." },
    ],
    "All in Wedding": [
      { key: "deal", title: "Deal Proses All-In & Kunci Tanggal", actor: "Admin MANJAH & Klien", desc: "Kontrak paket All-In & DP. Token ID Booking aktif 1 tahun." },
      { key: "venue", title: "Lock Venue, Catering & Paket Utama", actor: "Planner MANJAH", desc: "Konfirmasi gedung, menu catering, dan kapasitas tamu (pax)." },
      { key: "styling", title: "Fitting Busana, MUA & Food Tasting", actor: "Klien & Tim Vendor", desc: "Persetujuan menu, busana pengantin, orang tua, dan konsep dekor." },
      { key: "pratm", title: "Pra Technical Meeting (Pra TM)", actor: "Tim WO & Klien", desc: "Review progres vendor dan penyusunan draft rundown." },
      { key: "tm", title: "Technical Meeting (TM) Final", actor: "MANJAH & Seluruh Vendor", desc: "Finalisasi semua teknis, layout, dan PIC keluarga." },
      { key: "hari_h", title: "Eksekusi Hari-H (Wedding Day)", actor: "Full Crew MANJAH WO", desc: "Eksekusi penuh seluruh layanan All-In pada hari pernikahan." },
      { key: "closing", title: "Evaluasi & Closing Proyek", actor: "Admin MANJAH", desc: "Penutupan proyek dan serah terima laporan akhir." },
    ],
  };

  function getServiceName(record) {
    const wp = record?.weddingPax || {};
    const data = record?.data || {};
    const raw = String(wp.serviceName || data.weddingService || "Wedding Planner").trim();
    return SOP_STEPS_BY_SERVICE[raw] ? raw : "Wedding Planner";
  }

  function buildRiwayatData(code, record) {
    const history = record?.history || {};
    const createdAt = record?.createdAt || record?.submittedAt || new Date().toISOString();
    const dealProses = Boolean(record?.dealProses || history.dealProsesAt);
    const dealAt = history.dealProsesAt || record?.dealProsesAt || null;
    const completedAt = history.completedAt || null;
    const serviceName = getServiceName(record);
    const appts = readAppointmentsByCode(code);

    // ─── SECTION 1: KONSULTASI (chronological, nanti dibalik) ───
    const sec1 = [
      {
        title: "Submit Formulir Konsultasi",
        actor: "Client",
        time: formatDateTime(createdAt),
        desc: `Formulir berhasil dikirim dengan kode booking ${code}.`,
        state: "done",
      },
      {
        title: "Admin MANJAH eskalasi form",
        actor: "Admin MANJAH",
        time: history.escalatedAt ? formatDateTime(history.escalatedAt) : "Otomatis / Dalam antrean",
        desc: "Data kebutuhan pernikahan & estimasi paket diteruskan ke Partner Konsultasi.",
        state: history.escalatedAt || appts.length > 0 || dealProses ? "done" : "active",
      },
      {
        title: "Partner Konsultasi MANJAH menghubungi Anda",
        actor: "Partner Konsultasi MANJAH",
        time: history.contactedAt ? formatDateTime(history.contactedAt) : "Menunggu konfirmasi",
        desc: "Diskusi awal mengenai konsep, tanggal acara, dan penyesuaian layanan.",
        state: history.contactedAt || appts.length > 0 || dealProses ? "done" : "pending",
      },
    ];

    // ─── SECTION 2: JANJI TEMU (chronological, nanti dibalik) ───
    const sec2 = appts.length
      ? appts.map((a) => {
          const st = String(a.status || "").toLowerCase();
          const isApproved = st === "approved" || st === "disetujui";
          const isCancelled = st === "cancelled" || st === "rejected" || st === "batal" || st === "ditolak";
          const isReschedule = st === "reschedule" || Boolean(a.rescheduledAt);

          let labelStatus = "Menunggu Persetujuan";
          let nodeState = "active";
          if (isApproved) {
            labelStatus = "Disetujui";
            nodeState = "done";
          } else if (isCancelled) {
            labelStatus = "Batal / Ditolak";
            nodeState = "cancelled";
          } else if (isReschedule) {
            labelStatus = "Reschedule";
            nodeState = "active";
          }

          return {
            title: `${a.customActivity || a.category || "Janji Temu"} — ${labelStatus}`,
            actor: `${a.mode || "-"} • ID: ${a.id}`,
            time: `${a.date || "-"} (${a.timeSlot || "-"})`,
            desc: a.notes || a.locationSummary || "Penjadwalan pertemuan dengan tim MANJAH.",
            state: nodeState,
          };
        })
      : [
          {
            title: "Belum ada aktivitas Janji Temu",
            actor: "Client / Admin MANJAH",
            time: "Belum terjadwal",
            desc: "Ajukan jadwal Pra TM, Technical Meeting, atau konsultasi pada tab Agenda.",
            state: "pending",
          },
        ];

    // ─── SECTION 3: TINDAK LANJUT & SOP SERVICE (chronological, nanti dibalik) ───
    const sopList = SOP_STEPS_BY_SERVICE[serviceName] || SOP_STEPS_BY_SERVICE["Wedding Planner"];
    const currentStepIdx = Number.isInteger(history.sopStepIndex)
      ? history.sopStepIndex
      : dealProses
      ? 0
      : -1;

    const sec3 = sopList.map((step, idx) => {
      let state = "pending";
      let time = "Belum dimulai";
      if (completedAt || idx < currentStepIdx) {
        state = "done";
        time = idx === 0 && dealAt ? formatDateTime(dealAt) : "Selesai";
      } else if (idx === currentStepIdx) {
        state = "active";
        time = idx === 0 && dealAt ? formatDateTime(dealAt) : "Sedang berlangsung";
      }
      return {
        title: step.title,
        actor: step.actor,
        time,
        desc: step.desc,
        state,
        isDealStep: step.key === "deal",
      };
    });

    // Tentukan status terakhir untuk Card Summary
    const latestActiveSec3 = [...sec3].reverse().find((s) => s.state === "active" || s.state === "done");
    const latestActiveSec2 = [...sec2].reverse().find((s) => s.state === "active" || s.state === "done");
    const latestActiveSec1 = [...sec1].reverse().find((s) => s.state === "active" || s.state === "done");

    let summaryStatus = "Menunggu Konfirmasi";
    let summaryActivity = latestActiveSec1?.title || "Submit Formulir Konsultasi";
    if (completedAt) {
      summaryStatus = "Selesai";
      summaryActivity = `Proyek ${serviceName} telah selesai.`;
    } else if (latestActiveSec3) {
      summaryStatus = latestActiveSec3.state === "active" ? "Sedang Berjalan" : "Deal Proses";
      summaryActivity = latestActiveSec3.title;
    } else if (latestActiveSec2 && appts.length > 0) {
      summaryStatus = "Proses Janji Temu";
      summaryActivity = latestActiveSec2.title;
    }

    return {
      serviceName,
      createdAt,
      completedAt,
      dealProses,
      dealAt,
      expiresAt: record?.expiresAt || record?.expiredAt || null,
      summaryStatus,
      summaryActivity,
      sections: [
        { id: "tindak-lanjut", badge: "Section 3 • Terbaru", title: `Tindak Lanjut & SOP (${serviceName})`, items: sec3.slice().reverse() },
        { id: "janji-temu", badge: "Section 2", title: "Janji Temu", items: sec2.slice().reverse() },
        { id: "konsultasi", badge: "Section 1 • Awal", title: "Konsultasi", items: sec1.slice().reverse() },
      ],
    };
  }

  function renderDotAndClass(state) {
    if (state === "done") {
      return {
        dot: "bg-emerald-500 ring-4 ring-emerald-100",
        title: "text-plum-950 font-extrabold",
        badge: "bg-emerald-100 text-emerald-800",
        badgeText: "Selesai",
        card: "bg-white border-emerald-200",
      };
    }
    if (state === "active") {
      return {
        dot: "bg-gold ring-4 ring-amber-200 animate-pulse",
        title: "text-plum-950 font-extrabold",
        badge: "bg-plum-950 text-gold border border-gold/60",
        badgeText: "Sedang Berlangsung",
        card: "bg-amber-50/60 border-gold",
      };
    }
    if (state === "cancelled") {
      return {
        dot: "bg-rose-500 ring-4 ring-rose-100",
        title: "text-rose-900 font-bold line-through",
        badge: "bg-rose-600 text-white",
        badgeText: "Batal / Ditolak",
        card: "bg-rose-50/60 border-rose-200",
      };
    }
    return {
      dot: "bg-gray-300 ring-4 ring-gray-100",
      title: "text-gray-500 font-semibold",
      badge: "bg-gray-100 text-gray-500",
      badgeText: "Belum Dimulai",
      card: "bg-gray-50/60 border-gray-200 opacity-75",
    };
  }

  window.renderManjahRiwayatTab = function renderManjahRiwayatTab(opts = {}) {
    const container =
      typeof opts.container === "string"
        ? document.querySelector(opts.container)
        : opts.container;
    if (!container) return;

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

    const data = buildRiwayatData(code, record);
    const tokenStatusHtml = data.dealProses
      ? `<span class="inline-flex items-center rounded-full bg-emerald-400/20 border border-emerald-300/50 px-3 py-1 text-[11px] font-extrabold text-emerald-200">Deal Proses • Token Aktif 1 Tahun</span>`
      : `<span class="inline-flex items-center rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[11px] font-bold text-gold">Belum Deal Proses</span>`;

    const sectionsHtml = data.sections
      .map(
        (sec) => `
          <div class="space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 border-b border-plum-100 pb-2">
              <h3 class="font-serif text-lg font-bold text-plum-950">${escapeHtml(sec.title)}</h3>
              <span class="rounded-full bg-plum-100 text-plum-900 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">
                ${escapeHtml(sec.badge)}
              </span>
            </div>

            <div class="relative pl-6 space-y-3 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-[2px] before:bg-plum-100">
              ${sec.items
                .map((item) => {
                  const st = renderDotAndClass(item.state);
                  return `
                    <div class="relative">
                      <span class="absolute -left-6 top-3 h-4 w-4 rounded-full ${st.dot}"></span>
                      <div class="rounded-2xl border ${st.card} p-3.5 space-y-1">
                        <div class="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p class="text-[11px] font-mono text-gray-500">${escapeHtml(item.time)}</p>
                            <p class="text-sm ${st.title}">${escapeHtml(item.title)}</p>
                          </div>
                          <span class="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold shrink-0 ${st.badge}">
                            ${escapeHtml(st.badgeText)}
                          </span>
                        </div>
                        <p class="text-[11px] font-bold text-plum-800">PIC: ${escapeHtml(item.actor)}</p>
                        <p class="text-xs text-gray-600 leading-relaxed">${escapeHtml(item.desc)}</p>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        `
      )
      .join("");

    container.innerHTML = `
      <!-- CARD 1: SUMMARY -->
      <section class="rounded-3xl bg-gradient-to-br from-plum-950 via-plum-900 to-plum-800 text-white p-5 sm:p-6 shadow-plum space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p class="text-[11px] font-extrabold uppercase tracking-widest text-gold">Summary Riwayat</p>
            <h2 class="font-serif text-xl sm:text-2xl font-bold mt-0.5">${escapeHtml(data.summaryStatus)}</h2>
          </div>
          ${tokenStatusHtml}
        </div>

        <p class="text-xs sm:text-sm text-plum-100/95 leading-relaxed">
          Kegiatan terakhir: <strong class="text-white">${escapeHtml(data.summaryActivity)}</strong>
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <div class="rounded-2xl bg-white/10 border border-white/15 p-3">
            <p class="text-[10px] uppercase tracking-wider text-gold/90 font-bold">Tanggal Mulai</p>
            <p class="font-bold text-white mt-0.5">${escapeHtml(formatDateOnly(data.createdAt))}</p>
          </div>
          <div class="rounded-2xl bg-white/10 border border-white/15 p-3">
            <p class="text-[10px] uppercase tracking-wider text-gold/90 font-bold">Tanggal Selesai</p>
            <p class="font-bold text-white mt-0.5">${data.completedAt ? escapeHtml(formatDateOnly(data.completedAt)) : "Belum Selesai"}</p>
          </div>
          <div class="rounded-2xl bg-white/10 border border-white/15 p-3">
            <p class="text-[10px] uppercase tracking-wider text-gold/90 font-bold">Masa Berlaku Token</p>
            <p class="font-bold text-white mt-0.5">${data.expiresAt ? escapeHtml(formatDateOnly(data.expiresAt)) : "Aktif"}</p>
          </div>
        </div>

        <!-- Simulasi / Aksi Admin MANJAH untuk Deal Proses (Token 1 Tahun) -->
        <div class="pt-2 border-t border-white/15 flex flex-wrap items-center justify-between gap-2">
          <span class="text-[11px] text-plum-100/80">
            Service: <strong class="text-gold">${escapeHtml(data.serviceName)}</strong>
          </span>
          <div class="flex flex-wrap gap-2">
            ${
              !data.dealProses
                ? `<button type="button" data-riwayat-deal-btn class="rounded-xl bg-gold hover:bg-gold-light text-plum-950 font-extrabold text-[11px] px-3.5 py-2 transition-colors">
                    ✓ Admin: Tandai "Deal Proses" (Token 1 Tahun)
                  </button>`
                : `<button type="button" data-riwayat-next-step class="rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-[11px] px-3.5 py-2 transition-colors">
                    Lanjut Step SOP Berikutnya →
                  </button>`
            }
          </div>
        </div>
      </section>

      <!-- CARD 2: TIMELINE STEP (TERBARU DI ATAS) -->
      <section class="rounded-3xl bg-white border border-plum-100 shadow-card p-5 sm:p-6 space-y-6">
        ${sectionsHtml}
      </section>
    `;

    // Handler Deal Proses -> Token berlaku 1 tahun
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

    // Handler Lanjut Step SOP berikutnya
    container.querySelector("[data-riwayat-next-step]")?.addEventListener("click", () => {
      const currentDb = readBookingsDb();
      const rec = currentDb[code];
      if (!rec) return;

      const sopList = SOP_STEPS_BY_SERVICE[getServiceName(rec)] || SOP_STEPS_BY_SERVICE["Wedding Planner"];
      const prevIdx = Number.isInteger(rec.history?.sopStepIndex) ? rec.history.sopStepIndex : 0;
      const nextIdx = prevIdx + 1;

      rec.history = {
        ...(rec.history || {}),
        sopStepIndex: Math.min(nextIdx, sopList.length - 1),
      };
      if (nextIdx >= sopList.length) {
        rec.history.completedAt = new Date().toISOString();
      }
      currentDb[code] = rec;
      writeBookingsDb(currentDb);

      window.renderManjahRiwayatTab(opts);
    });
  };
})();