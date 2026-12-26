(function initManjahAgendaList() {
  const STORE_USER_APPTS_KEY = "manjah_user_appointments_v1";
  const stateMap = new WeakMap();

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

  function ensureStatusConfirmModal() {
    let modal = document.getElementById("manjah-status-confirm-modal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "manjah-status-confirm-modal";
    modal.className =
      "fixed inset-0 z-[130] hidden bg-plum-950/75 backdrop-blur-sm p-4 flex items-center justify-center";
    modal.innerHTML = `
      <div class="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl space-y-4">
        <div class="flex items-start justify-between gap-3">
          <div>
            <p id="manjah-confirm-kicker" class="text-[11px] font-extrabold uppercase tracking-widest text-rose-700">
              Konfirmasi
            </p>
            <h3 id="manjah-confirm-title" class="font-serif text-xl font-bold text-plum-950">
              Konfirmasi Status?
            </h3>
            <p id="manjah-confirm-id" class="font-mono text-xs text-gray-500 mt-0.5">-</p>
          </div>
          <button
            type="button"
            data-confirm-close
            aria-label="Tutup modal"
            class="h-8 w-8 rounded-full bg-plum-50 hover:bg-plum-100 text-plum-950 font-bold"
          >
            ✕
          </button>
        </div>

        <p id="manjah-confirm-desc" class="text-xs text-gray-600 leading-relaxed"></p>

        <div>
          <label for="manjah-confirm-reason" id="manjah-confirm-label" class="block text-xs font-bold text-plum-950 mb-1">
            Alasan (Opsional)
          </label>
          <input
            id="manjah-confirm-reason"
            type="text"
            placeholder="Contoh: Penyesuaian jadwal keluarga / pindah tanggal"
            class="w-full rounded-xl border border-plum-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-plum-800"
          />
        </div>

        <div class="flex items-center justify-end gap-2 pt-1">
          <button
            type="button"
            data-confirm-close
            class="min-h-[42px] rounded-xl border border-plum-200 px-4 py-2 text-xs font-bold text-plum-950 hover:bg-plum-50"
          >
            Kembali
          </button>
          <button
            type="button"
            id="manjah-confirm-submit"
            class="min-h-[42px] rounded-xl bg-rose-700 hover:bg-rose-800 px-4 py-2 text-xs font-extrabold text-white"
          >
            Konfirmasi
          </button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-confirm-close]")) {
        modal.classList.add("hidden");
      }
    });
    return modal;
  }

  window.openManjahStatusConfirmModal = function openManjahStatusConfirmModal({
    action = "reject",
    apptId,
    onConfirm,
  }) {
    if (!apptId) return;
    const modal = ensureStatusConfirmModal();
    const isCancel = action === "cancel";

    modal.querySelector("#manjah-confirm-kicker").textContent = isCancel
      ? "Konfirmasi Pembatalan"
      : "Konfirmasi Penolakan";
    modal.querySelector("#manjah-confirm-title").textContent = isCancel
      ? "Batalkan Janji Temu?"
      : "Tolak Janji Temu?";
    modal.querySelector("#manjah-confirm-id").textContent = `Kode Agenda: ${apptId}`;
    modal.querySelector("#manjah-confirm-desc").innerHTML = isCancel
      ? 'Agenda akan ditandai <strong>Batal</strong> dan alasan akan tersimpan sebagai riwayat.'
      : 'Pengajuan akan ditandai <strong>Ditolak</strong> dan alasan akan tersimpan sebagai riwayat.';
    modal.querySelector("#manjah-confirm-label").textContent = isCancel
      ? "Alasan Pembatalan (Opsional)"
      : "Alasan Penolakan (Opsional)";

    const input = modal.querySelector("#manjah-confirm-reason");
    input.value = "";

    const submitBtn = modal.querySelector("#manjah-confirm-submit");
    submitBtn.textContent = isCancel ? "Ya, Batalkan Agenda" : "Ya, Tolak Agenda";

    const freshSubmit = submitBtn.cloneNode(true);
    submitBtn.replaceWith(freshSubmit);

    freshSubmit.addEventListener("click", () => {
      const reason = input.value.trim();
      const nextStatus = isCancel ? "cancelled" : "rejected";
      const stampKey = isCancel ? "cancelledAt" : "rejectedAt";
      const reasonKey = isCancel ? "cancelReason" : "rejectReason";
      const nowIso = new Date().toISOString();

      const updated = readAllAppointments().map((item) =>
        String(item.id) === String(apptId)
          ? { ...item, status: nextStatus, [reasonKey]: reason, [stampKey]: nowIso }
          : item
      );
      writeAllAppointments(updated);

      modal.classList.add("hidden");
      if (typeof onConfirm === "function") {
        onConfirm({ id: apptId, status: nextStatus, reason });
      }
      document.dispatchEvent(
        new CustomEvent("manjah:agenda-status-changed", {
          detail: { id: apptId, status: nextStatus, reason },
        })
      );
    });

    modal.classList.remove("hidden");
    input.focus();
  };

  // Delegasi global untuk tombol Batal (client) & Tolak (admin)
  if (!window.__manjahStatusDelegationBound) {
    window.__manjahStatusDelegationBound = true;
    document.addEventListener("click", (e) => {
      const cancelBtn = e.target.closest("[data-cancel-appt-id]");
      if (cancelBtn) {
        e.preventDefault();
        e.stopPropagation();
        window.openManjahStatusConfirmModal({
          action: "cancel",
          apptId: cancelBtn.dataset.cancelApptId,
        });
        return;
      }

      const rejectBtn = e.target.closest("[data-reject-appt]");
      if (rejectBtn) {
        e.preventDefault();
        e.stopPropagation();
        window.openManjahStatusConfirmModal({
          action: "reject",
          apptId: rejectBtn.dataset.rejectAppt,
        });
      }
    });
  }

  function getOrCreateState(el) {
    if (!stateMap.has(el)) {
      stateMap.set(el, {
        search: "",
        startDate: "",
        endDate: "",
        modeFilter: "all",
        statusFilter: "all",
        pageSize: 5,
        currentPage: 1,
      });
    }
    return stateMap.get(el);
  }

  function getPageNumbers(current, total) {
    if (total <= 5) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }
    const pages = [1];
    if (current > 3) pages.push("...");
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (current < total - 2) pages.push("...");
    pages.push(total);
    return pages;
  }

  function buildControlsHtml(state, mode, totalAll, totalFiltered) {
    const statusOptions =
      mode === "admin"
        ? [
            { value: "all", label: "Semua Status" },
            { value: "pending", label: "Menunggu" },
            { value: "approved", label: "Disetujui" },
            { value: "reschedule", label: "Reschedule" },
            { value: "rejected", label: "Ditolak" },
          ]
        : [
            { value: "all", label: "Semua Status" },
            { value: "pending", label: "Menunggu" },
            { value: "approved", label: "Disetujui" },
            { value: "reschedule", label: "Reschedule" },
            { value: "cancelled", label: "Batal" },
          ];

    const hasActiveFilter =
      state.search !== "" ||
      state.startDate !== "" ||
      state.endDate !== "" ||
      state.modeFilter !== "all" ||
      state.statusFilter !== "all";

    return `
      <div class="rounded-2xl border border-gold/40 bg-plum-950 text-gold p-3.5 space-y-2.5 text-xs shadow-card">
        <div class="flex flex-col sm:flex-row gap-2">
          <div class="relative flex-1">
            <input
              type="search"
              data-manjah-filter="search"
              value="${escapeHtml(state.search)}"
              placeholder="Cari ID Janji Temu / Kode Booking..."
              class="w-full rounded-xl border border-gold/40 bg-white px-3 py-2 text-xs font-medium text-plum-950 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <label class="flex items-center gap-1.5 text-[11px] font-bold text-gold">
              <span>Tampil:</span>
              <select
                data-manjah-filter="pageSize"
                class="rounded-xl border border-gold/40 bg-white px-2.5 py-2 text-xs font-bold text-plum-950 focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <option value="5" ${state.pageSize === 5 ? "selected" : ""}>5</option>
                <option value="10" ${state.pageSize === 10 ? "selected" : ""}>10</option>
                <option value="15" ${state.pageSize === 15 ? "selected" : ""}>15</option>
                <option value="20" ${state.pageSize === 20 ? "selected" : ""}>20</option>
                <option value="25" ${state.pageSize === 25 ? "selected" : ""}>25</option>
                <option value="all" ${state.pageSize === "all" ? "selected" : ""}>Semua</option>
              </select>
            </label>
            ${
              hasActiveFilter
                ? `<button
                    type="button"
                    data-manjah-reset-filter
                    class="rounded-xl border border-gold bg-gold hover:bg-gold-light text-plum-950 font-extrabold px-3 py-2 text-[11px] transition-colors"
                  >
                    Reset
                  </button>`
                : ""
            }
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          <div>
            <label class="block text-[10px] font-bold text-gold/90 mb-0.5">Dari Tanggal</label>
            <input
              type="date"
              data-manjah-filter="startDate"
              value="${escapeHtml(state.startDate)}"
              class="w-full rounded-xl border border-gold/40 bg-white px-2.5 py-1.5 text-[11px] text-plum-950 focus:outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div>
            <label class="block text-[10px] font-bold text-gold/90 mb-0.5">Sampai Tanggal</label>
            <input
              type="date"
              data-manjah-filter="endDate"
              value="${escapeHtml(state.endDate)}"
              class="w-full rounded-xl border border-gold/40 bg-white px-2.5 py-1.5 text-[11px] text-plum-950 focus:outline-none focus:ring-2 focus:ring-gold"
            />
          </div>
          <div>
            <label class="block text-[10px] font-bold text-gold/90 mb-0.5">Mode</label>
            <select
              data-manjah-filter="modeFilter"
              class="w-full rounded-xl border border-gold/40 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-plum-950 focus:outline-none focus:ring-2 focus:ring-gold"
            >
              <option value="all" ${state.modeFilter === "all" ? "selected" : ""}>Semua Mode</option>
              <option value="Online" ${state.modeFilter === "Online" ? "selected" : ""}>Online</option>
              <option value="Offline" ${state.modeFilter === "Offline" ? "selected" : ""}>Offline</option>
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-bold text-gold/90 mb-0.5">Status</label>
            <select
              data-manjah-filter="statusFilter"
              class="w-full rounded-xl border border-gold/40 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-plum-950 focus:outline-none focus:ring-2 focus:ring-gold"
            >
              ${statusOptions
                .map(
                  (opt) =>
                    `<option value="${opt.value}" ${state.statusFilter === opt.value ? "selected" : ""}>${opt.label}</option>`
                )
                .join("")}
            </select>
          </div>
        </div>

        <div class="text-[11px] text-gold/85 flex items-center justify-between pt-0.5">
          <span>Hasil: <strong class="text-white">${totalFiltered}</strong> dari ${totalAll} data</span>
        </div>
      </div>
    `;
  }

  function buildPaginationHtml(currentPage, totalPages, startIdx, endIdx, totalFiltered) {
    if (totalFiltered === 0) return "";
    const pages = getPageNumbers(currentPage, totalPages);

    return `
      <div class="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <p class="text-[11px] text-gray-600">
          Menampilkan <strong class="text-plum-950">${startIdx + 1}–${endIdx}</strong> dari <strong class="text-plum-950">${totalFiltered}</strong> agenda
        </p>

        ${
          totalPages > 1
            ? `
              <div class="flex flex-wrap items-center gap-1">
                <button
                  type="button"
                  data-manjah-page="${currentPage - 1}"
                  ${currentPage <= 1 ? "disabled" : ""}
                  class="rounded-xl border border-plum-200 bg-white hover:bg-plum-50 disabled:opacity-40 disabled:cursor-not-allowed px-2.5 py-1.5 text-[11px] font-bold text-plum-950 transition-colors"
                >
                  ‹ Prev
                </button>
                ${pages
                  .map((p) => {
                    if (p === "...") {
                      return `<span class="px-1.5 text-gray-400">...</span>`;
                    }
                    const isActive = p === currentPage;
                    return `
                      <button
                        type="button"
                        data-manjah-page="${p}"
                        class="min-w-[30px] rounded-xl border px-2 py-1.5 text-[11px] font-extrabold transition-colors ${
                          isActive
                            ? "border-plum-950 bg-plum-950 text-gold"
                            : "border-plum-200 bg-white hover:bg-plum-50 text-plum-950"
                        }"
                      >
                        ${p}
                      </button>
                    `;
                  })
                  .join("")}
                <button
                  type="button"
                  data-manjah-page="${currentPage + 1}"
                  ${currentPage >= totalPages ? "disabled" : ""}
                  class="rounded-xl border border-plum-200 bg-white hover:bg-plum-50 disabled:opacity-40 disabled:cursor-not-allowed px-2.5 py-1.5 text-[11px] font-bold text-plum-950 transition-colors"
                >
                  Next ›
                </button>
              </div>
            `
            : ""
        }
      </div>
    `;
  }

  window.renderManjahAgendaList = function renderManjahAgendaList(opts = {}) {
    const el =
      typeof opts.container === "string"
        ? document.querySelector(opts.container)
        : opts.container;
    if (!el) return;

    const mode = opts.mode === "admin" ? "admin" : "client";
    const list = getAppointments(opts.bookingCode || "");
    const state = getOrCreateState(el);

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
    const query = state.search.trim().toLowerCase();

    const filtered = ordered.filter((item) => {
      if (query) {
        const idMatch = String(item.id || "").toLowerCase().includes(query);
        const codeMatch = String(item.bookingCode || "").toLowerCase().includes(query);
        if (!idMatch && !codeMatch) return false;
      }

      if (state.startDate && String(item.date || "") < state.startDate) return false;
      if (state.endDate && String(item.date || "") > state.endDate) return false;

      if (state.modeFilter !== "all") {
        if (String(item.mode || "").toLowerCase() !== state.modeFilter.toLowerCase()) return false;
      }

      if (state.statusFilter !== "all") {
        if (normalizeStatus(item, mode) !== state.statusFilter) return false;
      }

      return true;
    });

    const totalFiltered = filtered.length;
    const isShowAll = state.pageSize === "all";
    const pageSizeNum = isShowAll ? Math.max(1, totalFiltered) : Number(state.pageSize) || 5;
    const totalPages = Math.max(1, Math.ceil(totalFiltered / pageSizeNum));
    if (state.currentPage > totalPages) state.currentPage = totalPages;
    if (state.currentPage < 1) state.currentPage = 1;

    const startIdx = isShowAll ? 0 : (state.currentPage - 1) * pageSizeNum;
    const endIdx = Math.min(startIdx + pageSizeNum, totalFiltered);
    const pagedItems = filtered.slice(startIdx, endIdx);

    const rowsHtml = pagedItems.length
      ? pagedItems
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
          .join("")
      : `
        <div class="rounded-2xl border border-dashed border-plum-200 bg-white p-5 text-center space-y-1">
          <p class="font-bold text-plum-950 text-xs">Tidak ada agenda yang cocok dengan filter.</p>
          <p class="text-[11px] text-gray-500">Coba ubah kata kunci pencarian atau klik <strong>Reset</strong>.</p>
        </div>
      `;

    el.innerHTML = `
      ${buildControlsHtml(state, mode, ordered.length, totalFiltered)}
      <div class="space-y-2.5">${rowsHtml}</div>
      ${buildPaginationHtml(state.currentPage, totalPages, startIdx, endIdx, totalFiltered)}
    `;

    const searchInput = el.querySelector('[data-manjah-filter="search"]');
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const val = e.target.value;
        const pos = e.target.selectionStart;
        state.search = val;
        state.currentPage = 1;
        renderManjahAgendaList(opts);
        const refreshed = el.querySelector('[data-manjah-filter="search"]');
        if (refreshed) {
          refreshed.focus();
          try { refreshed.setSelectionRange(pos, pos); } catch (_) {}
        }
      });
    }

    el.querySelectorAll("[data-manjah-filter]").forEach((node) => {
      const key = node.dataset.manjahFilter;
      if (key === "search") return;
      node.addEventListener("change", (e) => {
        const val = e.target.value;
        if (key === "pageSize") state.pageSize = val === "all" ? "all" : Number(val) || 5;
        else state[key] = val;
        state.currentPage = 1;
        renderManjahAgendaList(opts);
      });
    });

    const resetBtn = el.querySelector("[data-manjah-reset-filter]");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.search = "";
        state.startDate = "";
        state.endDate = "";
        state.modeFilter = "all";
        state.statusFilter = "all";
        state.currentPage = 1;
        renderManjahAgendaList(opts);
      });
    }

    el.querySelectorAll("[data-manjah-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetPage = Number(btn.dataset.manjahPage);
        if (!Number.isFinite(targetPage) || targetPage < 1 || targetPage > totalPages) return;
        state.currentPage = targetPage;
        renderManjahAgendaList(opts);
      });
    });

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

    const reasonText = item.rejectReason || item.cancelReason || "";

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
          isRejectedOrCancelled && reasonText
            ? `<dt class="col-span-4 font-bold text-rose-800">${st === "rejected" ? "Alasan Tolak" : "Alasan Batal"}</dt>
               <dd class="col-span-8 text-rose-700">${escapeHtml(reasonText)}</dd>`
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
    openConfirmModal: window.openManjahStatusConfirmModal,
  };
})();