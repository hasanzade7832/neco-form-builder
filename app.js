(() => {
  "use strict";

  const CALENDAR_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;

  const CONTROLLERS = [
    { type: "text", badge: "Aa", labelFa: "متن تک‌خطی", labelEn: "Single Line Text", defaultSpan: 1 },
    { type: "textarea", badge: "¶", labelFa: "متن چندخطی", labelEn: "Multi-line Text", defaultSpan: 2 },
    { type: "number", badge: "12", labelFa: "عدد", labelEn: "Number", defaultSpan: 1 },
    { type: "date", badge: CALENDAR_SVG, labelFa: "تاریخ شمسی", labelEn: "Shamsi / Qamari Date", defaultSpan: 1 },
    { type: "select", badge: "▾", labelFa: "لیست انتخابی", labelEn: "Dropdown", defaultSpan: 1 },
    { type: "toggle", badge: "✓", labelFa: "بله / خیر", labelEn: "Yes / No", defaultSpan: 1 },
    { type: "lookup", badge: "⌕", labelFa: "جستجوی مقدار", labelEn: "Lookup", defaultSpan: 1 },
    { type: "role", badge: "@", labelFa: "انتخاب پست", labelEn: "Role Picker", defaultSpan: 1 },
    { type: "table", badge: "▦", labelFa: "جدول", labelEn: "Table", defaultSpan: 2 },
    { type: "file", badge: "⎘", labelFa: "پیوست فایل", labelEn: "File Attachment", defaultSpan: 2 },
    { type: "image", badge: "▣", labelFa: "تصویر", labelEn: "Image", defaultSpan: 1 },
    { type: "map", badge: "⌖", labelFa: "نقشه", labelEn: "Location Map", defaultSpan: 2 },
    { type: "section", badge: "§", labelFa: "بخش", labelEn: "Section Divider", defaultSpan: 2 },
    { type: "heading", badge: "H", labelFa: "عنوان", labelEn: "Heading", defaultSpan: 2 },
  ];

  const COLORS = [
    { id: "none", hex: "#ffffff", label: "پیش‌فرض" },
    { id: "blue", hex: "#2563eb", label: "آبی" },
    { id: "green", hex: "#059669", label: "سبز" },
    { id: "amber", hex: "#d97706", label: "کهربایی" },
    { id: "red", hex: "#dc2626", label: "قرمز" },
    { id: "violet", hex: "#7c3aed", label: "بنفش" },
  ];

  const state = {
    device: "desktop",
    dir: "rtl",
    font: "iransans",
    labelLang: "fa",
    selectedId: "f1",
    dragPayload: null,
    fields: [
      {
        id: "f1",
        type: "text",
        labelFa: "نام درخواست‌کننده",
        labelEn: "Requester Name",
        desc: "",
        span: 1,
        row: 1,
        col: 1,
        dir: "rtl",
        color: "none",
        printCode: "P-01",
        command: "",
        wfBox: "",
        required: true,
        editableReceiver: true,
        editableWorkflow: false,
        showInAlert: false,
      },
      {
        id: "f2",
        type: "date",
        labelFa: "تاریخ شروع",
        labelEn: "Start Date",
        desc: "",
        span: 1,
        row: 1,
        col: 2,
        dir: "rtl",
        calendar: "pe",
        color: "none",
        printCode: "P-02",
        command: "",
        wfBox: "",
        required: true,
        editableReceiver: true,
        editableWorkflow: true,
        showInAlert: false,
      },
      {
        id: "f3",
        type: "select",
        labelFa: "نوع مرخصی",
        labelEn: "Leave Type",
        desc: "استحقاقی، استعلاجی یا بدون حقوق",
        span: 1,
        row: 2,
        col: 1,
        dir: "rtl",
        color: "blue",
        printCode: "P-03",
        command: "",
        wfBox: "",
        required: false,
        editableReceiver: true,
        editableWorkflow: true,
        showInAlert: true,
      },
      {
        id: "f4",
        type: "text",
        labelFa: "جانشین پیشنهادی",
        labelEn: "Backup Person",
        desc: "",
        span: 1,
        row: 2,
        col: 2,
        dir: "rtl",
        color: "none",
        printCode: "",
        command: "",
        wfBox: "",
        required: false,
        editableReceiver: true,
        editableWorkflow: false,
        showInAlert: false,
      },
      {
        id: "f5",
        type: "textarea",
        labelFa: "توضیحات",
        labelEn: "Notes",
        desc: "",
        span: 2,
        row: 3,
        col: 1,
        dir: "rtl",
        color: "none",
        printCode: "",
        command: "",
        wfBox: "",
        required: false,
        editableReceiver: true,
        editableWorkflow: false,
        showInAlert: false,
      },
    ],
  };

  let idCounter = 6;
  let activeDateInput = null;
  let activeCalMode = "pe";
  let activeDateValue = new Date();
  let calAnchorDate = new Date();

  const el = {
    saveBtn: document.getElementById("saveBtn"),
    previewBtn: document.getElementById("previewBtn"),
    fontSelect: document.getElementById("fontSelect"),
    paletteSearch: document.getElementById("paletteSearch"),
    paletteList: document.getElementById("paletteList"),
    layoutHint: document.getElementById("layoutHint"),
    fieldCount: document.getElementById("fieldCount"),
    formSheet: document.getElementById("formSheet"),
    formGrid: document.getElementById("formGrid"),
    emptyState: document.getElementById("emptyState"),
    selectedTypeBadge: document.getElementById("selectedTypeBadge"),
    inspectorBody: document.getElementById("inspectorBody"),
    inspectorEmpty: document.getElementById("inspectorEmpty"),
    deleteFieldBtn: document.getElementById("deleteFieldBtn"),
    propLabel: document.getElementById("propLabel"),
    langToggleBtn: document.getElementById("langToggleBtn"),
    propDesc: document.getElementById("propDesc"),
    colorSwatches: document.getElementById("colorSwatches"),
    propOrder: document.getElementById("propOrder"),
    propPrintCode: document.getElementById("propPrintCode"),
    propCommand: document.getElementById("propCommand"),
    propWfBox: document.getElementById("propWfBox"),
    previewDialog: document.getElementById("previewDialog"),
    previewMetaTag: document.getElementById("previewMetaTag"),
    livePreviewForm: document.getElementById("livePreviewForm"),
    closePreviewBtn: document.getElementById("closePreviewBtn"),
    datePickerDialog: document.getElementById("datePickerDialog"),
    calShamsiTitle: document.getElementById("calShamsiTitle"),
    calQamariTitle: document.getElementById("calQamariTitle"),
    calPrevMonth: document.getElementById("calPrevMonth"),
    calNextMonth: document.getElementById("calNextMonth"),
    calTodayBtn: document.getElementById("calTodayBtn"),
    calCloseBtn: document.getElementById("calCloseBtn"),
    calGrid: document.getElementById("calGrid"),
    calSelectedSummary: document.getElementById("calSelectedSummary"),
  };

  function markDirty() {
    el.saveBtn.textContent = "ذخیره فرم";
    el.saveBtn.classList.remove("is-saved");
  }

  function markSaved() {
    el.saveBtn.textContent = "ذخیره شد ✓";
    el.saveBtn.classList.add("is-saved");
  }

  function getControllerMeta(type) {
    return CONTROLLERS.find((c) => c.type === type) || CONTROLLERS[0];
  }

  function getSelectedField() {
    return state.fields.find((f) => f.id === state.selectedId) || null;
  }

  function getFieldDisplayLabel(field) {
    if ((field.dir === "ltr" || state.labelLang === "en") && field.labelEn.trim()) {
      return field.labelEn;
    }
    return field.labelFa || field.labelEn || "بدون عنوان";
  }

  function getNextRow() {
    if (!state.fields.length) return 1;
    return Math.max(...state.fields.map((f) => f.row || 1)) + 1;
  }

  function compactAndSortFields() {
    const usedRows = [...new Set(state.fields.map((f) => f.row || 1))].sort((a, b) => a - b);
    const rowMap = new Map(usedRows.map((r, i) => [r, i + 1]));
    state.fields.forEach((f) => {
      f.row = rowMap.get(f.row || 1) || 1;
      f.col = f.span === 2 ? 1 : f.col === 2 ? 2 : 1;
    });
    state.fields.sort((a, b) => a.row - b.row || a.col - b.col);
  }

  function insertNewRowAt(rowNum) {
    state.fields.forEach((f) => {
      if ((f.row || 1) >= rowNum) f.row = (f.row || 1) + 1;
    });
  }

  function createField(type) {
    const meta = getControllerMeta(type);
    const id = `f${idCounter++}`;
    return {
      id,
      type,
      labelFa: meta.labelFa,
      labelEn: meta.labelEn,
      desc: "",
      span: meta.defaultSpan,
      row: getNextRow(),
      col: 1,
      dir: state.dir,
      calendar: type === "date" ? (state.dir === "ltr" ? "ge" : "pe") : undefined,
      color: "none",
      printCode: "",
      command: "",
      wfBox: "",
      required: false,
      editableReceiver: true,
      editableWorkflow: false,
      showInAlert: false,
    };
  }

  // Render Centered Flat Palette
  function renderPalette() {
    const query = el.paletteSearch.value.trim().toLowerCase();
    const filtered = CONTROLLERS.filter(
      (c) =>
        !query ||
        c.labelFa.toLowerCase().includes(query) ||
        c.labelEn.toLowerCase().includes(query)
    );

    el.paletteList.innerHTML = "";
    filtered.forEach((ctrl) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-item";
      btn.draggable = true;
      btn.innerHTML = `
        <span class="palette-icon">${ctrl.badge}</span>
        <span class="palette-label">${ctrl.labelFa}</span>
      `;
      btn.addEventListener("click", () => {
        const newField = createField(ctrl.type);
        state.fields.push(newField);
        state.selectedId = newField.id;
        markDirty();
        renderAll();
      });
      btn.addEventListener("dragstart", (e) => {
        state.dragPayload = { source: "palette", type: ctrl.type };
        e.dataTransfer.effectAllowed = "copy";
        e.dataTransfer.setData("text/plain", ctrl.type);
      });
      btn.addEventListener("dragend", clearDropIndicators);
      el.paletteList.appendChild(btn);
    });
  }

  function renderMockControl(field) {
    switch (field.type) {
      case "textarea":
        return `<div class="mock-textarea">متن چندخطی...</div>`;
      case "toggle":
        return `<div class="mock-toggle" aria-hidden="true"></div>`;
      case "table":
        return `<div class="mock-table"><span></span><span></span><span></span><span></span><span></span><span></span></div>`;
      case "file":
      case "image":
        return `<div class="mock-dropzone">فایل را اینجا رها کنید</div>`;
      case "map":
        return `<div class="mock-dropzone">انتخاب موقعیت روی نقشه</div>`;
      case "section":
        return `<div class="mock-section">جداکننده بخش</div>`;
      case "heading":
        return `<div class="mock-section">سرتیتر فرم</div>`;
      case "date": {
        const isGe = field.calendar === "ge";
        const dateHint = isGe ? "Select Date (Gregorian)" : "انتخاب تاریخ شمسی / قمری";
        return `<div class="mock-input is-date-trigger" data-action="open-date-sample"><span>${dateHint}</span><span>${CALENDAR_SVG}</span></div>`;
      }
      default: {
        const meta = getControllerMeta(field.type);
        return `<div class="mock-input"><span>${meta.badge}</span><span>▾</span></div>`;
      }
    }
  }

  // Render Canvas (Strict Max-2-Column Grid)
  function renderCanvas() {
    el.formSheet.classList.toggle("is-desktop", state.device === "desktop");
    el.formSheet.classList.toggle("is-mobile", state.device === "mobile");

    el.layoutHint.textContent =
      state.device === "desktop"
        ? "چیدمان دسکتاپ: حداکثر ۲ ستون در هر ردیف"
        : "چیدمان موبایل: ۱ ستون (تمام‌عرض)";
    el.fieldCount.textContent = `${state.fields.length} فیلد`;

    el.emptyState.hidden = state.fields.length > 0;
    el.formGrid.innerHTML = "";

    compactAndSortFields();
    state.fields.forEach((field, idx) => {
      const card = document.createElement("div");
      card.className = `field-card span-${field.span}`;
      if (state.device === "desktop") {
        card.style.gridRow = String(field.row);
        card.style.gridColumn = field.span === 2 ? "1 / -1" : `${field.col} / span 1`;
      }
      if (field.id === state.selectedId) card.classList.add("is-selected");
      card.dataset.id = field.id;
      card.dataset.color = field.color;
      card.dir = field.dir;
      card.draggable = true;
      card.setAttribute("role", "listitem");

      // Exact requested button label:
      // When full width (span === 2) -> show "1/2" (click to shrink to half)
      // When half width (span === 1) -> show "1/1" (click to expand to full)
      const nextSpanLabel = field.span === 2 ? "1/2" : "1/1";
      const dirLabel = field.dir.toUpperCase();
      const nextCalLabel = field.calendar === "ge" ? "Fa" : "Ge";
      const calBtnHtml =
        field.type === "date"
          ? `<button type="button" class="mini-pill-btn" data-action="toggle-cal" title="تغییر تقویم (Ge میلادی / Fa شمسی)">${nextCalLabel}</button>`
          : "";

      card.innerHTML = `
        <button type="button" class="card-close-btn" data-action="delete" title="حذف فیلد">✕</button>
        <div class="field-card-head">
          <div class="field-card-title">
            <span class="drag-grip" title="جابجایی">⋮⋮</span>
            <span>${escapeHtml(getFieldDisplayLabel(field))}</span>
            ${field.required ? '<span class="req-star">*</span>' : ""}
          </div>
        </div>
        ${renderMockControl(field)}
        ${field.desc ? `<div class="field-helper">${escapeHtml(field.desc)}</div>` : ""}
        <div class="field-card-footer">
          ${calBtnHtml}
          <button type="button" class="mini-pill-btn" data-action="toggle-dir" title="تغییر جهت فیلد (RTL / LTR)">${dirLabel}</button>
          <button type="button" class="mini-pill-btn" data-action="toggle-span" title="تغییر عرض فیلد">${nextSpanLabel}</button>
        </div>
      `;

      card.addEventListener("click", (e) => {
        const actionBtn = e.target.closest("[data-action]");
        if (actionBtn) {
          e.stopPropagation();
          const action = actionBtn.dataset.action;
          if (action === "toggle-span") {
            if (field.span === 1) {
              // Expanding to full width: move any sibling on the same row down
              const hasSibling = state.fields.some((f) => f.id !== field.id && f.row === field.row);
              if (hasSibling) {
                insertNewRowAt(field.row + 1);
                state.fields.forEach((f) => {
                  if (f.id !== field.id && f.row === field.row) {
                    f.row = field.row + 1;
                    f.col = 1;
                  }
                });
              }
              field.span = 2;
              field.col = 1;
            } else {
              field.span = 1;
              field.col = 1;
            }
            state.selectedId = field.id;
            markDirty();
            renderAll();
          } else if (action === "toggle-dir") {
            field.dir = field.dir === "rtl" ? "ltr" : "rtl";
            state.selectedId = field.id;
            markDirty();
            renderAll();
          } else if (action === "toggle-cal") {
            field.calendar = field.calendar === "ge" ? "pe" : "ge";
            state.selectedId = field.id;
            markDirty();
            renderAll();
          } else if (action === "delete") {
            deleteField(field.id);
          } else if (action === "open-date-sample") {
            openDatePicker(null, field.calendar || "pe");
          }
          return;
        }
        state.selectedId = field.id;
        renderAll();
      });

      card.addEventListener("dragstart", (e) => {
        state.dragPayload = { source: "canvas", id: field.id, index: idx };
        card.classList.add("is-dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", field.id);
      });

      card.addEventListener("dragend", () => {
        card.classList.remove("is-dragging");
        clearDropIndicators();
        state.dragPayload = null;
      });

      card.addEventListener("dragover", (e) => {
        e.preventDefault();
        clearDropIndicators();
        const isBefore = computeDropIsBefore(card, field, e);
        if (field.span === 1 && state.device === "desktop") {
          card.classList.add(isBefore ? "drop-start" : "drop-end");
        } else {
          card.classList.add(isBefore ? "drop-before" : "drop-after");
        }
      });

      card.addEventListener("drop", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const insertBefore = computeDropIsBefore(card, field, e);
        handleDropAtIndex(idx, insertBefore);
        clearDropIndicators();
      });

      el.formGrid.appendChild(card);
    });
  }

  function computeDropIsBefore(card, field, e) {
    const rect = card.getBoundingClientRect();
    if (field.span === 1 && state.device === "desktop") {
      const isRightHalf = e.clientX > rect.left + rect.width / 2;
      return state.dir === "rtl" ? isRightHalf : !isRightHalf;
    }
    return e.clientY < rect.top + rect.height / 2;
  }

  function clearDropIndicators() {
    document
      .querySelectorAll(".field-card.drop-before, .field-card.drop-after, .field-card.drop-start, .field-card.drop-end")
      .forEach((n) => n.classList.remove("drop-before", "drop-after", "drop-start", "drop-end"));
  }

  function handleDropAtIndex(targetIdx, insertBefore) {
    const payload = state.dragPayload;
    if (!payload) return;
    const target = state.fields[targetIdx];
    if (!target) return;

    if (payload.source === "palette") {
      const newField = createField(payload.type);
      if (newField.span === 1 && target.span === 1) {
        const sibling = state.fields.find((f) => f.id !== target.id && f.row === target.row);
        if (!sibling) {
          newField.row = target.row;
          newField.col = target.col === 1 ? 2 : 1;
        } else {
          const r = insertBefore ? target.row : target.row + 1;
          insertNewRowAt(r);
          newField.row = r;
          newField.col = 1;
        }
      } else {
        const r = insertBefore ? target.row : target.row + 1;
        insertNewRowAt(r);
        newField.row = r;
        newField.col = 1;
      }
      state.fields.push(newField);
      state.selectedId = newField.id;
      markDirty();
      renderAll();
    } else if (payload.source === "canvas") {
      const moved = state.fields.find((f) => f.id === payload.id);
      if (!moved || moved.id === target.id) return;

      if (moved.span === 1 && target.span === 1) {
        // Swap positions cleanly between any two half-width cards
        const oldRow = moved.row;
        const oldCol = moved.col;
        moved.row = target.row;
        moved.col = target.col;
        target.row = oldRow;
        target.col = oldCol;
      } else {
        const r = insertBefore ? target.row : target.row + 1;
        insertNewRowAt(r);
        moved.row = r;
        moved.col = 1;
      }
      state.selectedId = moved.id;
      markDirty();
      renderAll();
    }
    state.dragPayload = null;
  }

  function deleteField(id) {
    const idx = state.fields.findIndex((f) => f.id === id);
    if (idx === -1) return;
    state.fields.splice(idx, 1);
    if (state.selectedId === id) {
      state.selectedId = state.fields[idx]?.id || state.fields[idx - 1]?.id || null;
    }
    markDirty();
    renderAll();
  }

  // Render Unified Inspector
  function renderInspector() {
    const field = getSelectedField();
    if (!field) {
      el.inspectorBody.hidden = true;
      el.inspectorEmpty.hidden = false;
      el.deleteFieldBtn.disabled = true;
      el.selectedTypeBadge.textContent = "—";
      return;
    }

    el.inspectorBody.hidden = false;
    el.inspectorEmpty.hidden = true;
    el.deleteFieldBtn.disabled = false;

    const meta = getControllerMeta(field.type);
    el.selectedTypeBadge.textContent = meta.labelFa;

    el.langToggleBtn.textContent = state.labelLang.toUpperCase();
    el.propLabel.value = state.labelLang === "fa" ? field.labelFa : field.labelEn;
    el.propDesc.value = field.desc;

    document.querySelectorAll(".span-btn").forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.span) === field.span);
    });

    el.colorSwatches.innerHTML = "";
    COLORS.forEach((c) => {
      const sw = document.createElement("button");
      sw.type = "button";
      sw.className = "swatch";
      if (field.color === c.id) sw.classList.add("is-active");
      sw.style.background = c.hex;
      sw.title = c.label;
      sw.setAttribute("aria-label", c.label);
      sw.addEventListener("click", () => {
        field.color = c.id;
        markDirty();
        renderAll();
      });
      el.colorSwatches.appendChild(sw);
    });

    const orderNum = (state.fields.findIndex((f) => f.id === field.id) + 1) * 10;
    el.propOrder.value = `${orderNum} · خودکار`;
    el.propPrintCode.value = field.printCode;
    el.propCommand.value = field.command;
    el.propWfBox.value = field.wfBox;

    document.querySelectorAll("[data-flag]").forEach((cb) => {
      cb.checked = Boolean(field[cb.dataset.flag]);
    });
  }

  // Render Live Preview Form
  function renderLivePreview(previewDevice) {
    const devLabel = previewDevice === "desktop" ? "دسکتاپ" : "موبایل";
    el.previewMetaTag.textContent = `${devLabel} · ${state.dir.toUpperCase()}`;

    el.livePreviewForm.className = `preview-sheet is-${previewDevice}`;
    el.livePreviewForm.innerHTML = "";

    state.fields.forEach((field) => {
      const wrap = document.createElement("div");
      wrap.className = `pv-field span-${field.span}`;
      wrap.dir = field.dir;
      const label = escapeHtml(getFieldDisplayLabel(field));
      const req = field.required ? '<span class="req-star">*</span>' : "";

      let controlHtml = "";
      switch (field.type) {
        case "textarea":
          controlHtml = `<textarea class="pv-textarea" rows="3" placeholder="${label}..."></textarea>`;
          break;
        case "date": {
          const isGe = field.calendar === "ge";
          const ph = isGe ? "Select Date (Gregorian)..." : "انتخاب تاریخ شمسی / قمری...";
          controlHtml = `
            <div class="pv-date-wrap">
              <input type="text" readonly class="pv-input pv-date-input" placeholder="${ph}" />
              <span class="pv-date-icon">${CALENDAR_SVG}</span>
            </div>`;
          break;
        }
        case "select":
          controlHtml = `
            <select class="pv-select">
              <option value="">انتخاب کنید...</option>
              <option>گزینه ۱</option>
              <option>گزینه ۲</option>
              <option>گزینه ۳</option>
            </select>`;
          break;
        case "toggle":
          controlHtml = `<label class="check-item"><input type="checkbox" /> <span>بله</span></label>`;
          break;
        case "number":
          controlHtml = `<input type="number" class="pv-input" placeholder="0" />`;
          break;
        case "file":
        case "image":
          controlHtml = `<input type="file" class="pv-input" />`;
          break;
        case "section":
          controlHtml = `<hr style="border:0;border-top:2px solid var(--border-strong);width:100%;margin:4px 0;" />`;
          break;
        case "heading":
          controlHtml = `<h3 style="margin:0;font-size:16px;">${label}</h3>`;
          break;
        default:
          controlHtml = `<input type="text" class="pv-input" placeholder="${label}..." />`;
      }

      wrap.innerHTML =
        field.type === "heading"
          ? controlHtml
          : `
          <label class="pv-label">${label} ${req}</label>
          ${controlHtml}
          ${field.desc ? `<span class="pv-helper">${escapeHtml(field.desc)}</span>` : ""}
        `;

      const dateInput = wrap.querySelector(".pv-date-input");
      if (dateInput) {
        dateInput.addEventListener("click", () => openDatePicker(dateInput, field.calendar || "pe"));
      }

      el.livePreviewForm.appendChild(wrap);
    });
  }

  // Shamsi + Qamari Calendar Helpers (using built-in Intl Calendars)
  const fmtShamsiParts = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  });
  const fmtShamsiMonthYear = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    month: "long",
    year: "numeric",
  });
  const fmtShamsiFull = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  const fmtQamariDay = new Intl.DateTimeFormat("ar-SA-u-ca-islamic-umalqura", {
    day: "numeric",
  });
  const fmtQamariMonthYear = new Intl.DateTimeFormat("fa-IR-u-ca-islamic-umalqura", {
    month: "long",
    year: "numeric",
  });
  const fmtQamariFull = new Intl.DateTimeFormat("fa-IR-u-ca-islamic-umalqura", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  function toLatinDigits(str) {
    return str.replace(/[۰-۹٠-٩]/g, (d) =>
      "۰۱۲۳۴۵۶۷۸۹".includes(d) ? "۰۱۲۳۴۵۶۷۸۹".indexOf(d) : "٠١٢٣٤٥٦٧٨٩".indexOf(d)
    );
  }

  function getShamsiParts(date) {
    const parts = fmtShamsiParts.formatToParts(date);
    const get = (t) => Number(toLatinDigits(parts.find((p) => p.type === t)?.value || "0"));
    return { year: get("year"), month: get("month"), day: get("day") };
  }

  function sameDay(a, b) {
    return (
      a.getFullYear() === b.getFullYear() &&
      a.getMonth() === b.getMonth() &&
      a.getDate() === b.getDate()
    );
  }

  function getShamsiMonthDays(anchorDate) {
    const target = getShamsiParts(anchorDate);
    let cursor = new Date(anchorDate);
    cursor.setHours(12, 0, 0, 0);
    // Walk back to Shamsi day 1
    while (getShamsiParts(cursor).day > 1) {
      cursor.setDate(cursor.getDate() - 1);
    }
    const days = [];
    while (true) {
      const p = getShamsiParts(cursor);
      if (p.month !== target.month || p.year !== target.year) break;
      days.push(new Date(cursor));
      cursor.setDate(cursor.getDate() + 1);
    }
    return days;
  }

  const fmtGregorianMonthYear = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  });
  const fmtGregorianFull = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  function getGregorianMonthDays(anchorDate) {
    const year = anchorDate.getFullYear();
    const month = anchorDate.getMonth();
    const count = new Date(year, month + 1, 0).getDate();
    const days = [];
    for (let day = 1; day <= count; day++) {
      days.push(new Date(year, month, day, 12, 0, 0, 0));
    }
    return days;
  }

  function renderDatePicker() {
    const weekdaysEl = el.datePickerDialog.querySelector(".date-weekdays");
    const isGe = activeCalMode === "ge";
    el.datePickerDialog.dir = isGe ? "ltr" : "rtl";

    if (isGe) {
      const days = getGregorianMonthDays(calAnchorDate);
      const first = days[0];
      el.calShamsiTitle.textContent = fmtGregorianMonthYear.format(first);
      el.calQamariTitle.textContent = "Gregorian Calendar (میلادی)";
      el.calTodayBtn.textContent = "Today";
      weekdaysEl.innerHTML = "<span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>";

      const offset = first.getDay();
      el.calGrid.innerHTML = "";
      for (let i = 0; i < offset; i++) {
        const empty = document.createElement("div");
        empty.className = "date-cell is-empty";
        el.calGrid.appendChild(empty);
      }

      const today = new Date();
      days.forEach((d) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "date-cell";
        if (sameDay(d, today)) btn.classList.add("is-today");
        if (sameDay(d, activeDateValue)) btn.classList.add("is-selected");
        btn.innerHTML = `<span class="shamsi-day">${d.getDate()}</span>`;
        btn.addEventListener("click", () => {
          activeDateValue = new Date(d);
          const geStr = fmtGregorianFull.format(d);
          el.calSelectedSummary.textContent = `Selected: ${geStr} (Double-click to confirm)`;
          renderDatePicker();
        });
        btn.addEventListener("dblclick", () => {
          activeDateValue = new Date(d);
          const geStr = fmtGregorianFull.format(d);
          el.calSelectedSummary.textContent = `Selected: ${geStr}`;
          if (activeDateInput) activeDateInput.value = geStr;
          el.datePickerDialog.close();
        });
        el.calGrid.appendChild(btn);
      });
      return;
    }

    el.calTodayBtn.textContent = "امروز";
    weekdaysEl.innerHTML = "<span>ش</span><span>ی</span><span>د</span><span>س</span><span>چ</span><span>پ</span><span>ج</span>";

    const days = getShamsiMonthDays(calAnchorDate);
    const first = days[0];
    const last = days[days.length - 1];

    el.calShamsiTitle.textContent = fmtShamsiMonthYear.format(first);
    const qStart = fmtQamariMonthYear.format(first);
    const qEnd = fmtQamariMonthYear.format(last);
    el.calQamariTitle.textContent =
      qStart === qEnd ? `${qStart} هـ.ق` : `${qStart} / ${qEnd} هـ.ق`;

    // Saturday = 0 in Persian week (JS getDay(): Sat=6, Sun=0..Fri=5)
    const offset = (first.getDay() + 1) % 7;
    el.calGrid.innerHTML = "";

    for (let i = 0; i < offset; i++) {
      const empty = document.createElement("div");
      empty.className = "date-cell is-empty";
      el.calGrid.appendChild(empty);
    }

    const today = new Date();
    days.forEach((d) => {
      const s = getShamsiParts(d);
      const qDay = fmtQamariDay.format(d);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "date-cell";
      if (sameDay(d, today)) btn.classList.add("is-today");
      if (sameDay(d, activeDateValue)) btn.classList.add("is-selected");

      btn.innerHTML = `
        <span class="shamsi-day">${s.day.toLocaleString("fa-IR")}</span>
        <span class="qamari-day">${qDay}</span>
      `;
      btn.addEventListener("click", () => {
        activeDateValue = new Date(d);
        const shamsiStr = fmtShamsiFull.format(d);
        const qamariStr = fmtQamariFull.format(d);
        el.calSelectedSummary.textContent = `شمسی: ${shamsiStr}  |  قمری: ${qamariStr} (برای انتخاب دابل‌کلیک کنید)`;
        renderDatePicker();
      });
      btn.addEventListener("dblclick", () => {
        activeDateValue = new Date(d);
        const shamsiStr = fmtShamsiFull.format(d);
        const qamariStr = fmtQamariFull.format(d);
        el.calSelectedSummary.textContent = `شمسی: ${shamsiStr}  |  قمری: ${qamariStr}`;
        if (activeDateInput) {
          activeDateInput.value = `${shamsiStr} (${qamariStr})`;
        }
        el.datePickerDialog.close();
      });
      el.calGrid.appendChild(btn);
    });
  }

  function openDatePicker(inputEl, calMode = "pe") {
    activeDateInput = inputEl;
    activeCalMode = calMode === "ge" ? "ge" : "pe";
    calAnchorDate = new Date(activeDateValue);
    renderDatePicker();
    el.datePickerDialog.showModal();
  }

  function shiftShamsiMonth(delta) {
    if (activeCalMode === "ge") {
      calAnchorDate = new Date(calAnchorDate.getFullYear(), calAnchorDate.getMonth() + delta, 1, 12, 0, 0, 0);
      renderDatePicker();
      return;
    }
    const days = getShamsiMonthDays(calAnchorDate);
    if (delta > 0) {
      const next = new Date(days[days.length - 1]);
      next.setDate(next.getDate() + 1);
      calAnchorDate = next;
    } else {
      const prev = new Date(days[0]);
      prev.setDate(prev.getDate() - 1);
      calAnchorDate = prev;
    }
    renderDatePicker();
  }

  function renderAll() {
    renderCanvas();
    renderInspector();
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function bindEvents() {
    el.saveBtn.addEventListener("click", markSaved);
    el.paletteSearch.addEventListener("input", renderPalette);

    el.formGrid.addEventListener("dragover", (e) => e.preventDefault());
    el.formGrid.addEventListener("drop", (e) => {
      e.preventDefault();
      clearDropIndicators();
      const payload = state.dragPayload;
      if (!payload) return;

      const gridRect = el.formGrid.getBoundingClientRect();
      const isRightHalf = e.clientX > gridRect.left + gridRect.width / 2;
      const targetCol =
        state.device === "desktop"
          ? state.dir === "rtl"
            ? isRightHalf
              ? 1
              : 2
            : isRightHalf
              ? 2
              : 1
          : 1;

      // Find card in the same horizontal row (matching Y)
      const cards = Array.from(el.formGrid.querySelectorAll(".field-card"));
      const rowCardEl = cards.find((c) => {
        const r = c.getBoundingClientRect();
        return e.clientY >= r.top && e.clientY <= r.bottom;
      });
      const rowCard = rowCardEl ? state.fields.find((f) => f.id === rowCardEl.dataset.id) : null;

      if (payload.source === "palette") {
        const newField = createField(payload.type);
        if (rowCard && rowCard.span === 1 && newField.span === 1) {
          const occupied = state.fields.some((f) => f.row === rowCard.row && f.col === targetCol);
          if (!occupied) {
            newField.row = rowCard.row;
            newField.col = targetCol;
          } else {
            insertNewRowAt(rowCard.row + 1);
            newField.row = rowCard.row + 1;
            newField.col = targetCol;
          }
        }
        state.fields.push(newField);
        state.selectedId = newField.id;
        state.dragPayload = null;
        markDirty();
        renderAll();
        return;
      }

      if (payload.source === "canvas") {
        const moved = state.fields.find((f) => f.id === payload.id);
        if (!moved) return;

        if (rowCard && rowCard.span === 1) {
          const occupant = state.fields.find((f) => f.row === rowCard.row && f.col === targetCol);
          if (!occupant) {
            // Empty column in this row -> auto-shrink to half-width if needed and place into (rowCard.row, targetCol)
            moved.span = 1;
            moved.row = rowCard.row;
            moved.col = targetCol;
          } else if (occupant.id !== moved.id && moved.span === 1) {
            // Swap with occupant
            const oldR = moved.row;
            const oldC = moved.col;
            moved.row = occupant.row;
            moved.col = occupant.col;
            occupant.row = oldR;
            occupant.col = oldC;
          } else if (occupant.id !== moved.id) {
            insertNewRowAt(rowCard.row + 1);
            moved.row = rowCard.row + 1;
            moved.col = 1;
          }
          state.selectedId = moved.id;
          state.dragPayload = null;
          markDirty();
          renderAll();
          return;
        }

        // Dropped below all cards or in empty space next to a full-width card
        moved.row = getNextRow();
        moved.col = moved.span === 2 ? 1 : targetCol;
        state.selectedId = moved.id;
        state.dragPayload = null;
        markDirty();
        renderAll();
      }
    });

    document.querySelectorAll(".topbar [data-device]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.device = btn.dataset.device;
        document.body.dataset.device = state.device;
        document
          .querySelectorAll(".topbar [data-device]")
          .forEach((b) => b.classList.toggle("is-active", b === btn));
        renderCanvas();
      });
    });

    el.fontSelect.addEventListener("change", () => {
      state.font = el.fontSelect.value;
      document.body.dataset.font = state.font;
    });

    el.langToggleBtn.addEventListener("click", () => {
      state.labelLang = state.labelLang === "fa" ? "en" : "fa";
      renderAll();
    });

    el.propLabel.addEventListener("input", () => {
      const f = getSelectedField();
      if (!f) return;
      if (state.labelLang === "fa") f.labelFa = el.propLabel.value;
      else f.labelEn = el.propLabel.value;
      markDirty();
      renderCanvas();
    });

    el.propDesc.addEventListener("input", () => {
      const f = getSelectedField();
      if (!f) return;
      f.desc = el.propDesc.value;
      markDirty();
      renderCanvas();
    });

    document.querySelectorAll(".span-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = getSelectedField();
        if (!f) return;
        f.span = Number(btn.dataset.span);
        markDirty();
        renderAll();
      });
    });

    el.propPrintCode.addEventListener("input", () => {
      const f = getSelectedField();
      if (f) {
        f.printCode = el.propPrintCode.value;
        markDirty();
      }
    });

    el.propCommand.addEventListener("change", () => {
      const f = getSelectedField();
      if (f) {
        f.command = el.propCommand.value;
        markDirty();
      }
    });

    el.propWfBox.addEventListener("input", () => {
      const f = getSelectedField();
      if (f) {
        f.wfBox = el.propWfBox.value;
        markDirty();
      }
    });

    document.querySelectorAll("[data-flag]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const f = getSelectedField();
        if (!f) return;
        f[cb.dataset.flag] = cb.checked;
        markDirty();
        renderCanvas();
      });
    });

    el.deleteFieldBtn.addEventListener("click", () => {
      if (state.selectedId) deleteField(state.selectedId);
    });

    // Live Preview Modal
    let pvDevice = state.device;
    el.previewBtn.addEventListener("click", () => {
      pvDevice = state.device;
      document
        .querySelectorAll("[data-pv-device]")
        .forEach((b) => b.classList.toggle("is-active", b.dataset.pvDevice === pvDevice));
      renderLivePreview(pvDevice);
      el.previewDialog.showModal();
    });

    document.querySelectorAll("[data-pv-device]").forEach((btn) => {
      btn.addEventListener("click", () => {
        pvDevice = btn.dataset.pvDevice;
        document
          .querySelectorAll("[data-pv-device]")
          .forEach((b) => b.classList.toggle("is-active", b === btn));
        renderLivePreview(pvDevice);
      });
    });

    el.closePreviewBtn.addEventListener("click", () => el.previewDialog.close());
    el.previewDialog.addEventListener("click", (e) => {
      if (e.target === el.previewDialog) el.previewDialog.close();
    });

    // Date Picker Modal Events
    el.calPrevMonth.addEventListener("click", () => shiftShamsiMonth(-1));
    el.calNextMonth.addEventListener("click", () => shiftShamsiMonth(1));
    el.calTodayBtn.addEventListener("click", () => {
      calAnchorDate = new Date();
      renderDatePicker();
    });
    el.calCloseBtn.addEventListener("click", () => el.datePickerDialog.close());
    el.datePickerDialog.addEventListener("click", (e) => {
      if (e.target === el.datePickerDialog) el.datePickerDialog.close();
    });
  }

  renderPalette();
  renderAll();
  bindEvents();
})();
