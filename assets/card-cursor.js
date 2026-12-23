(function initCardCursorTilt() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Fallback penanda class jika HTML belum sempat diedit manual
  document.querySelectorAll("#portofolio .grid, #portofolio [class*='grid']").forEach((el) => {
    if (el.children.length >= 3) el.classList.add("testi-stack-row");
    Array.from(el.children).forEach((card) => card.classList.add("manjah-interactive-card"));
  });

  document.querySelectorAll("#paket .grid, #paket [class*='grid']").forEach((el) => {
    el.classList.add("pkg-card-grid");
    Array.from(el.children).forEach((card) => card.classList.add("manjah-interactive-card"));
  });

  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".manjah-interactive-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.setProperty("--tilt-y", `${(nx * 6).toFixed(2)}deg`);
    card.style.setProperty("--tilt-x", `${(-ny * 5).toFixed(2)}deg`);
  });

  document.addEventListener("pointerout", (e) => {
    const card = e.target.closest(".manjah-interactive-card");
    if (!card) return;
    if (e.relatedTarget && card.contains(e.relatedTarget)) return;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  });
})();