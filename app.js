/**
 * Lógica principal del Simulador de Pensiones Verano 2027-0 y Buscador de Cursos (UPC)
 */
(function () {
  "use strict";

  const DATA = window.SIMULADOR_DATA;
  const CURSOS = window.CURSOS_DATA || [];

  // ==================== UTILIDADES ====================
  const normalizeText = (str) =>
    String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();

  const escapeHtml = (str) =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const formatMoney = (num) => {
    const val = Number(num) || 0;
    return (
      "S/ " +
      val.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  };

  const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

  function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("toast-leaving");
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function triggerErrorShake(cardEl, errorEl) {
    if (!cardEl) return;
    cardEl.classList.remove("has-error");
    void cardEl.offsetWidth; // Reinicia animación CSS
    cardEl.classList.add("has-error");
    if (errorEl) errorEl.classList.remove("hidden");
  }

  function clearFieldError(cardEl, errorEl) {
    if (cardEl) cardEl.classList.remove("has-error");
    if (errorEl) errorEl.classList.add("hidden");
  }

  function animateValue(el, target, duration = 620, prefix = "S/ ") {
    if (!el) return;
    const end = Number(target) || 0;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = end * eased;
      el.textContent =
        prefix +
        current.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2
        });
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = formatMoney(end);
      }
    }

    requestAnimationFrame(step);
  }

  function renderDonutChart(segmentsGroupEl, legendEl, centerValEl, items, totalDisplay) {
    if (!segmentsGroupEl || !legendEl) return;
    const r = 68;
    const circumference = 2 * Math.PI * r;
    const validItems = items.filter((it) => it.value > 0);
    const sumValues = validItems.reduce((acc, it) => acc + it.value, 0) || 1;

    segmentsGroupEl.innerHTML = "";
    legendEl.innerHTML = "";

    let cumulativeOffset = 0;

    validItems.forEach((item) => {
      const fraction = item.value / sumValues;
      const segLength = fraction * circumference;
      const circle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      circle.setAttribute("class", "donut-segment");
      circle.setAttribute("cx", "90");
      circle.setAttribute("cy", "90");
      circle.setAttribute("r", String(r));
      circle.setAttribute("stroke", item.color);
      circle.setAttribute("stroke-dasharray", `${segLength} ${circumference}`);
      circle.setAttribute("stroke-dashoffset", String(circumference));

      const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
      title.textContent = `${item.label}: ${formatMoney(item.value)}`;
      circle.appendChild(title);

      segmentsGroupEl.appendChild(circle);

      const targetOffset = -cumulativeOffset;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          circle.setAttribute("stroke-dashoffset", String(targetOffset));
        });
      });

      cumulativeOffset += segLength;

      const li = document.createElement("li");
      li.innerHTML = `
        <span class="legend-left">
          <span class="legend-swatch" style="background:${item.color}"></span>
          <span>${escapeHtml(item.label)}</span>
        </span>
        <span class="legend-val">${formatMoney(item.value)}</span>
      `;
      legendEl.appendChild(li);
    });

    if (centerValEl) {
      animateValue(centerValEl, totalDisplay, 680);
    }
  }

  // ==================== ESTADO GLOBAL ====================
  const state = {
    view: "simulador",
    modality: "pregrado",
    selectedCareer: null,
    selectedCategory: null,
    selectedCredits: null,
    selectedCourseRange: null, // "1_curso" | "2_3_cursos"
    lastCalculationText: "",
    // Buscador de cursos
    courseQuery: "",
    coursePeriod: "ALL",
    courseDept: "ALL",
    courseVisibleLimit: 40,
    // Personalizado
    manualBoletas: []
  };

  // ==================== ELEMENTOS DOM ====================
  const els = {
    appTitle: document.getElementById("appTitle"),
    appSubtitle: document.getElementById("appSubtitle"),
    mainNav: document.getElementById("mainNav"),
    mainNavIndicator: document.getElementById("mainNavIndicator"),
    navTabs: Array.from(document.querySelectorAll(".seg-tab")),
    views: {
      simulador: document.getElementById("view-simulador"),
      cursos: document.getElementById("view-cursos"),
      personalizado: document.getElementById("view-personalizado")
    },

    modalityCards: Array.from(document.querySelectorAll(".modality-card")),
    modalityRuleHint: document.getElementById("modalityRuleHint"),

    careerFieldCard: document.getElementById("careerFieldCard"),
    careerInput: document.getElementById("careerInput"),
    clearCareerBtn: document.getElementById("clearCareerBtn"),
    careerDropdown: document.getElementById("careerDropdown"),
    careerStatusBadge: document.getElementById("careerStatusBadge"),
    careerCodePill: document.getElementById("careerCodePill"),
    careerErrorMsg: document.getElementById("careerErrorMsg"),

    categoryFieldCard: document.getElementById("categoryFieldCard"),
    categorySelect: document.getElementById("categorySelect"),
    categoryRateHint: document.getElementById("categoryRateHint"),
    categoryErrorMsg: document.getElementById("categoryErrorMsg"),

    loadFieldCard: document.getElementById("loadFieldCard"),
    loadFieldLabel: document.getElementById("loadFieldLabel"),
    loadSelectedBadge: document.getElementById("loadSelectedBadge"),
    creditBarContainer: document.getElementById("creditBarContainer"),
    epeCourseContainer: document.getElementById("epeCourseContainer"),
    epeCourseCards: Array.from(document.querySelectorAll(".course-option-card")),
    loadErrorMsg: document.getElementById("loadErrorMsg"),
    loadErrorText: document.getElementById("loadErrorText"),

    calcularBtn: document.getElementById("calcularBtn"),
    resetBtn: document.getElementById("resetBtn"),

    resultsSection: document.getElementById("resultsSection"),
    donutBadge: document.getElementById("donutBadge"),
    donutSegments: document.getElementById("donutSegments"),
    donutCenterLabel: document.getElementById("donutCenterLabel"),
    donutCenterValue: document.getElementById("donutCenterValue"),
    donutLegend: document.getElementById("donutLegend"),
    calendarBadge: document.getElementById("calendarBadge"),
    timelineContainer: document.getElementById("timelineContainer"),
    timelineNote: document.getElementById("timelineNote"),
    boletasList: document.getElementById("boletasList"),
    overpaymentNotice: document.getElementById("overpaymentNotice"),
    overpaymentAmount: document.getElementById("overpaymentAmount"),
    overpaymentText: document.getElementById("overpaymentText"),
    financialSummaryList: document.getElementById("financialSummaryList"),
    resolutionNotesBox: document.getElementById("resolutionNotesBox"),
    timestampLabel: document.getElementById("timestampLabel"),
    copyResultBtn: document.getElementById("copyResultBtn"),

    // Cursos
    courseSearchInput: document.getElementById("courseSearchInput"),
    clearCourseSearchBtn: document.getElementById("clearCourseSearchBtn"),
    coursePeriodFilters: Array.from(document.querySelectorAll("#coursePeriodFilters .filter-pill")),
    courseDeptFilter: document.getElementById("courseDeptFilter"),
    courseResultsCount: document.getElementById("courseResultsCount"),
    courseResultsGrid: document.getElementById("courseResultsGrid"),
    courseEmptyState: document.getElementById("courseEmptyState"),
    emptyStateHint: document.getElementById("emptyStateHint"),
    resetCourseFiltersBtn: document.getElementById("resetCourseFiltersBtn"),
    courseLoadMoreWrap: document.getElementById("courseLoadMoreWrap"),
    loadMoreCoursesBtn: document.getElementById("loadMoreCoursesBtn"),
    exampleChips: Array.from(document.querySelectorAll(".example-chip")),

    // Personalizado
    mConcepto: document.getElementById("mConcepto"),
    mCategoria: document.getElementById("mCategoria"),
    mCreditos: document.getElementById("mCreditos"),
    mMatricula: document.getElementById("mMatricula"),
    mCostoCredito: document.getElementById("mCostoCredito"),
    mPlantillaB1: document.getElementById("mPlantillaB1"),
    mNumBoletas: document.getElementById("mNumBoletas"),
    mDistribucion: document.getElementById("mDistribucion"),
    mUsarTotalManual: document.getElementById("mUsarTotalManual"),
    mTotalManual: document.getElementById("mTotalManual"),
    mGenerarBtn: document.getElementById("mGenerarBtn"),
    mLimpiarBtn: document.getElementById("mLimpiarBtn"),
    manualBoletasEditor: document.getElementById("manualBoletasEditor"),
    mObservaciones: document.getElementById("mObservaciones"),
    manualResultBox: document.getElementById("manualResultBox"),
    mDonutBadge: document.getElementById("mDonutBadge"),
    mDonutSegments: document.getElementById("mDonutSegments"),
    mDonutCenterValue: document.getElementById("mDonutCenterValue"),
    mDonutLegend: document.getElementById("mDonutLegend"),
    mSummaryList: document.getElementById("mSummaryList"),
    mCopyBtn: document.getElementById("mCopyBtn")
  };

  // ==================== NAVEGACIÓN PRINCIPAL ====================
  function switchView(viewName) {
    state.view = viewName;
    const idx = els.navTabs.findIndex((t) => t.dataset.view === viewName);
    els.navTabs.forEach((t, i) => {
      const active = i === idx;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    if (els.mainNavIndicator && idx >= 0) {
      els.mainNavIndicator.style.transform = `translateX(${idx * 100}%)`;
    }

    Object.entries(els.views).forEach(([key, panel]) => {
      panel.classList.toggle("hidden", key !== viewName);
      if (key === viewName) {
        panel.classList.remove("active");
        void panel.offsetWidth;
        panel.classList.add("active");
      }
    });

    updateHeaderSubtitle();

    if (viewName === "personalizado") {
      syncSimuladorToPersonalizado();
    } else if (viewName === "cursos") {
      setTimeout(() => els.courseSearchInput && els.courseSearchInput.focus(), 80);
    }
  }

  function updateHeaderSubtitle() {
    if (state.view === "cursos") {
      els.appTitle.textContent = "Buscador de Cursos";
      els.appSubtitle.textContent = "Oferta académica Verano 2027-0 · Pregrado (202701) y EPE (202705)";
    } else if (state.view === "personalizado") {
      els.appTitle.textContent = "Simulador Personalizado";
      els.appSubtitle.textContent = "Cálculo libre del asesor · Verano 2027-0";
    } else {
      const mod = DATA.MODALIDADES[state.modality];
      els.appTitle.textContent = "Simulador de Pensiones";
      els.appSubtitle.textContent = `${mod.nombre} · Resolución ${mod.resolucion}`;
    }
  }

  // ==================== SIMULADOR: MODALIDAD Y CARRERAS ====================
  function getCareersForModality(modality) {
    if (modality === "pregrado") return DATA.CARRERAS_PREGRADO;
    if (modality === "ws_pregrado" || modality === "ws_epe") return DATA.CARRERAS_WS;
    if (modality === "epe") return DATA.CARRERAS_EPE;
    return [];
  }

  function getCategoriesForSelection() {
    const mod = state.modality;
    if (!state.selectedCareer) return [];

    if (mod === "pregrado") {
      return DATA.TABLAS_PREGRADO[state.selectedCareer.tabla] || [];
    }
    if (mod === "ws_pregrado") {
      return DATA.CATEGORIAS_WS_PREGRADO.filter(
        (cat) => !(state.selectedCareer.sinCategoriaZ && cat.esZ)
      );
    }
    if (mod === "ws_epe") {
      return DATA.CATEGORIAS_WS_EPE;
    }
    if (mod === "epe") {
      const rangeKey = state.selectedCourseRange || "1_curso";
      return DATA.EPE_TARIFAS[rangeKey] || [];
    }
    return [];
  }

  function selectModality(modality) {
    state.modality = modality;
    state.selectedCareer = null;
    state.selectedCategory = null;
    state.selectedCredits = null;
    state.selectedCourseRange = modality === "epe" ? "1_curso" : null;

    els.modalityCards.forEach((btn) => {
      const active = btn.dataset.modality === modality;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-checked", String(active));
    });

    const modInfo = DATA.MODALIDADES[modality];
    els.modalityRuleHint.textContent = modInfo.descripcion;

    // Reset campos
    els.careerInput.value = "";
    els.clearCareerBtn.classList.add("hidden");
    els.careerStatusBadge.classList.add("hidden");
    els.careerDropdown.classList.add("hidden");
    clearFieldError(els.careerFieldCard, els.careerErrorMsg);

    resetCategorySelect();
    clearFieldError(els.categoryFieldCard, els.categoryErrorMsg);

    // Configurar Bloque 3 (créditos vs cursos EPE)
    if (modInfo.tipoCarga === "cursos") {
      els.loadFieldLabel.innerHTML = `<span class="step-num">3</span> Modalidad de matrícula (cursos EPE)`;
      els.creditBarContainer.classList.add("hidden");
      els.epeCourseContainer.classList.remove("hidden");
      setEpeCourseRange("1_curso");
    } else {
      els.loadFieldLabel.innerHTML = `<span class="step-num">3</span> Créditos académicos (máximo 11 créditos)`;
      els.epeCourseContainer.classList.add("hidden");
      els.creditBarContainer.classList.remove("hidden");
      renderCreditBar();
      els.loadSelectedBadge.textContent = "Sin seleccionar";
    }
    clearFieldError(els.loadFieldCard, els.loadErrorMsg);
    els.resultsSection.classList.add("hidden");
    updateHeaderSubtitle();
  }

  function resetCategorySelect() {
    els.categorySelect.innerHTML = `<option value="">-- Primero selecciona una carrera --</option>`;
    els.categorySelect.disabled = true;
    els.categoryRateHint.classList.add("hidden");
    els.categoryRateHint.textContent = "";
    state.selectedCategory = null;
  }

  function populateCategorySelect() {
    const categories = getCategoriesForSelection();
    const prevId = state.selectedCategory ? state.selectedCategory.id : "";

    els.categorySelect.innerHTML = `<option value="">-- Seleccione categoría --</option>`;
    categories.forEach((cat) => {
      const opt = document.createElement("option");
      opt.value = cat.id;
      if (state.modality === "epe") {
        opt.textContent = `${cat.label} — C2/C3: ${formatMoney(cat.cuota2)}`;
      } else {
        opt.textContent = `${cat.label} — ${formatMoney(cat.costoCredito)} / créd.`;
      }
      els.categorySelect.appendChild(opt);
    });

    els.categorySelect.disabled = false;

    if (prevId && categories.some((c) => c.id === prevId)) {
      els.categorySelect.value = prevId;
      onCategoryChange();
    } else {
      state.selectedCategory = null;
      els.categoryRateHint.classList.add("hidden");
    }
  }

  function onCategoryChange() {
    const val = els.categorySelect.value;
    const categories = getCategoriesForSelection();
    state.selectedCategory = categories.find((c) => c.id === val) || null;
    clearFieldError(els.categoryFieldCard, els.categoryErrorMsg);

    if (state.selectedCategory) {
      els.categoryRateHint.classList.remove("hidden");
      if (state.modality === "epe") {
        els.categoryRateHint.textContent = `C1: ${formatMoney(state.selectedCategory.cuota1)} · C2/C3: ${formatMoney(state.selectedCategory.cuota2)}`;
      } else {
        els.categoryRateHint.textContent = `${formatMoney(state.selectedCategory.costoCredito)} / crédito`;
      }
    } else {
      els.categoryRateHint.classList.add("hidden");
    }
  }

  function renderCreditBar() {
    els.creditBarContainer.innerHTML = "";
    for (let i = 1; i <= 11; i++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "credit-btn" + (state.selectedCredits === i ? " active" : "");
      btn.textContent = String(i);
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", String(state.selectedCredits === i));
      btn.addEventListener("click", () => {
        state.selectedCredits = i;
        renderCreditBar();
        els.loadSelectedBadge.textContent = `${i} ${i === 1 ? "crédito" : "créditos"}`;
        clearFieldError(els.loadFieldCard, els.loadErrorMsg);
      });
      els.creditBarContainer.appendChild(btn);
    }
  }

  function setEpeCourseRange(rangeKey) {
    state.selectedCourseRange = rangeKey;
    els.epeCourseCards.forEach((card) => {
      const active = card.dataset.courseRange === rangeKey;
      card.classList.toggle("active", active);
      card.setAttribute("aria-checked", String(active));
    });
    els.loadSelectedBadge.textContent = rangeKey === "1_curso" ? "1 curso" : "2 y 3 cursos";
    clearFieldError(els.loadFieldCard, els.loadErrorMsg);
    if (state.selectedCareer) {
      populateCategorySelect();
    }
  }

  // ==================== AUTOCOMPLETE DE CARRERAS ====================
  function renderCareerDropdown(query) {
    const list = getCareersForModality(state.modality);
    const q = normalizeText(query);
    const matches = q
      ? list.filter(
          (c) =>
            normalizeText(c.nombre).includes(q) ||
            normalizeText(c.codigo).includes(q)
        )
      : list;

    els.careerDropdown.innerHTML = "";

    if (matches.length === 0) {
      const empty = document.createElement("div");
      empty.className = "autocomplete-item";
      empty.innerHTML = `<span class="ac-name" style="color:var(--text-muted)">No se encontraron carreras con "${escapeHtml(query)}"</span>`;
      els.careerDropdown.appendChild(empty);
      els.careerDropdown.classList.remove("hidden");
      return;
    }

    matches.forEach((career) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "autocomplete-item";
      btn.innerHTML = `
        <span class="ac-name">${escapeHtml(career.nombre)}</span>
        <span class="ac-code">${escapeHtml(career.codigo)}</span>
      `;
      btn.addEventListener("click", () => selectCareer(career));
      els.careerDropdown.appendChild(btn);
    });

    els.careerDropdown.classList.remove("hidden");
  }

  function selectCareer(career) {
    state.selectedCareer = career;
    els.careerInput.value = career.nombre;
    els.clearCareerBtn.classList.remove("hidden");
    els.careerDropdown.classList.add("hidden");
    els.careerCodePill.textContent = career.codigo;
    els.careerStatusBadge.classList.remove("hidden");
    clearFieldError(els.careerFieldCard, els.careerErrorMsg);
    populateCategorySelect();
  }

  // ==================== CÁLCULO PRINCIPAL ====================
  function handleCalculate() {
    const modInfo = DATA.MODALIDADES[state.modality];
    let hasErrors = false;
    const missing = [];

    if (!state.selectedCareer) {
      triggerErrorShake(els.careerFieldCard, els.careerErrorMsg);
      hasErrors = true;
      missing.push("carrera");
    }

    if (!state.selectedCategory) {
      triggerErrorShake(els.categoryFieldCard, els.categoryErrorMsg);
      hasErrors = true;
      missing.push("categoría");
    }

    if (modInfo.tipoCarga === "creditos" && !state.selectedCredits) {
      els.loadErrorText.textContent = "Selecciona la cantidad de créditos (1 a 11).";
      triggerErrorShake(els.loadFieldCard, els.loadErrorMsg);
      hasErrors = true;
      missing.push("créditos");
    } else if (modInfo.tipoCarga === "cursos" && !state.selectedCourseRange) {
      els.loadErrorText.textContent = "Selecciona si es matrícula en 1 curso o 2 y 3 cursos.";
      triggerErrorShake(els.loadFieldCard, els.loadErrorMsg);
      hasErrors = true;
      missing.push("cantidad de cursos");
    }

    if (hasErrors) {
      showToast(`Completa los campos requeridos: ${missing.join(", ")}.`, "error");
      return;
    }

    const cal = DATA.CALENDARIOS[modInfo.calendario];
    const cat = state.selectedCategory;
    const matricula = DATA.MATRICULA;

    let cuota1 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let totalPension = 0;
    let totalCronograma = 0;
    let pagoExceso = 0;
    let cargaTexto = "";
    let costoCredTexto = "";
    let formulaNota = "";

    if (state.modality === "pregrado" || state.modality === "ws_pregrado") {
      const creditos = state.selectedCredits;
      cuota1 = cat.cuota1; // Equivale a 1.2 créditos
      totalPension = round2(creditos * cat.costoCredito);
      b1 = round2(matricula + cuota1);
      const saldo = round2(totalPension - cuota1);

      if (saldo < 0) {
        b2 = 0;
        b3 = 0;
        pagoExceso = round2(Math.abs(saldo));
      } else {
        b2 = round2(saldo / 2);
        b3 = round2(saldo - b2);
      }

      totalCronograma = round2(b1 + b2 + b3);
      cargaTexto = `${creditos} ${creditos === 1 ? "crédito" : "créditos"}`;
      costoCredTexto = formatMoney(cat.costoCredito);
      formulaNota = "B1 = Matrícula (S/ 182.50) + Cuota 1 (1.2 créditos). El saldo restante se divide entre B2 y B3.";
    } else if (state.modality === "epe") {
      cuota1 = cat.cuota1; // S/ 700.00
      b1 = round2(matricula + cuota1);
      b2 = cat.cuota2;
      b3 = cat.cuota3;
      totalPension = cat.totalPension;
      totalCronograma = round2(b1 + b2 + b3);
      cargaTexto = state.selectedCourseRange === "1_curso" ? "1 curso" : "2 y 3 cursos";
      costoCredTexto = "Tarifa fija por rango de cursos";
      formulaNota = "B1 = Matrícula (S/ 182.50) + Cuota 1 fija (S/ 700.00). B2 y B3 según escala EPE Verano 2027-0.";
    } else if (state.modality === "ws_epe") {
      const creditos = state.selectedCredits;
      cuota1 = cat.cuota1; // S/ 700.00 fijo
      totalPension = round2(creditos * cat.costoCredito);
      b1 = round2(matricula + cuota1);
      const saldo = round2(totalPension - cuota1);

      if (saldo < 0) {
        b2 = 0;
        b3 = 0;
        pagoExceso = round2(Math.abs(saldo));
      } else {
        b2 = round2(saldo / 2);
        b3 = round2(saldo - b2);
      }

      totalCronograma = round2(b1 + b2 + b3);
      cargaTexto = `${creditos} ${creditos === 1 ? "crédito" : "créditos"}`;
      costoCredTexto = formatMoney(cat.costoCredito);
      formulaNota = "B1 = Matrícula (S/ 182.50) + Cuota 1 fija (S/ 700.00). El saldo restante se divide entre B2 y B3.";
    }

    renderResults({
      modInfo,
      cal,
      career: state.selectedCareer,
      cat,
      matricula,
      cuota1,
      b1,
      b2,
      b3,
      totalPension,
      totalCronograma,
      pagoExceso,
      cargaTexto,
      costoCredTexto,
      formulaNota
    });
  }

  function renderResults(res) {
    // Re-disparar animación stagger
    els.resultsSection.classList.remove("hidden");
    const staggerEls = els.resultsSection.querySelectorAll(".stagger-item");
    staggerEls.forEach((el) => {
      el.style.animation = "none";
      void el.offsetWidth;
      el.style.animation = "";
    });

    // 1. Donut SVG
    els.donutBadge.textContent = "3 Boletas";
    els.donutCenterLabel.textContent = res.pagoExceso > 0 ? "Total Boleta 1" : "Total Ciclo";

    const donutItems = [
      { label: "Matrícula", value: res.matricula, color: "#1c1c1e" },
      { label: "Cuota 1 (B1)", value: res.cuota1, color: "#d31010" },
      { label: "Boleta 2 (B2)", value: res.b2, color: "#2563eb" },
      { label: "Boleta 3 (B3)", value: res.b3, color: "#0d9488" }
    ];
    renderDonutChart(els.donutSegments, els.donutLegend, els.donutCenterValue, donutItems, res.totalCronograma);

    // 2. Timeline de fechas oficiales
    els.calendarBadge.textContent = res.modInfo.calendario === "pregrado" ? "Pregrado" : "EPE";
    els.timelineContainer.innerHTML = res.cal.boletas
      .map(
        (b, i) => `
      <div class="timeline-step tl-step-${i + 1}">
        <div class="tl-dot">${b.codigo}</div>
        <div class="tl-dates">
          <strong>Vence: ${b.vencimiento}</strong>
          <span>Publicación: ${b.publicacion}</span>
        </div>
        ${b.sinMora ? `<span class="tl-badge-ok">Sin mora ni gastos adm.</span>` : ""}
      </div>
    `
      )
      .join("");
    els.timelineNote.textContent = `${res.cal.nombre} · ${res.cal.notaCuota1}`;

    // 3. Tarjetas detalladas de boletas
    const b1Desc = `Vence ${res.cal.boletas[0].vencimiento} · Matrícula (${formatMoney(res.matricula)}) + Cuota 1 (${formatMoney(res.cuota1)})`;
    const b2Desc = `Vence ${res.cal.boletas[1].vencimiento} · Publicación ${res.cal.boletas[1].publicacion}`;
    const b3Desc = `Vence ${res.cal.boletas[2].vencimiento} · Publicación ${res.cal.boletas[2].publicacion}`;

    els.boletasList.innerHTML = `
      <div class="boleta-row">
        <div class="boleta-info">
          <strong>Boleta 1 (B1)</strong>
          <small>${escapeHtml(b1Desc)}</small>
        </div>
        <span class="boleta-amount" data-anim="${res.b1}">S/ 0.00</span>
      </div>
      <div class="boleta-row">
        <div class="boleta-info">
          <strong>Boleta 2 (B2)</strong>
          <small>${escapeHtml(b2Desc)}</small>
        </div>
        <span class="boleta-amount" data-anim="${res.b2}">S/ 0.00</span>
      </div>
      <div class="boleta-row">
        <div class="boleta-info">
          <strong>Boleta 3 (B3)</strong>
          <small>${escapeHtml(b3Desc)}</small>
        </div>
        <span class="boleta-amount" data-anim="${res.b3}">S/ 0.00</span>
      </div>
      <div class="boleta-row is-total">
        <div class="boleta-info">
          <strong>${res.pagoExceso > 0 ? "TOTAL SEGÚN CRONOGRAMA" : "TOTAL VERANO 2027-0"}</strong>
          <small>${res.pagoExceso > 0 ? "Incluye saldo a favor en B1" : "Matrícula + Pensión completa del ciclo"}</small>
        </div>
        <span class="boleta-amount" data-anim="${res.totalCronograma}">S/ 0.00</span>
      </div>
    `;

    els.boletasList.querySelectorAll("[data-anim]").forEach((el) => {
      animateValue(el, Number(el.dataset.anim), 560);
    });

    // 4. Pago en exceso
    if (res.pagoExceso > 0) {
      els.overpaymentNotice.classList.remove("hidden");
      els.overpaymentAmount.textContent = formatMoney(res.pagoExceso);
      els.overpaymentText.innerHTML = `Las boletas B2 y B3 quedan en <strong>S/ 0.00</strong> porque el valor de tu pensión (${formatMoney(res.totalPension)}) es menor que la Cuota 1 (${formatMoney(res.cuota1)}). El estudiante debe generar una solicitud virtual de <strong>Devolución de Pagos</strong> por motivo Pago en Exceso (${escapeHtml(res.cal.devolucion)}); la devolución no es automática.`;
    } else {
      els.overpaymentNotice.classList.add("hidden");
    }

    // 5. Ficha financiera
    const realTotalCiclo = round2(res.matricula + res.totalPension);
    els.financialSummaryList.innerHTML = `
      <div class="kv-row"><span class="kv-label">Modalidad</span><span class="kv-value">${escapeHtml(res.modInfo.nombre)}</span></div>
      <div class="kv-row"><span class="kv-label">Resolución</span><span class="kv-value">${escapeHtml(res.modInfo.resolucion)}</span></div>
      <div class="kv-row"><span class="kv-label">Carrera</span><span class="kv-value">${escapeHtml(res.career.nombre)} (${escapeHtml(res.career.codigo)})</span></div>
      <div class="kv-row"><span class="kv-label">Categoría</span><span class="kv-value">${escapeHtml(res.cat.label)}</span></div>
      <div class="kv-row"><span class="kv-label">Carga académica</span><span class="kv-value">${escapeHtml(res.cargaTexto)}</span></div>
      <div class="kv-row"><span class="kv-label">Costo por crédito</span><span class="kv-value">${escapeHtml(res.costoCredTexto)}</span></div>
      <div class="kv-row"><span class="kv-label">Derecho de matrícula</span><span class="kv-value">${formatMoney(res.matricula)}</span></div>
      <div class="kv-row"><span class="kv-label">Total pensión</span><span class="kv-value">${formatMoney(res.totalPension)}</span></div>
      <div class="kv-row highlight"><span class="kv-label">Total del ciclo (Mat. + Pensión)</span><span class="kv-value">${formatMoney(realTotalCiclo)}</span></div>
    `;

    // Notas de resolución
    const notes = [`Nota de cálculo: ${res.formulaNota}`];
    if (res.career.nota) notes.push(res.career.nota);
    if (res.career.sinCategoriaZ) notes.push("* La categoría Z no aplica para la carrera de Derecho (WS).");
    if (state.modality === "pregrado" && res.cat.id === "H5") notes.push(DATA.NOTA_PRONABEC);

    els.resolutionNotesBox.innerHTML = notes.map((n) => `<p>${escapeHtml(n)}</p>`).join("");
    els.resolutionNotesBox.classList.remove("hidden");

    // Timestamp y texto copiable
    const nowStr = new Date().toLocaleString("es-PE");
    els.timestampLabel.textContent = `Generado: ${nowStr}`;

    state.lastCalculationText = [
      `SIMULADOR DE PENSIONES UPC - VERANO 2027-0`,
      `Modalidad: ${res.modInfo.nombre} (${res.modInfo.resolucion})`,
      `Carrera: ${res.career.nombre} (${res.career.codigo})`,
      `Categoría: ${res.cat.label} | Carga: ${res.cargaTexto}`,
      `Matrícula: ${formatMoney(res.matricula)} | Pensión: ${formatMoney(res.totalPension)}`,
      `--- CRONOGRAMA DE BOLETAS ---`,
      `B1 (Vence ${res.cal.boletas[0].vencimiento}): ${formatMoney(res.b1)} [Incluye matrícula + Cuota 1]`,
      `B2 (Vence ${res.cal.boletas[1].vencimiento}): ${formatMoney(res.b2)}`,
      `B3 (Vence ${res.cal.boletas[2].vencimiento}): ${formatMoney(res.b3)}`,
      `Total Cronograma: ${formatMoney(res.totalCronograma)}`,
      res.pagoExceso > 0
        ? `Pago en exceso a favor del alumno: ${formatMoney(res.pagoExceso)} (Devolución: ${res.cal.devolucion})`
        : `Total del ciclo (Matrícula + Pensión): ${formatMoney(realTotalCiclo)}`,
      `Generado: ${nowStr} (Información referencial)`
    ].join("\n");

    els.resultsSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function handleReset() {
    selectModality(state.modality);
    showToast("Consulta reiniciada.", "info");
  }

  // ==================== BUSCADOR DE CURSOS ====================
  function initCoursesModule() {
    const deptSet = new Set();
    CURSOS.forEach((c) => deptSet.add(c[1]));
    const depts = Array.from(deptSet).sort((a, b) => a.localeCompare(b, "es"));

    depts.forEach((dept) => {
      const opt = document.createElement("option");
      opt.value = dept;
      opt.textContent = dept;
      els.courseDeptFilter.appendChild(opt);
    });

    renderCoursesList();
  }

  function highlightMatch(text, rawQuery) {
    const safe = escapeHtml(text);
    const q = rawQuery.trim();
    if (!q) return safe;
    try {
      const escapedQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(${escapedQ})`, "gi");
      return safe.replace(regex, `<mark class="hl">$1</mark>`);
    } catch {
      return safe;
    }
  }

  function renderCoursesList() {
    const qNorm = normalizeText(state.courseQuery);
    const period = state.coursePeriod;
    const dept = state.courseDept;

    els.clearCourseSearchBtn.classList.toggle("hidden", !state.courseQuery);

    const filtered = CURSOS.filter((row) => {
      if (period !== "ALL" && row[0] !== period) return false;
      if (dept !== "ALL" && row[1] !== dept) return false;
      if (!qNorm) return true;
      return (
        normalizeText(row[2]).includes(qNorm) ||
        normalizeText(row[3]).includes(qNorm) ||
        normalizeText(row[1]).includes(qNorm)
      );
    });

    const total = filtered.length;
    const slice = filtered.slice(0, state.courseVisibleLimit);

    els.courseResultsCount.textContent =
      total === 1
        ? "1 curso encontrado"
        : `Mostrando ${slice.length} de ${total} cursos`;

    if (total === 0) {
      els.courseResultsGrid.innerHTML = "";
      els.courseEmptyState.classList.remove("hidden");
      els.courseLoadMoreWrap.classList.add("hidden");
      els.emptyStateHint.textContent = state.courseQuery
        ? `No se halló "${state.courseQuery}" dentro de los 754 cursos programados para Verano 2027-0.`
        : "No hay cursos que coincidan con los filtros seleccionados.";
      return;
    }

    els.courseEmptyState.classList.add("hidden");

    els.courseResultsGrid.innerHTML = slice
      .map((row, idx) => {
        const [per, dep, cod, nom] = row;
        const isPregrado = per === "202701";
        const badgeLabel = isPregrado ? "Pregrado · 202701" : "EPE · 202705";
        const badgeClass = isPregrado ? "pregrado" : "epe";
        const delay = Math.min(idx * 14, 240);

        return `
          <article class="course-card" style="animation-delay:${delay}ms">
            <div>
              <div class="course-card-top">
                <span class="course-code-badge">${highlightMatch(cod, state.courseQuery)}</span>
                <span class="course-period-tag ${badgeClass}">${badgeLabel}</span>
              </div>
              <h3 class="course-title-text">${highlightMatch(nom, state.courseQuery)}</h3>
            </div>
            <div class="course-card-bottom">
              <span class="course-dept" title="${escapeHtml(dep)}">${highlightMatch(dep, state.courseQuery)}</span>
              <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
                <span class="course-status-pill">Ofertado 2027-0</span>
                <button type="button" class="copy-course-btn" data-copy="${escapeHtml(cod + " - " + nom)}">Copiar</button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    els.courseResultsGrid.querySelectorAll(".copy-course-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigator.clipboard?.writeText(btn.dataset.copy);
        btn.textContent = "✓";
        showToast(`Curso copiado: ${btn.dataset.copy}`, "success");
        setTimeout(() => (btn.textContent = "Copiar"), 1400);
      });
    });

    if (total > state.courseVisibleLimit) {
      els.courseLoadMoreWrap.classList.remove("hidden");
      els.loadMoreCoursesBtn.textContent = `Mostrar más cursos (${total - state.courseVisibleLimit} restantes)`;
    } else {
      els.courseLoadMoreWrap.classList.add("hidden");
    }
  }

  // ==================== MODO PERSONALIZADO ====================
  function syncSimuladorToPersonalizado() {
    if (state.selectedCareer) {
      els.mConcepto.value = `${state.selectedCareer.nombre} (${state.selectedCareer.codigo})`;
    }
    if (state.selectedCategory) {
      els.mCategoria.value = state.selectedCategory.label;
      if (state.selectedCategory.costoCredito) {
        els.mCostoCredito.value = state.selectedCategory.costoCredito;
      }
    }
    if (state.selectedCredits) {
      els.mCreditos.value = state.selectedCredits;
    }
    if (state.modality === "epe" || state.modality === "ws_epe") {
      els.mPlantillaB1.value = "fijo_700";
    } else {
      els.mPlantillaB1.value = "1.2_creditos";
    }
    if (state.manualBoletas.length === 0) {
      generatePersonalizadoBoletas();
    }
  }

  function generatePersonalizadoBoletas() {
    const num = Math.max(1, Math.min(12, parseInt(els.mNumBoletas.value, 10) || 3));
    const matricula = Math.max(0, parseFloat(els.mMatricula.value) || 0);
    const creditos = Math.max(0, parseFloat(els.mCreditos.value) || 0);
    const costoCred = Math.max(0, parseFloat(els.mCostoCredito.value) || 0);
    const plantilla = els.mPlantillaB1.value;
    const dist = els.mDistribucion.value;

    const totalBase = els.mUsarTotalManual.checked
      ? Math.max(0, parseFloat(els.mTotalManual.value) || 0)
      : round2(matricula + creditos * costoCred);

    let b1Amount = 0;
    if (plantilla === "1.2_creditos") {
      b1Amount = round2(matricula + 1.2 * costoCred);
    } else if (plantilla === "fijo_700") {
      b1Amount = round2(matricula + 700);
    } else if (plantilla === "solo_matricula") {
      b1Amount = round2(matricula);
    } else {
      b1Amount = state.manualBoletas[0] ? Number(state.manualBoletas[0].importe) || 0 : round2(matricula);
    }

    const oldBoletas = state.manualBoletas.slice();
    const newBoletas = [];
    const remainingCount = num - 1;
    const saldo = round2(Math.max(0, totalBase - b1Amount));

    for (let i = 0; i < num; i++) {
      const prev = oldBoletas[i] || {};
      let importe = 0;

      if (i === 0) {
        importe = b1Amount;
      } else if (dist === "iguales" && remainingCount > 0) {
        if (i === num - 1) {
          const prevRest = round2(saldo / remainingCount) * (remainingCount - 1);
          importe = round2(Math.max(0, saldo - prevRest));
        } else {
          importe = round2(saldo / remainingCount);
        }
      } else if (dist === "ceros") {
        importe = 0;
      } else {
        importe = Number(prev.importe) || 0;
      }

      newBoletas.push({
        concepto: prev.concepto || (i === 0 ? "Matrícula + Cuota 1" : `Cuota ${i + 1}`),
        importe,
        vencimiento: prev.vencimiento || ""
      });
    }

    state.manualBoletas = newBoletas;
    renderManualBoletasEditor();
    renderPersonalizadoResults();
  }

  function renderManualBoletasEditor() {
    els.manualBoletasEditor.innerHTML = "";
    state.manualBoletas.forEach((b, idx) => {
      const card = document.createElement("div");
      card.className = "manual-boleta-card";
      card.innerHTML = `
        <strong>Boleta ${idx + 1} (B${idx + 1})</strong>
        <input type="text" class="ios-input m-b-concepto" data-idx="${idx}" value="${escapeHtml(b.concepto)}" placeholder="Concepto">
        <input type="number" class="ios-input m-b-importe" data-idx="${idx}" step="0.01" min="0" value="${b.importe.toFixed(2)}" placeholder="Importe S/">
        <input type="text" class="ios-input m-b-fecha" data-idx="${idx}" value="${escapeHtml(b.vencimiento)}" placeholder="Vencimiento (ej. 16/12/2026)">
      `;
      els.manualBoletasEditor.appendChild(card);
    });

    els.manualBoletasEditor.querySelectorAll(".m-b-concepto").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.manualBoletas[inp.dataset.idx].concepto = inp.value;
        renderPersonalizadoResults();
      });
    });

    els.manualBoletasEditor.querySelectorAll(".m-b-importe").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.manualBoletas[inp.dataset.idx].importe = Math.max(0, parseFloat(inp.value) || 0);
        renderPersonalizadoResults();
      });
    });

    els.manualBoletasEditor.querySelectorAll(".m-b-fecha").forEach((inp) => {
      inp.addEventListener("input", () => {
        state.manualBoletas[inp.dataset.idx].vencimiento = inp.value;
        renderPersonalizadoResults();
      });
    });
  }

  function renderPersonalizadoResults() {
    if (state.manualBoletas.length === 0) return;
    els.manualResultBox.classList.remove("hidden");

    const total = round2(state.manualBoletas.reduce((acc, b) => acc + (Number(b.importe) || 0), 0));
    els.mDonutBadge.textContent = `${state.manualBoletas.length} ${state.manualBoletas.length === 1 ? "Boleta" : "Boletas"}`;

    const palette = ["#d31010", "#2563eb", "#0d9488", "#7c3aed", "#ea580c", "#1c1c1e", "#0284c7", "#16a34a", "#be123c", "#ca8a04", "#4f46e5", "#334155"];
    const items = state.manualBoletas.map((b, idx) => ({
      label: `B${idx + 1} · ${b.concepto || "Cuota"}`,
      value: Number(b.importe) || 0,
      color: palette[idx % palette.length]
    }));

    renderDonutChart(els.mDonutSegments, els.mDonutLegend, els.mDonutCenterValue, items, total);

    const rows = state.manualBoletas.map(
      (b, idx) => `
      <div class="kv-row">
        <span class="kv-label">B${idx + 1} (${escapeHtml(b.concepto || "Cuota")}${b.vencimiento ? " · " + escapeHtml(b.vencimiento) : ""})</span>
        <span class="kv-value">${formatMoney(b.importe)}</span>
      </div>
    `
    );
    if (els.mObservaciones.value.trim()) {
      rows.push(`<div class="kv-row"><span class="kv-label">Observación</span><span class="kv-value">${escapeHtml(els.mObservaciones.value.trim())}</span></div>`);
    }
    rows.push(`<div class="kv-row highlight"><span class="kv-label">Total definido</span><span class="kv-value">${formatMoney(total)}</span></div>`);
    els.mSummaryList.innerHTML = rows.join("");
  }

  // ==================== EVENTOS ====================
  function bindEvents() {
    els.navTabs.forEach((tab) => {
      tab.addEventListener("click", () => switchView(tab.dataset.view));
    });

    els.modalityCards.forEach((btn) => {
      btn.addEventListener("click", () => selectModality(btn.dataset.modality));
    });

    els.careerInput.addEventListener("focus", () => renderCareerDropdown(els.careerInput.value));
    els.careerInput.addEventListener("input", () => {
      state.selectedCareer = null;
      els.careerStatusBadge.classList.add("hidden");
      els.clearCareerBtn.classList.toggle("hidden", !els.careerInput.value);
      resetCategorySelect();
      renderCareerDropdown(els.careerInput.value);
    });

    els.clearCareerBtn.addEventListener("click", () => {
      state.selectedCareer = null;
      els.careerInput.value = "";
      els.clearCareerBtn.classList.add("hidden");
      els.careerStatusBadge.classList.add("hidden");
      resetCategorySelect();
      els.careerInput.focus();
      renderCareerDropdown("");
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".autocomplete-wrap")) {
        els.careerDropdown.classList.add("hidden");
      }
    });

    els.categorySelect.addEventListener("change", onCategoryChange);

    els.epeCourseCards.forEach((card) => {
      card.addEventListener("click", () => setEpeCourseRange(card.dataset.courseRange));
    });

    els.calcularBtn.addEventListener("click", handleCalculate);
    els.resetBtn.addEventListener("click", handleReset);

    els.copyResultBtn.addEventListener("click", () => {
      if (!state.lastCalculationText) return;
      navigator.clipboard?.writeText(state.lastCalculationText);
      els.copyResultBtn.classList.add("copied");
      els.copyResultBtn.querySelector("span").textContent = "¡Copiado!";
      showToast("Resumen copiado al portapapeles.", "success");
      setTimeout(() => {
        els.copyResultBtn.classList.remove("copied");
        els.copyResultBtn.querySelector("span").textContent = "Copiar Resumen";
      }, 1800);
    });

    // Cursos
    els.courseSearchInput.addEventListener("input", (e) => {
      state.courseQuery = e.target.value;
      state.courseVisibleLimit = 40;
      renderCoursesList();
    });

    els.clearCourseSearchBtn.addEventListener("click", () => {
      state.courseQuery = "";
      els.courseSearchInput.value = "";
      state.courseVisibleLimit = 40;
      renderCoursesList();
      els.courseSearchInput.focus();
    });

    els.coursePeriodFilters.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.coursePeriod = btn.dataset.period;
        state.courseVisibleLimit = 40;
        els.coursePeriodFilters.forEach((b) => b.classList.toggle("active", b === btn));
        renderCoursesList();
      });
    });

    els.courseDeptFilter.addEventListener("change", (e) => {
      state.courseDept = e.target.value;
      state.courseVisibleLimit = 40;
      renderCoursesList();
    });

    els.resetCourseFiltersBtn.addEventListener("click", () => {
      state.courseQuery = "";
      state.coursePeriod = "ALL";
      state.courseDept = "ALL";
      state.courseVisibleLimit = 40;
      els.courseSearchInput.value = "";
      els.courseDeptFilter.value = "ALL";
      els.coursePeriodFilters.forEach((b) => b.classList.toggle("active", b.dataset.period === "ALL"));
      renderCoursesList();
    });

    els.loadMoreCoursesBtn.addEventListener("click", () => {
      state.courseVisibleLimit += 40;
      renderCoursesList();
    });

    els.exampleChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        state.courseQuery = chip.dataset.example;
        els.courseSearchInput.value = chip.dataset.example;
        state.courseVisibleLimit = 40;
        renderCoursesList();
      });
    });

    // Personalizado
    els.mUsarTotalManual.addEventListener("change", () => {
      els.mTotalManual.disabled = !els.mUsarTotalManual.checked;
    });
    els.mGenerarBtn.addEventListener("click", () => {
      generatePersonalizadoBoletas();
      showToast("Boletas personalizadas actualizadas.", "success");
    });
    els.mLimpiarBtn.addEventListener("click", () => {
      state.manualBoletas.forEach((b) => (b.importe = 0));
      renderManualBoletasEditor();
      renderPersonalizadoResults();
      showToast("Importes limpiados.", "info");
    });
    els.mObservaciones.addEventListener("input", renderPersonalizadoResults);
    els.mCopyBtn.addEventListener("click", () => {
      const total = round2(state.manualBoletas.reduce((acc, b) => acc + (Number(b.importe) || 0), 0));
      const lines = [
        `SIMULACIÓN PERSONALIZADA UPC - VERANO 2027-0`,
        els.mConcepto.value ? `Concepto: ${els.mConcepto.value}` : null,
        els.mCategoria.value ? `Categoría: ${els.mCategoria.value}` : null,
        ...state.manualBoletas.map(
          (b, i) => `B${i + 1} (${b.concepto}${b.vencimiento ? " - Vence " + b.vencimiento : ""}): ${formatMoney(b.importe)}`
        ),
        `Total: ${formatMoney(total)}`,
        els.mObservaciones.value.trim() ? `Observación: ${els.mObservaciones.value.trim()}` : null
      ].filter(Boolean);
      navigator.clipboard?.writeText(lines.join("\n"));
      showToast("Resumen personalizado copiado.", "success");
    });
  }

  // ==================== INICIALIZACIÓN ====================
  function init() {
    bindEvents();
    selectModality("pregrado");
    initCoursesModule();
    generatePersonalizadoBoletas();
  }

  init();
})();
