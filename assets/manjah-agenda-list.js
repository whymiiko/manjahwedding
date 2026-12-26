(function initManjahAgendaList() {
  const STORE_USER_APPTS_KEY = "manjah_user_appointments_v1";

  function escapeHtml(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function readAllAppointments() {
    try {
      const list = JSON.parse(localStorage.getItem(STORE_USER_APPTS_KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }

  function writeAllAppointments(list) {
    try {
      localStorage.setItem(STORE_USER_APPTS_KEY, JSON.stringify(list));
    } catch (_) {}
  }

  function getAppointments(filterCode = "") {
    const list = readAllAppointments();
    const clean = String(filterCode || "").trim().toUpperCase();
    if (!clean) return list;
    return list.filter((item) => String(item.bookingCode || "").toUpperCase() === clean);
  }

  function normalizeStatus(item, mode = "client") {
    const s = String(item?.status || "").toLowerCase();
    const isRejectedOrCancelled =
      s === "rejected" || s === "cancelled" || s === "canceled" || s === "batal" || s === "ditolak";

    if (isRejectedOrCancelled) {
      return mode === "admin" ? "rejected" : "cancelled";
    }
    if (s === "approved" || s === "disetujui") return "approved";
    if (s === "reschedule" || s === "rescheduled" || (mode === "client" && item?.rescheduledAt)) {
      return "reschedule";
    }
    return "pending";
  }

  function getBadgeMeta(st, mode = "client") {
    if (st === "cancelled") {
      return {
        label: "Batal",
        cls: "bg-rose-600 text-white",
        rowCls: "border-rose-300 bg-rose-50/70",
      };
    }
    if (st === "rejected") {
      return {
        label: "Ditolak",
        cls: "bg-rose-600 text-white",
        rowCls: "border-plum-100 bg-white hover:border-plum-800 hover:bg-plum-50/40",
      };
    }
    if (st === "reschedule") {
      return {
        label: "Reschedule",
        cls: "bg-amber-100 text-amber-800",
        rowCls: "border-plum-100 bg-white hover:border-plum-800 hover:bg-plum-50/40",
      };
    }
    if (st === "approved") {
      return {
        label: "Disetujui",
        cls: "bg-emerald-100 text-emerald-800",
        rowCls: "border-plum-100 bg-white hover:border-plum-800 hover:bg-plum-50/40",
      };
    }
    return {
      label: "Menunggu",
      cls:
        mode === "admin"
          ? "bg-plum-950 text-gold border border-gold/50"
          : "bg-[#2D051F] text-[#D4AF37] border border-[#D4AF37]/60",
      rowCls: "border-plum-100 bg-white hover:border-plum-800 hover:bg-plum-50/40",
    };
  }

  function extractMeetingInfo(text = "") {
    const raw = String(text || "");
    const meetMatch = raw.match(/https?:\/\/meet\.google\.com\/[a-z0-9-]+/i);
    const anyUrlMatch = raw.match(/https?:\/\/[^\s)]+/i);
    const url = meetMatch ? meetMatch[0] : anyUrlMatch ? anyUrlMatch[0] : "";
    const pinMatch = raw.match(/PIN:\s*([0-9\s#]+)/i);
    const pin = pinMatch ? pinMatch[1].trim() : "";
    const cleanPlace = raw
      .replace(/Google Meet joining info[\s\S]*$/i, "")
      .replace(/Video call link:[\s\S]*$/i, "")
      .replace(/Or dial:[\s\S]*$/i, "")
      .trim();
    return { url, pin, cleanPlace: cleanPlace || raw.trim() };
  }

  /**
   * Render list agenda ke container target (sesuai cek-kode & appointment).
   * @param {Object} opts
   * @param {string|HTMLElement} opts.container - selector atau elemen DOM list
   * @param {string} [opts.bookingCode=""] - filter kode booking
   * @param {"client"|"admin"} [opts.mode="client"] - "client" (cek-kode) atau "admin" (appointment)
   * @param {boolean} [opts.showStats=false] - update/tampilkan ringkasan Disetujui / Reschedule / Batal
   * @param {Function} [opts.onView] - callback saat baris / ikon mata diklik: (item, status) => {}
   */
  window.renderManjahAgendaList = function renderManjahAgendaList(opts = {}) {
    const el =
      typeof opts.container === "string"
        ? document.querySelector(opts.container)
        : opts.container;
    if (!el) return;

    const mode = opts.mode === "admin" ? "admin" : "client";
    const list = getAppointments(opts.bookingCode || "");

    if (opts.showStats) {
      let approvedCount = 0;
      let rescheduleCount = 0;
      let cancelledCount = 0;

      list.forEach((a) => {
        const st = normalizeStatus(a, "client");
        if (st === "cancelled") cancelledCount += 1;
        else if (st === "reschedule") rescheduleCount += 1;
        else if (st === "approved") approvedCount += 1;
      });

      const badgeCount = document.getElementById("agenda-count-badge");
      if (badgeCount) badgeCount.textContent = String(list.length);
      const cApp = document.getElementById("count-approved");
      if (cApp) cApp.textContent = String(approvedCount);
      const cRes = document.getElementById("count-reschedule");
      if (cRes) cRes.textContent = String(rescheduleCount);
      const cCan = document.getElementById("count-cancelled");
      if (cCan) cCan.textContent = String(cancelledCount);
    }

    if (!list.length) {
      el.innerHTML =
        mode === "admin"
          ? `<p class="text-xs text-gray-500">Belum ada pengajuan janji temu untuk kode ini.</p>`
          : `
            <div class="rounded-2xl border border-dashed border-plum-200 bg-plum-50/40 p-5 text-center space-y-1.5">
              <p class="font-bold text-plum-950">Belum ada agenda janji temu untuk kode ini.</p>
              <p class="text-xs text-gray-600">Klik <strong>Ajukan Janji Temu</strong> untuk memilih tanggal dan slot jam.</p>
            </div>
          `;
      return;
    }

    const ordered = list.slice().reverse();
    el.innerHTML = ordered
      .map((item) => {
        const st = normalizeStatus(item, mode);
        const meta = getBadgeMeta(st, mode);
        const isCancelled = st === "cancelled";

        return `
          <div
            role="button"
            tabindex="0"
            data-manjah-view-agenda="${escapeHtml(item.id)}"
            class="rounded-2xl border ${meta.rowCls} px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs cursor-pointer transition-colors"
          >
            <div class="min-w-0 flex-1 grid grid-cols-2 sm:grid-cols-4 items-center gap-x-2 gap-y-1">
              <span class="font-mono font-extrabold text-plum-950 truncate ${isCancelled ? "line-through text-rose-900" : ""}">
                ${escapeHtml(item.id || "-")}
              </span>
              <span class="text-gray-700 font-mono text-[11px]">${escapeHtml(item.date || "-")}</span>
              <span class="text-gray-600 text-[11px]">${escapeHtml(item.mode || "-")}</span>
              <span class="justify-self-start sm:justify-self-end rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${meta.cls}">
                ${escapeHtml(meta.label)}
              </span>
            </div>

            <button
              type="button"
              data-manjah-view-agenda="${escapeHtml(item.id)}"
              title="Lihat Detail"
              aria-label="Lihat Detail ${escapeHtml(item.id)}"
              class="h-9 w-9 rounded-xl border border-plum-200 bg-plum-50/70 hover:bg-plum-950 hover:text-gold text-plum-950 flex items-center justify-center shrink-0 transition-colors"
            >
              <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </button>
          </div>
        `;
      })
      .join("");

    const handleTrigger = (id) => {
      const found = ordered.find((x) => String(x.id) === String(id));
      if (!found) return;
      if (typeof opts.onView === "function") {
        opts.onView(found, normalizeStatus(found, mode));
      }
    };

    el.querySelectorAll("[data-manjah-view-agenda]").forEach((node) => {
      node.addEventListener("click", (e) => {
        e.stopPropagation();
        handleTrigger(node.dataset.manjahViewAgenda);
      });
      if (node.getAttribute("role") === "button") {
        node.addEventListener("keydown", (e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          handleTrigger(node.dataset.manjahViewAgenda);
        });
      }
    });

    window.manjahMotionRefresh?.();
  };

  /**
   * Isi modal detail agenda (dipakai oleh #agenda-detail-modal di cek-kode & #admin-appt-modal di appointment).
   */
  window.fillManjahAgendaModal = function fillManjahAgendaModal(opts = {}) {
    const item = opts.item;
    if (!item) return;

    const mode = opts.mode === "admin" ? "admin" : "client";
    const st = normalizeStatus(item, mode);
    const meta = getBadgeMeta(st, mode);
    const isRejectedOrCancelled = st === "cancelled" || st === "rejected";
    const isApproved = st === "approved";

    const badgeEl = document.querySelector(opts.statusSelector);
    const titleEl = document.querySelector(opts.titleSelector);
    const idEl = document.querySelector(opts.idSelector);
    const bodyEl = document.querySelector(opts.bodySelector);
    const actionsEl = document.querySelector(opts.actionsSelector);

    if (badgeEl) {
      badgeEl.textContent = meta.label;
      badgeEl.className = `inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${meta.cls}`;
    }

    const titleLabel = item.customActivity ? `${item.category}: ${item.customActivity}` : item.category;
    if (titleEl) titleEl.textContent = titleLabel || "Janji Temu";
    if (idEl) idEl.textContent = `ID: ${item.id}`;

    const locRaw = item.locationSummary || item.location || "-";
    const info = extractMeetingInfo(locRaw);
    const meetUrl = item.meetLink || item.meetingUrl || info.url;

    const linkRowHtml = meetUrl
      ? `
        <dt class="col-span-4 font-bold text-[#2D051F]">Link</dt>
        <dd class="col-span-8">
          ${
            isRejectedOrCancelled
              ? `<span class="text-gray-400 cursor-not-allowed select-none break-all" aria-disabled="true">${escapeHtml(meetUrl)}</span>`
              : `<a href="${escapeHtml(meetUrl)}" target="_blank" rel="noopener noreferrer" class="font-bold text-[#540D3A] underline hover:text-[#2D051F] break-all">Buka Meeting ↗</a>`
          }
          ${info.pin ? `<span class="text-gray-500 ml-1.5">(PIN: ${escapeHtml(info.pin)})</span>` : ""}
        </dd>
      `
      : "";

    if (bodyEl) {
      bodyEl.innerHTML = `
        <dt class="col-span-4 font-bold text-[#2D051F]">Klien</dt>
        <dd class="col-span-8">${escapeHtml(item.clientName || "-")}</dd>
        <dt class="col-span-4 font-bold text-[#2D051F]">Tanggal</dt>
        <dd class="col-span-8 font-mono">${escapeHtml(item.date || "-")}</dd>
        <dt class="col-span-4 font-bold text-[#2D051F]">Jam</dt>
        <dd class="col-span-8 font-mono tabular-nums">${escapeHtml(item.timeSlot || "-")}</dd>
        <dt class="col-span-4 font-bold text-[#2D051F]">Mode</dt>
        <dd class="col-span-8">${escapeHtml(item.mode || "-")}</dd>
        <dt class="col-span-4 font-bold text-[#2D051F]">Lokasi</dt>
        <dd class="col-span-8 break-words">${escapeHtml(info.cleanPlace)}</dd>
        ${linkRowHtml}
        <dt class="col-span-4 font-bold text-[#2D051F]">Kontak</dt>
        <dd class="col-span-8">${escapeHtml(item.phone || "-")}</dd>
        <dt class="col-span-4 font-bold text-[#2D051F]">Email</dt>
        <dd class="col-span-8 break-all">${escapeHtml(item.email || "-")}</dd>
        <dt class="col-span-4 font-bold text-[#2D051F]">Catatan</dt>
        <dd class="col-span-8 break-words">${escapeHtml(item.notes || "")}</dd>
        ${
          mode === "client" && isRejectedOrCancelled && item.cancelReason
            ? `<dt class="col-span-4 font-bold text-rose-800">Alasan Batal</dt><dd class="col-span-8 text-rose-700">${escapeHtml(item.cancelReason)}</dd>`
            : ""
        }
      `;
    }

    if (actionsEl) {
      const bookingCode = String(opts.bookingCode || item.bookingCode || "").toUpperCase();
      if (mode === "admin") {
        if (isRejectedOrCancelled) {
          actionsEl.innerHTML = `<span class="rounded-xl border border-rose-300 bg-rose-100 text-rose-800 font-extrabold px-3.5 py-2 text-xs cursor-not-allowed select-none" aria-disabled="true">Ditolak (View Only)</span>`;
        } else {
          actionsEl.innerHTML = `
            <button type="button" data-approve-appt="${escapeHtml(item.id)}" ${isApproved ? "disabled" : ""} class="rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white font-bold px-4 py-2 text-xs">Disetujui</button>
            <a href="index.html?reschedule=${encodeURIComponent(item.id)}#kode=${encodeURIComponent(bookingCode)}" class="rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold px-4 py-2 text-xs">Reschedule</a>
            <button type="button" data-reject-appt="${escapeHtml(item.id)}" class="rounded-xl border border-rose-300 bg-white hover:bg-rose-50 text-rose-700 font-bold px-4 py-2 text-xs">Tolak</button>
          `;
        }
      } else {
        if (isRejectedOrCancelled) {
          actionsEl.innerHTML = `<span class="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-extrabold text-rose-700 cursor-not-allowed select-none" aria-disabled="true">Batal (View Only)</span>`;
        } else {
          actionsEl.innerHTML = `
            <a
              href="../appointment/index.html?reschedule=${encodeURIComponent(item.id)}#kode=${encodeURIComponent(bookingCode)}"
              class="rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold px-4 py-2 transition-colors"
            >
              Reschedule
            </a>
            <button
              type="button"
              data-cancel-appt-id="${escapeHtml(item.id)}"
              class="rounded-xl border border-rose-200 bg-white hover:bg-rose-50 text-rose-700 text-xs font-bold px-4 py-2 transition-colors"
            >
              Batal
            </button>
          `;
        }
      }
    }
  };

  window.manjahAgendaStore = {
    readAll: readAllAppointments,
    writeAll: writeAllAppointments,
    getByCode: getAppointments,
    normalizeStatus,
    extractMeetingInfo,
  };
})();