(function () {
  const RA_INFO = {
    RA1: { titulo: "Desarrolla videojuegos multijugador identificando y relacionando los fundamentos de programación en red cliente-servidor.", unidad: "UD1 · Arquitectura cliente-servidor y fundamentos de programación en red", peso: "20 %", href: "resultados-aprendizaje/ra1/" },
    RA2: { titulo: "Verifica la ejecución de motores de videojuegos comprobando los parámetros de configuración de la programación en red.", unidad: "UD2 · Sincronización de escenas, objetos y scripts en motores de videojuegos", peso: "20 %", href: "resultados-aprendizaje/ra2/" },
    RA3: { titulo: "Diseña y desarrolla partidas utilizando procedimientos de servicios de internet para videojuegos en línea.", unidad: "UD3 · Servicios en línea: matchmaking, salas (lobbies) y servidores Relay", peso: "20 %", href: "resultados-aprendizaje/ra3/" },
    RA4: { titulo: "Aplica conceptos básicos de inteligencia artificial en el diseño de videojuegos.", unidad: "UD4 · Fundamentos de Inteligencia Artificial y aprendizaje por refuerzo en videojuegos", peso: "20 %", href: "resultados-aprendizaje/ra4/" },
    RA5: { titulo: "Identifica y relaciona elementos propios de la inteligencia artificial y el aprendizaje automático en el desarrollo de videojuegos.", unidad: "UD5 · Navegación autónoma (NavMesh), comportamientos complejos y ajuste dinámico de dificultad", peso: "20 %", href: "resultados-aprendizaje/ra5/" },
  };
  function formatPct(value) { return value.toFixed(2).replace(".", ",") + " %"; }
  function initWidget(widget) {
    if (widget.dataset.ceBound === "1") return;
    widget.dataset.ceBound = "1";
    const pills = Array.from(widget.querySelectorAll(".ce-pill"));
    const searchInput = widget.querySelector(".ce-search-input");
    const rows = Array.from(widget.querySelectorAll("tbody tr[data-ra]"));
    const emptyRow = widget.querySelector(".ce-empty-row");
    const banner = widget.querySelector(".ce-ra-banner");
    const countEl = widget.querySelector("[data-ce-count]");
    const raSumEl = widget.querySelector("[data-ce-ra-sum]");
    const globalSumEl = widget.querySelector("[data-ce-global-sum]");
    const footRaEl = widget.querySelector("[data-ce-foot-ra]");
    const footGlobalEl = widget.querySelector("[data-ce-foot-global]");
    let activeRa = "ALL";
    function applyFilter() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visible = 0, raSum = 0, globalSum = 0;
      rows.forEach((row) => {
        const matchRa = activeRa === "ALL" || row.dataset.ra === activeRa;
        const matchText = !query || row.textContent.toLowerCase().includes(query);
        const show = matchRa && matchText;
        row.hidden = !show;
        if (show) { visible += 1; raSum += parseFloat(row.dataset.pesoRa || "0"); globalSum += parseFloat(row.dataset.pesoGlobal || "0"); }
      });
      if (emptyRow) emptyRow.hidden = visible > 0;
      if (countEl) countEl.textContent = String(visible);
      const raText = activeRa !== "ALL" ? formatPct(raSum) : "—";
      const globalText = formatPct(globalSum);
      if (raSumEl) raSumEl.textContent = raText;
      if (globalSumEl) globalSumEl.textContent = globalText;
      if (footRaEl) footRaEl.textContent = raText;
      if (footGlobalEl) footGlobalEl.textContent = globalText;
      if (banner) {
        if (activeRa !== "ALL" && RA_INFO[activeRa]) {
          const info = RA_INFO[activeRa];
          banner.hidden = false;
          banner.innerHTML = `<strong>${activeRa} (${info.peso})</strong> — ${info.unidad}: ${info.titulo} <a href="${info.href}">Ver ficha y rúbrica &rarr;</a>`;
        } else { banner.hidden = true; banner.innerHTML = ""; }
      }
    }
    pills.forEach((pill) => pill.addEventListener("click", () => {
      activeRa = pill.dataset.ra || "ALL";
      pills.forEach((p) => { const active = p === pill; p.classList.toggle("is-active", active); p.setAttribute("aria-pressed", active ? "true" : "false"); });
      applyFilter();
    }));
    if (searchInput) searchInput.addEventListener("input", applyFilter);
    applyFilter();
  }
  function boot() { document.querySelectorAll("[data-ce-filter-widget]").forEach(initWidget); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
