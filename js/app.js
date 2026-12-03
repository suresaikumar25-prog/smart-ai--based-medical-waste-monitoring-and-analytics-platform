(function () {
  "use strict";

  const state = {
    report: null,
    selectedId: null,
    hoveredId: null,
    viewMode: "traced", // "traced" | "interactive" | "original"
    zoom: 1,
    minConfidence: 0,
    streamFilter: "ALL",
    searchQuery: "",
    activeTab: "overview", // "overview" | "probabilities" | "protocol" | "ppe" | "material"
    sortKey: "id",
    sortDir: "asc",
    backdropImage: null,
    backdropSource: "schematic",
    sourceLabel: "sample-detection.json"
  };

  const dom = {};

  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatPct(conf) {
    return `${(Number(conf || 0) * 100).toFixed(1)}%`;
  }

  function riskSolidClass(risk) {
    const r = String(risk || "").toLowerCase();
    if (r === "critical") return "pill-risk-critical";
    if (r === "high") return "pill-risk-high";
    return "pill-risk-low";
  }

  function riskSoftClass(risk) {
    const r = String(risk || "").toLowerCase();
    if (r === "critical") return "pill-soft-critical";
    if (r === "high") return "pill-soft-high";
    return "pill-soft-low";
  }

  function showToast(msg) {
    dom.toastEl.textContent = msg;
    dom.toastEl.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      dom.toastEl.hidden = true;
    }, 3200);
  }

  function getFilteredDetections() {
    if (!state.report || !Array.isArray(state.report.detections)) return [];
    const q = state.searchQuery.trim().toLowerCase();
    return state.report.detections.filter((d) => {
      if (d.confidence < state.minConfidence) return false;
      if (state.streamFilter !== "ALL" && d.category !== state.streamFilter) return false;
      if (q) {
        const hay = `${d.id} ${d.label} ${d.category} ${d.colorBin} ${d.riskLevel} ${d.disposalMethod}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function getSortedDetections(items) {
    const copy = items.slice();
    const dir = state.sortDir === "asc" ? 1 : -1;
    copy.sort((a, b) => {
      const k = state.sortKey;
      const va = a[k];
      const vb = b[k];
      if (typeof va === "number" && typeof vb === "number") {
        return (va - vb) * dir;
      }
      return String(va).localeCompare(String(vb)) * dir;
    });
    return copy;
  }

  function getSelectedDetection() {
    if (!state.report || !Array.isArray(state.report.detections)) return null;
    if (state.selectedId != null) {
      const found = state.report.detections.find((d) => d.id === state.selectedId);
      if (found) return found;
    }
    return state.report.detections[0] || null;
  }

  function selectByOffset(delta) {
    const list = getFilteredDetections();
    if (list.length === 0) return;
    const idx = list.findIndex((d) => d.id === state.selectedId);
    const nextIdx = idx === -1 ? 0 : (idx + delta + list.length) % list.length;
    state.selectedId = list[nextIdx].id;
    renderSelectionSync();
  }

  function loadReport(reportData, labelName) {
    state.report = reportData;
    state.selectedId = reportData.detections?.[0]?.id ?? null;
    state.hoveredId = null;
    state.streamFilter = "ALL";
    if (labelName) {
      state.sourceLabel = labelName;
    }
    tryLoadPayloadImage(reportData.annotatedImage);
    renderAll();
  }

  function tryLoadPayloadImage(src) {
    if (typeof src === "string" && src.startsWith("data:image/")) {
      const img = new Image();
      img.onload = function () {
        state.backdropImage = img;
        state.backdropSource = "payload";
        renderCanvas();
        updateCanvasNotice();
      };
      img.onerror = function () {
        state.backdropImage = null;
        state.backdropSource = "schematic";
        renderCanvas();
        updateCanvasNotice();
      };
      img.src = src;
    } else {
      state.backdropImage = null;
      state.backdropSource = "schematic";
    }
  }

  function renderTopHeader() {
    const r = state.report;
    const ts = String(r.timestamp || "—").replace(" ", " • ");
    dom.timestampText.textContent = ts;
    dom.notifBadge.textContent = String(r.itemsCount ?? r.detections.length);
    dom.runtimePill.textContent = `${String(r.runtime || "cpu").toUpperCase()} Runtime`;
    dom.intakeFileLabel.textContent = state.sourceLabel;

    const critCount = (r.detections || []).filter((d) => d.riskLevel === "Critical").length;
    dom.intakeAlertState.textContent = critCount > 0 ? `${critCount} Critical Alert(s)` : "Verified";
  }

  function updateCanvasNotice() {
    if (state.backdropSource === "upload") {
      dom.canvasNoticeText.textContent = "Overlaying traced specimens on uploaded frame image.";
    } else if (state.backdropSource === "payload") {
      dom.canvasNoticeText.textContent = "Rendering payload annotatedImage with interactive hit-testing.";
    } else {
      dom.canvasNoticeText.textContent =
        "Showing 1200×1600 clinical coordinate frame (source base64 was truncated). Upload a frame image anytime.";
    }
  }

  function renderScannerMeta() {
    const r = state.report;
    const sel = getSelectedDetection();
    const count = r.itemsCount ?? r.detections.length;
    dom.frameTracedTop.textContent = `${count} Specimen(s)`;
    dom.frameTracedBottom.textContent = `${count} Specimen(s)`;
    dom.frameDimText.textContent = `${r.imageDimensions?.width || 1200}×${r.imageDimensions?.height || 1600} px`;
    dom.frameModelText.textContent = r.modelUsed || "MEDjestic-ViT-B16";
    dom.frameCertaintyText.textContent = sel ? formatPct(sel.confidence) : formatPct(r.confidence);
  }

  function applyZoom() {
    const canvas = dom.detectionCanvas;
    if (state.zoom === 1) {
      canvas.style.width = "";
      canvas.style.maxHeight = "500px";
    } else {
      canvas.style.maxHeight = "none";
      canvas.style.width = `${Math.round(460 * state.zoom)}px`;
    }
    dom.zoomLabel.textContent = `${state.zoom}x`;
  }

  function renderCanvas() {
    const r = state.report;
    const canvas = dom.detectionCanvas;
    const ctx = canvas.getContext("2d");
    const w = r.imageDimensions?.width || 1200;
    const h = r.imageDimensions?.height || 1600;

    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    ctx.clearRect(0, 0, w, h);

    if (state.backdropImage) {
      ctx.drawImage(state.backdropImage, 0, 0, w, h);
    } else {
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#101a2e");
      grad.addColorStop(1, "#090f1c");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(148, 163, 184, 0.1)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += 100) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += 100) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      ctx.fillStyle = "rgba(148, 163, 184, 0.45)";
      ctx.font = "600 18px ui-monospace, SFMono-Regular, Menlo, monospace";
      for (let x = 200; x < w; x += 200) {
        ctx.fillText(`${x}`, x + 6, 24);
      }
      for (let y = 200; y < h; y += 200) {
        ctx.fillText(`${y}`, 10, y - 6);
      }
    }

    if (state.viewMode === "original") {
      return;
    }

    const filtered = getFilteredDetections();
    const ordered = filtered.slice().sort((a, b) => {
      const score = (item) =>
        item.id === state.selectedId ? 3 : item.id === state.hoveredId ? 2 : 1;
      return score(a) - score(b);
    });

    for (const item of ordered) {
      const [x1, y1, x2, y2] = item.box;
      const bw = Math.max(10, x2 - x1);
      const bh = Math.max(10, y2 - y1);
      const isSelected = item.id === state.selectedId;
      const isHovered = item.id === state.hoveredId;

      // In Interactive mode, emphasize selected/hovered box cleanly and dim others
      if (state.viewMode === "interactive" && !isSelected && !isHovered) {
        ctx.save();
        ctx.globalAlpha = 0.28;
      } else {
        ctx.save();
      }

      const boxColor = isSelected ? "#FACC15" : item.color || "#3B82F6";

      ctx.fillStyle = boxColor + (isSelected ? "33" : isHovered ? "24" : "14");
      ctx.fillRect(x1, y1, bw, bh);

      ctx.strokeStyle = boxColor;
      ctx.lineWidth = isSelected ? 6 : isHovered ? 4 : 3;
      if (item.confidence < 0.5 && !isSelected) {
        ctx.setLineDash([8, 6]);
      }
      ctx.strokeRect(x1, y1, bw, bh);
      ctx.setLineDash([]);

      const showTag = state.viewMode === "traced" || isSelected || isHovered;
      if (showTag) {
        const tag = isSelected
          ? `★ SELECTED · #${item.track_id} ${item.label} ${Math.round(item.confidence * 100)}%`
          : `#${item.track_id} ${item.label} ${Math.round(item.confidence * 100)}%`;

        ctx.font = isSelected
          ? "700 22px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
          : "600 18px -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif";

        const tw = ctx.measureText(tag).width;
        const padX = 10;
        const pillH = isSelected ? 32 : 26;
        const pillW = tw + padX * 2;
        const lx = Math.min(Math.max(4, x1), Math.max(4, w - pillW - 4));
        let ly = y1 - pillH - 4;
        if (ly < 4) ly = Math.min(y1 + 6, h - pillH - 4);

        ctx.fillStyle = isSelected ? "#FACC15" : boxColor;
        ctx.beginPath();
        ctx.roundRect(lx, ly, pillW, pillH, 6);
        ctx.fill();

        ctx.fillStyle = isSelected || boxColor === "#EAB308" ? "#0f172a" : "#ffffff";
        ctx.fillText(tag, lx + padX, ly + pillH - 8);
      }

      ctx.restore();
    }
  }

  function renderDonutAndBatch() {
    const dets = state.report.detections || [];
    const total = Math.max(1, dets.length);

    const streamPalette = {
      "Sharps Waste": "#f59e0b",
      "Biohazard Waste": "#ef4444",
      "Infectious Waste": "#ef4444",
      "Recyclable Waste": "#3b82f6",
      "General Waste": "#64748b"
    };

    const counts = {};
    dets.forEach((d) => {
      counts[d.category] = (counts[d.category] || 0) + 1;
    });

    const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    dom.donutTotalNum.textContent = String(dets.length);
    dom.streamSubtitle.textContent = `Aggregate batch composition across ${dets.length} traced items`;

    // Build SVG Donut
    const r = 54;
    const cx = 75;
    const cy = 75;
    const circ = 2 * Math.PI * r;
    const gap = entries.length > 1 ? 4 : 0;
    let offset = 0;

    const arcs = entries
      .map(([cat, count]) => {
        const frac = count / total;
        const segLen = Math.max(0, frac * circ - gap);
        const color = streamPalette[cat] || "#2563eb";
        const svgArc = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="18" stroke-dasharray="${segLen.toFixed(2)} ${(circ - segLen).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 ${cx} ${cy})" stroke-linecap="butt" />`;
        offset += frac * circ;
        return svgArc;
      })
      .join("");

    dom.donutSvg.innerHTML =
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#f1f5f9" stroke-width="18" />` + arcs;

    dom.streamLegendList.innerHTML = entries
      .map(([cat, count]) => {
        const pct = Math.round((count / total) * 100);
        const color = streamPalette[cat] || "#2563eb";
        return `
          <div class="stream-row">
            <div class="stream-left">
              <span class="dot" style="background:${color}"></span>
              <span>${escapeHtml(cat)}</span>
            </div>
            <div class="stream-right">
              <span style="color:var(--text-muted)">${pct}%</span>
              <strong>${count}</strong>
            </div>
          </div>
        `;
      })
      .join("");

    const avgHsi = Math.round(
      dets.reduce((acc, d) => acc + (d.hazardIndex || 0), 0) / Math.max(1, dets.length)
    );
    dom.batchAvgHsi.innerHTML = `${avgHsi} <span style="font-size:13px;color:var(--text-muted)">/ 100</span>`;
    dom.cumulativeWeight.textContent = `${Number(state.report.weight || 0).toFixed(2)} kg`;
  }

  function renderStreamPills() {
    const dets = state.report.detections || [];
    const cats = Array.from(new Set(dets.map((d) => d.category)));
    const dotColors = {
      "Sharps Waste": "#eab308",
      "Biohazard Waste": "#ef4444",
      "Infectious Waste": "#ef4444",
      "Recyclable Waste": "#3b82f6"
    };

    const shortName = (c) => {
      if (c.startsWith("Sharps")) return "Sharps";
      if (c.startsWith("Biohazard")) return "Biohazard";
      if (c.startsWith("Recyclable")) return "Recycle";
      return c;
    };

    const html = [
      `<button class="filter-pill ${state.streamFilter === "ALL" ? "active" : ""}" data-stream="ALL" type="button">All (${dets.length})</button>`,
      ...cats.map((c) => {
        const cnt = dets.filter((d) => d.category === c).length;
        const active = state.streamFilter === c ? "active" : "";
        return `<button class="filter-pill ${active}" data-stream="${escapeHtml(c)}" type="button"><span class="dot" style="background:${dotColors[c] || "#64748b"}"></span>${escapeHtml(shortName(c))} (${cnt})</button>`;
      })
    ].join("");

    dom.streamPills.innerHTML = html;
    dom.tracedListTitle.textContent = `TRACED SPECIMENS (${dets.length})`;

    dom.streamPills.querySelectorAll("[data-stream]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.streamFilter = btn.getAttribute("data-stream");
        renderStreamPills();
        renderSpecimenList();
        renderCanvas();
        renderTable();
      });
    });
  }

  function renderSpecimenList() {
    const list = getFilteredDetections();
    const sel = getSelectedDetection();
    const selIndex = sel ? list.findIndex((d) => d.id === sel.id) : -1;

    dom.cycleStatusText.textContent =
      list.length > 0
        ? `Item ${selIndex >= 0 ? selIndex + 1 : 1} of ${list.length} (Press ← / → keys to cycle)`
        : "No specimens match current filters";

    if (list.length === 0) {
      dom.specimenList.innerHTML = `<div style="padding:16px;text-align:center;color:var(--text-muted)">No specimens match current filters.</div>`;
      return;
    }

    dom.specimenList.innerHTML = list
      .map((d) => {
        const isSel = d.id === state.selectedId;
        return `
          <div class="specimen-item ${isSel ? "selected" : ""}" data-specimen-id="${d.id}">
            <div class="specimen-item-left">
              <span class="track-badge">#${d.track_id}</span>
              <div style="min-width:0">
                <div class="specimen-name">${escapeHtml(d.label)}</div>
                <div class="specimen-meta">${escapeHtml(d.category)} • ${escapeHtml(d.colorBin)}</div>
              </div>
            </div>
            <div class="specimen-item-right">
              <span class="pill ${riskSoftClass(d.riskLevel)}">${escapeHtml(d.riskLevel)}</span>
              <span class="specimen-score">${formatPct(d.confidence)}</span>
            </div>
          </div>
        `;
      })
      .join("");

    const activeCard = dom.specimenList.querySelector(".specimen-item.selected");
    if (activeCard) {
      activeCard.scrollIntoView({ block: "nearest" });
    }
  }

  function renderSelectedInspector() {
    const item = getSelectedDetection();
    if (!item) {
      dom.selectedHeroContainer.innerHTML = "";
      dom.tabPanelContent.innerHTML = `<p style="color:var(--text-muted)">Select a specimen to inspect details.</p>`;
      return;
    }

    dom.selectedHeroContainer.innerHTML = `
      <div class="selected-hero-box">
        <div class="selected-top">
          <div>
            <div class="selected-eyebrow">Selected Specimen #${item.track_id} •</div>
            <div class="selected-name-row">
              <h3 class="selected-name">${escapeHtml(item.label)}</h3>
              <span class="pill pill-score">${formatPct(item.confidence)} Score</span>
            </div>
          </div>
          <span class="pill ${riskSolidClass(item.riskLevel)}">${escapeHtml(item.riskLevel)} Risk</span>
        </div>

        <div class="receptacle-grid">
          <div class="receptacle-box">
            <div class="receptacle-icon" style="background:${item.colorBin.includes("Blue") ? "#2563eb" : "#eab308"};color:#ffffff">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 6h18"/>
                <path d="M8 6V4h8v2"/>
                <path d="M19 6l-1 14H6L5 6"/>
              </svg>
            </div>
            <div>
              <div class="receptacle-lbl">WHO Receptacle</div>
              <div class="receptacle-val">${escapeHtml(item.colorBin)}</div>
            </div>
          </div>

          <div class="receptacle-box">
            <div class="receptacle-icon" style="background:#eff6ff;color:#2563eb;border:1px solid #bfdbfe">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
              </svg>
            </div>
            <div>
              <div class="receptacle-lbl">Decontamination</div>
              <div class="receptacle-val">${escapeHtml(item.disposalMethod)}</div>
            </div>
          </div>
        </div>

        <div class="compliance-strip">
          <span style="color:#d97706;font-weight:800">ⓘ</span>
          <span>${escapeHtml(item.compliance)}</span>
        </div>
      </div>
    `;

    renderInspectorTab(item);
  }

  function buildHazardGaugeSvg(score, risk) {
    const val = Math.max(0, Math.min(100, Number(score || 0)));
    const angle = Math.PI - (val / 100) * Math.PI;
    const r = 68;
    const cx = 90;
    const cy = 86;
    const endX = cx + r * Math.cos(angle);
    const endY = cy - r * Math.sin(angle);
    const arcColor = val >= 85 ? "#ef4444" : val >= 60 ? "#f97316" : "#10b981";
    const bgPath = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
    const fgPath = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${endX.toFixed(1)} ${endY.toFixed(1)}`;

    return `
      <div class="gauge-svg-wrap">
        <svg width="190" height="114" viewBox="0 0 180 108">
          <defs>
            <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#10b981" stop-opacity="0.28"/>
              <stop offset="50%" stop-color="#f59e0b" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#ef4444" stop-opacity="0.28"/>
            </linearGradient>
          </defs>
          <path d="${bgPath}" fill="none" stroke="url(#gaugeGrad)" stroke-width="14" stroke-linecap="round"/>
          ${val > 0 ? `<path d="${fgPath}" fill="none" stroke="${arcColor}" stroke-width="14" stroke-linecap="round"/>` : ""}
          <circle cx="${endX.toFixed(1)}" cy="${endY.toFixed(1)}" r="5" fill="#ffffff" stroke="${arcColor}" stroke-width="3"/>
          <text x="${cx}" y="68" text-anchor="middle" font-size="24" font-weight="800" fill="#0f172a">${val}<tspan font-size="12" fill="#64748b" font-weight="600">/100</tspan></text>
          <text x="16" y="101" font-size="9.5" fill="#64748b">0</text>
          <text x="90" y="12" text-anchor="middle" font-size="9.5" fill="#64748b">50</text>
          <text x="164" y="101" text-anchor="end" font-size="9.5" fill="#64748b">100</text>
        </svg>
        <span class="pill ${riskSoftClass(risk)}" style="margin-top:-12px">${escapeHtml(risk)}</span>
        <div class="gauge-caption">Hazard Severity Index (HSI) • WHO Biosafety Level Scale</div>
      </div>
    `;
  }

  function renderInspectorTab(item) {
    const tab = state.activeTab;

    if (tab === "overview") {
      const [x1, y1, x2, y2] = item.box;
      dom.tabPanelContent.innerHTML = `
        <div class="info-callout">
          <strong>Overview:</strong> ${escapeHtml(item.overview)}
        </div>
        <div class="gauge-card">
          <div class="gauge-head">
            <span>Hazard Severity Gauge</span>
            <span>0 - 100 Biosafety</span>
          </div>
          ${buildHazardGaugeSvg(item.hazardIndex, item.riskLevel)}
        </div>
        <div class="batch-metrics-row" style="margin-top:12px">
          <div class="metric-tile">
            <div>
              <div class="metric-tile-label">Carbon Footprint</div>
              <div class="metric-tile-value" style="font-size:15px">${item.carbonFootprintKg} kg CO₂e</div>
            </div>
          </div>
          <div class="metric-tile">
            <div>
              <div class="metric-tile-label">Landfill Persistence</div>
              <div class="metric-tile-value" style="font-size:15px">${item.landfillPersistenceYears} yrs · [${x1},${y1},${x2},${y2}]</div>
            </div>
          </div>
        </div>
      `;
      return;
    }

    if (tab === "probabilities") {
      const probs = item.probabilities || [];
      const runnerUp = probs[1];
      const gap = runnerUp ? (item.confidence - runnerUp.confidence) * 100 : 100;
      dom.tabPanelContent.innerHTML = `
        ${
          runnerUp && gap < 15
            ? `<div class="info-callout" style="background:#fff7ed;border-color:#fed7aa;color:#9a3412">
                 <strong>Low Classification Margin (+${gap.toFixed(1)} pp):</strong> Close runner-up <strong>${escapeHtml(runnerUp.label)}</strong> (${runnerUp.percentage.toFixed(1)}% · ${escapeHtml(runnerUp.colorBin)}). Verify bin segregation manually.
               </div>`
            : ""
        }
        <div class="material-box">
          <div class="metric-tile-label" style="margin-bottom:10px">12-Class ViT Confidence Distribution</div>
          <div class="prob-list">
            ${probs
              .map((p, idx) => {
                const c = idx === 0 ? "#2563eb" : "#94a3b8";
                return `
                  <div class="prob-row">
                    <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:${idx === 0 ? 700 : 500}" title="${escapeHtml(p.label)}">${escapeHtml(p.label)}</span>
                    <div class="prob-track"><div class="prob-fill" style="width:${Math.max(1, p.percentage)}%;background:${c}"></div></div>
                    <span style="text-align:right;font-variant-numeric:tabular-nums;font-weight:600">${p.percentage.toFixed(1)}%</span>
                  </div>
                `;
              })
              .join("")}
          </div>
        </div>
      `;
      return;
    }

    if (tab === "protocol") {
      dom.tabPanelContent.innerHTML = `
        <div class="info-callout">
          <strong>Infection Vector:</strong> ${escapeHtml(item.infectionVector)}<br>
          <strong>Clinical Impact:</strong> ${escapeHtml(item.impact)}
        </div>
        <div class="material-box">
          <div class="metric-tile-label" style="margin-bottom:8px">WHO Handling &amp; Containment Protocol</div>
          <ol class="protocol-list">
            ${(item.whoProtocol || []).map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
          </ol>
        </div>
      `;
      return;
    }

    if (tab === "ppe") {
      const critCount = (state.report.detections || []).filter((d) => d.riskLevel === "Critical").length;
      dom.tabPanelContent.innerHTML = `
        <div class="material-box" style="margin-bottom:12px">
          <div class="metric-tile-label" style="margin-bottom:8px">Required PPE for Specimen #${item.track_id}</div>
          <div class="ppe-grid">
            ${(item.requiredPPE || []).map((p) => `<span class="ppe-chip">✓ ${escapeHtml(p)}</span>`).join("")}
          </div>
        </div>
        ${
          critCount > 0 && item.riskLevel !== "Critical"
            ? `<div class="info-callout" style="background:#fef2f2;border-color:#fecaca;color:#991b1b">
                 <strong>Batch PPE Escalation:</strong> This frame also contains <strong>${critCount} Critical</strong> items (Body Tissue / Syringe Needles, HSI 96–98). Use double nitrile gloves, cut-resistant under-gloves, fluid-impervious apron, and PAPR/N95 protection when handling the mixed tray.
               </div>`
            : ""
        }
        <div class="info-callout" style="display:flex;justify-content:space-between;align-items:center;gap:10px">
          <span><strong>Audio Alert:</strong> ${escapeHtml(item.audioAlert)}</span>
          <button class="btn btn-soft-green btn-sm" id="tabSpeakBtn" type="button">Speak</button>
        </div>
      `;
      const b = $("tabSpeakBtn");
      if (b) b.addEventListener("click", () => speakAlert(item.audioAlert));
      return;
    }

    // material tab
    dom.tabPanelContent.innerHTML = `
      <div class="material-box" style="margin-bottom:12px">
        <div class="metric-tile-label">Material Mass Fraction (%)</div>
        <div class="stacked-bar">
          ${(item.materialComposition || [])
            .map(
              (m) =>
                `<div title="${escapeHtml(m.material)}: ${m.percentage}%" style="width:${m.percentage}%;background:${escapeHtml(m.color)}"></div>`
            )
            .join("")}
        </div>
        <div class="material-list">
          ${(item.materialComposition || [])
            .map(
              (m) => `
                <div class="material-row">
                  <span style="display:flex;align-items:center;gap:8px">
                    <span class="dot" style="background:${escapeHtml(m.color)}"></span>
                    ${escapeHtml(m.material)}
                  </span>
                  <strong>${m.percentage}%</strong>
                </div>
              `
            )
            .join("")}
        </div>
      </div>

      <div class="material-box">
        <div class="metric-tile-label" style="margin-bottom:4px">Recycling Methodology</div>
        <div style="font-size:13px;color:var(--text-secondary)">
          <strong>Status: ${escapeHtml(item.recyclable)}</strong> — ${escapeHtml(item.recyclingMethod)}
        </div>
      </div>
    `;
  }

  function renderTable() {
    const items = getSortedDetections(getFilteredDetections());
    dom.tableCount.textContent = `(${items.length} of ${state.report.detections.length})`;

    if (items.length === 0) {
      dom.detectionsTbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:18px">No matching detections.</td></tr>`;
      return;
    }

    dom.detectionsTbody.innerHTML = items
      .map((d) => {
        const isSel = d.id === state.selectedId;
        return `
          <tr data-id="${d.id}" class="${isSel ? "selected-row" : ""}">
            <td><strong>#${d.track_id}</strong></td>
            <td><strong>${escapeHtml(d.label)}</strong></td>
            <td>${escapeHtml(d.category)}</td>
            <td>${escapeHtml(d.colorBin)}</td>
            <td><strong>${formatPct(d.confidence)}</strong></td>
            <td><span class="pill ${riskSoftClass(d.riskLevel)}">${escapeHtml(d.riskLevel)}</span></td>
            <td>${d.hazardIndex} / 100</td>
            <td>${d.carbonFootprintKg.toFixed(3)} kg</td>
          </tr>
        `;
      })
      .join("");
  }

  function renderSelectionSync() {
    renderScannerMeta();
    renderCanvas();
    renderSpecimenList();
    renderSelectedInspector();
    renderTable();
  }

  function renderAll() {
    renderTopHeader();
    updateCanvasNotice();
    applyZoom();
    renderDonutAndBatch();
    renderStreamPills();
    renderSelectionSync();
  }

  function speakAlert(text) {
    if (!text) return;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    } else {
      showToast(text);
    }
  }

  function findHitDetection(cx, cy) {
    const filtered = getFilteredDetections();
    const hits = filtered.filter((d) => {
      const [x1, y1, x2, y2] = d.box;
      const pad = 8;
      return cx >= x1 - pad && cx <= x2 + pad && cy >= y1 - pad && cy <= y2 + pad;
    });
    if (hits.length === 0) return null;
    hits.sort((a, b) => {
      const areaA = (a.box[2] - a.box[0]) * (a.box[3] - a.box[1]);
      const areaB = (b.box[2] - b.box[0]) * (b.box[3] - b.box[1]);
      return areaA - areaB;
    });
    return hits[0];
  }

  function buildPdfPrintView() {
    const r = state.report;
    const dets = r.detections || [];
    const total = Math.max(1, dets.length);
    const avgHsi = Math.round(dets.reduce((s, d) => s + (d.hazardIndex || 0), 0) / total);
    const maxHsi = dets.reduce((m, d) => Math.max(m, d.hazardIndex || 0), r.hazardIndex || 0);
    const critCount = dets.filter((d) => d.riskLevel === "Critical").length;
    const lowConfCount = dets.filter((d) => d.confidence < 0.5).length;

    // Ensure canvas snapshot includes traced annotations
    const prevMode = state.viewMode;
    if (prevMode === "original") {
      state.viewMode = "traced";
      renderCanvas();
    }
    const snapshotDataUrl = dom.detectionCanvas.toDataURL("image/png");
    if (prevMode !== state.viewMode) {
      state.viewMode = prevMode;
      renderCanvas();
    }

    const streamCounts = {};
    dets.forEach((d) => {
      streamCounts[d.category] = (streamCounts[d.category] || 0) + 1;
    });

    const streamRows = Object.entries(streamCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([cat, count]) => {
        const pct = ((count / total) * 100).toFixed(1);
        return `<tr><td>${escapeHtml(cat)}</td><td class="pdf-num">${count}</td><td class="pdf-num">${pct}%</td></tr>`;
      })
      .join("");

    const sel = getSelectedDetection() || dets[0];
    const registryRows = dets
      .map(
        (d) => `
          <tr>
            <td class="pdf-num">#${d.track_id}</td>
            <td><strong>${escapeHtml(d.label)}</strong></td>
            <td>${escapeHtml(d.category)}</td>
            <td>${escapeHtml(d.colorBin)}</td>
            <td class="pdf-num">${formatPct(d.confidence)}</td>
            <td>${escapeHtml(d.riskLevel)}</td>
            <td class="pdf-num">${d.hazardIndex}</td>
            <td class="pdf-num">${d.carbonFootprintKg.toFixed(3)}</td>
            <td>${escapeHtml(d.disposalMethod)}</td>
          </tr>
        `
      )
      .join("");

    dom.pdfPrintView.innerHTML = `
      <div class="pdf-header">
        <div>
          <h1 class="pdf-brand">MEDjestic Clinical Waste Audit Report</h1>
          <div class="pdf-sub">Smart Medical Waste OS · WHO Biohazard Segregation &amp; Vision Telemetry</div>
        </div>
        <div class="pdf-meta-right">
          <div><strong>Model:</strong> ${escapeHtml(r.modelUsed)} (${escapeHtml(String(r.runtime).toUpperCase())})</div>
          <div><strong>Timestamp:</strong> ${escapeHtml(r.timestamp)}</div>
          <div><strong>Frame:</strong> ${r.imageDimensions?.width || 1200}×${r.imageDimensions?.height || 1600} px · Source: ${escapeHtml(state.sourceLabel)}</div>
        </div>
      </div>

      <div class="pdf-kpi-grid">
        <div class="pdf-kpi">
          <div class="pdf-kpi-lbl">Traced Specimens</div>
          <div class="pdf-kpi-val">${dets.length} Items</div>
        </div>
        <div class="pdf-kpi">
          <div class="pdf-kpi-lbl">Hazard Index (Avg / Max)</div>
          <div class="pdf-kpi-val">${avgHsi} / ${maxHsi}</div>
        </div>
        <div class="pdf-kpi">
          <div class="pdf-kpi-lbl">Cumulative Mass</div>
          <div class="pdf-kpi-val">${Number(r.weight || 0).toFixed(2)} kg</div>
        </div>
        <div class="pdf-kpi">
          <div class="pdf-kpi-lbl">Carbon Footprint</div>
          <div class="pdf-kpi-val">${Number(r.carbonFootprintKg || 0).toFixed(3)} kg CO₂e</div>
        </div>
      </div>

      <div class="pdf-alert">
        <strong>Primary Specimen:</strong> ${escapeHtml(r.detectedType)} (${formatPct(r.confidence)}, ${escapeHtml(r.colorBin)}, ${escapeHtml(r.disposalMethod)}).
        ${critCount > 0 ? `<strong>Clinical Escalation:</strong> ${critCount} Critical risk specimen(s) detected (up to HSI ${maxHsi}); enforce Critical PPE and high-temperature incineration / puncture-proof containment.` : ""}
        ${lowConfCount > 0 ? ` <strong>Confidence Note:</strong> ${lowConfCount} detection(s) scored below 50% certainty and should be verified before recycling.` : ""}
      </div>

      <div class="pdf-two-col">
        <div class="pdf-box">
          <h3>Annotated Spatial Detection Frame</h3>
          <img class="pdf-snapshot" src="${snapshotDataUrl}" alt="Detection Frame Snapshot">
        </div>

        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="pdf-box">
            <h3>WHO Biohazard Stream Distribution</h3>
            <table class="pdf-table">
              <thead>
                <tr>
                  <th style="width:58%">Stream Category</th>
                  <th class="pdf-num" style="width:20%">Count</th>
                  <th class="pdf-num" style="width:22%">Share</th>
                </tr>
              </thead>
              <tbody>${streamRows}</tbody>
            </table>
          </div>

          <div class="pdf-box">
            <h3>Focused Specimen (#${sel.track_id} ${escapeHtml(sel.label)})</h3>
            <div style="font-size:8.5pt;margin-bottom:6px">
              <strong>Receptacle:</strong> ${escapeHtml(sel.colorBin)} · <strong>Risk:</strong> ${escapeHtml(sel.riskLevel)} (HSI ${sel.hazardIndex}/100)<br>
              <strong>Disposal:</strong> ${escapeHtml(sel.disposalMethod)}<br>
              <strong>Required PPE:</strong> ${escapeHtml((sel.requiredPPE || []).join(", "))}
            </div>
            <div style="font-size:8.2pt;color:#334155">
              <strong>WHO Protocol:</strong>
              <ol style="margin:4px 0 0;padding-left:16px">
                ${(sel.whoProtocol || []).map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
              </ol>
            </div>
          </div>
        </div>
      </div>

      <div class="pdf-page-break">
        <div class="pdf-header" style="margin-bottom:8px">
          <div>
            <h2 class="pdf-brand" style="font-size:13pt">Complete Traced Specimens Registry (${dets.length} Items)</h2>
            <div class="pdf-sub">Generated from ${escapeHtml(r.modelUsed)} · ${escapeHtml(r.timestamp)}</div>
          </div>
        </div>

        <table class="pdf-table">
          <thead>
            <tr>
              <th class="pdf-num" style="width:6%">ID</th>
              <th style="width:16%">Specimen</th>
              <th style="width:14%">Stream</th>
              <th style="width:13%">Bin</th>
              <th class="pdf-num" style="width:8%">Conf.</th>
              <th style="width:8%">Risk</th>
              <th class="pdf-num" style="width:6%">HSI</th>
              <th class="pdf-num" style="width:8%">CO₂e</th>
              <th style="width:21%">Disposal Method</th>
            </tr>
          </thead>
          <tbody>${registryRows}</tbody>
        </table>

        <div class="pdf-footer-note">
          <span>MEDjestic Smart Medical Waste OS · Automated Clinical Audit Export</span>
          <span>Max Landfill Persistence: ${r.landfillPersistenceYears} yrs · Total Weight: ${Number(r.weight || 0).toFixed(2)} kg</span>
        </div>
      </div>
    `;
  }

  function downloadPdfReport() {
    buildPdfPrintView();
    const prevTitle = document.title;
    const stamp = String(state.report.timestamp || "report").replace(/[: ]+/g, "-");
    document.title = `MEDjestic-Waste-Report-${stamp}`;
    const restore = () => {
      document.title = prevTitle;
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    setTimeout(() => {
      window.print();
    }, 60);
  }

  function exportCsv() {
    const rows = [
      ["id", "track_id", "label", "category", "colorBin", "confidence", "riskLevel", "hazardIndex", "disposalMethod", "recyclable", "carbonFootprintKg", "landfillPersistenceYears", "weight", "xmin", "ymin", "xmax", "ymax"]
    ];
    for (const d of state.report.detections) {
      rows.push([
        d.id,
        d.track_id,
        `"${String(d.label).replace(/"/g, '""')}"`,
        `"${String(d.category).replace(/"/g, '""')}"`,
        `"${String(d.colorBin).replace(/"/g, '""')}"`,
        d.confidence,
        d.riskLevel,
        d.hazardIndex,
        `"${String(d.disposalMethod).replace(/"/g, '""')}"`,
        d.recyclable,
        d.carbonFootprintKg,
        d.landfillPersistenceYears,
        d.weight,
        d.box[0],
        d.box[1],
        d.box[2],
        d.box[3]
      ]);
    }
    triggerDownload(rows.map((r) => r.join(",")).join("\n"), "medjestic-detections.csv", "text/csv;charset=utf-8");
  }

  function exportJson() {
    triggerDownload(JSON.stringify(state.report, null, 2), "medjestic-detection-report.json", "application/json;charset=utf-8");
  }

  function triggerDownload(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function bindEvents() {
    // View Mode buttons
    document.querySelectorAll("[data-view-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-view-mode]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.viewMode = btn.getAttribute("data-view-mode");
        renderCanvas();
      });
    });

    // Confidence Presets
    document.querySelectorAll("[data-conf-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-conf-preset]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.minConfidence = Number(btn.getAttribute("data-conf-preset")) / 100;
        renderSelectionSync();
      });
    });

    // Zoom
    dom.zoomInBtn.addEventListener("click", () => {
      state.zoom = Math.min(2, Number((state.zoom + 0.25).toFixed(2)));
      applyZoom();
    });
    dom.zoomOutBtn.addEventListener("click", () => {
      state.zoom = Math.max(0.75, Number((state.zoom - 0.25).toFixed(2)));
      applyZoom();
    });

    // Inspector Tabs
    document.querySelectorAll("[data-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-tab]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.activeTab = btn.getAttribute("data-tab");
        const sel = getSelectedDetection();
        if (sel) renderInspectorTab(sel);
      });
    });

    // Specimen Cycling & Clicks
    dom.prevSpecimenBtn.addEventListener("click", () => selectByOffset(-1));
    dom.nextSpecimenBtn.addEventListener("click", () => selectByOffset(1));

    document.addEventListener("keydown", (ev) => {
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || !dom.jsonModal.hidden) return;
      if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        selectByOffset(-1);
      } else if (ev.key === "ArrowRight") {
        ev.preventDefault();
        selectByOffset(1);
      }
    });

    dom.specimenList.addEventListener("click", (ev) => {
      const card = ev.target.closest("[data-specimen-id]");
      if (!card) return;
      state.selectedId = Number(card.getAttribute("data-specimen-id"));
      renderSelectionSync();
    });

    // Canvas hover & click
    dom.detectionCanvas.addEventListener("mousemove", (ev) => {
      const rect = dom.detectionCanvas.getBoundingClientRect();
      const cx = (ev.clientX - rect.left) * (dom.detectionCanvas.width / rect.width);
      const cy = (ev.clientY - rect.top) * (dom.detectionCanvas.height / rect.height);
      const hit = findHitDetection(cx, cy);
      if (hit) {
        if (state.hoveredId !== hit.id) {
          state.hoveredId = hit.id;
          renderCanvas();
        }
        dom.canvasTooltip.hidden = false;
        dom.canvasTooltip.style.left = `${ev.offsetX + 14}px`;
        dom.canvasTooltip.style.top = `${ev.offsetY + 14}px`;
        dom.canvasTooltip.innerHTML = `
          <div><strong>#${hit.track_id} ${escapeHtml(hit.label)}</strong></div>
          <div>Certainty: ${formatPct(hit.confidence)}</div>
          <div>${escapeHtml(hit.riskLevel)} Risk · HSI ${hit.hazardIndex}/100</div>
          <div>${escapeHtml(hit.colorBin)}</div>
        `;
      } else {
        if (state.hoveredId !== null) {
          state.hoveredId = null;
          renderCanvas();
        }
        dom.canvasTooltip.hidden = true;
      }
    });

    dom.detectionCanvas.addEventListener("mouseleave", () => {
      state.hoveredId = null;
      dom.canvasTooltip.hidden = true;
      renderCanvas();
    });

    dom.detectionCanvas.addEventListener("click", (ev) => {
      const rect = dom.detectionCanvas.getBoundingClientRect();
      const cx = (ev.clientX - rect.left) * (dom.detectionCanvas.width / rect.width);
      const cy = (ev.clientY - rect.top) * (dom.detectionCanvas.height / rect.height);
      const hit = findHitDetection(cx, cy);
      if (hit) {
        state.selectedId = hit.id;
        renderSelectionSync();
      }
    });

    // Table search & sort & click
    dom.searchInput.addEventListener("input", () => {
      state.searchQuery = dom.searchInput.value;
      renderTable();
    });

    dom.detectionsTbody.addEventListener("click", (ev) => {
      const row = ev.target.closest("tr[data-id]");
      if (!row) return;
      state.selectedId = Number(row.getAttribute("data-id"));
      renderSelectionSync();
    });

    document.querySelectorAll("th[data-sort]").forEach((th) => {
      th.addEventListener("click", () => {
        const key = th.getAttribute("data-sort");
        if (state.sortKey === key) {
          state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
        } else {
          state.sortKey = key;
          state.sortDir = key === "confidence" || key === "hazardIndex" ? "desc" : "asc";
        }
        renderTable();
      });
    });

    // Actions
    dom.voiceAlertBtn.addEventListener("click", () => {
      const sel = getSelectedDetection();
      speakAlert(sel?.audioAlert || state.report.audioAlert);
    });

    dom.notifBellBtn.addEventListener("click", () => {
      const crit = (state.report.detections || []).filter((d) => d.riskLevel === "Critical").length;
      showToast(`${state.report.itemsCount} specimens traced (${crit} Critical biohazard/sharps items).`);
    });

    dom.batchAuditBtn.addEventListener("click", () => {
      dom.registrySection.scrollIntoView({ behavior: "smooth" });
    });

    dom.logAuditBtn.addEventListener("click", () => {
      const sel = getSelectedDetection();
      showToast(`Logged Specimen #${sel?.track_id || 1} (${sel?.label || ""}) to Hospital Audit Registry.`);
    });

    // PDF Triggers
    [dom.downloadPdfTopBtn, dom.downloadPdfQuickBtn, dom.downloadPdfFooterBtn, dom.sidebarPdfBtn].forEach((btn) => {
      if (btn) btn.addEventListener("click", downloadPdfReport);
    });

    dom.exportCsvBtn.addEventListener("click", exportCsv);
    dom.exportJsonBtn.addEventListener("click", exportJson);

    // Sidebar Smooth Scroll Nav
    dom.navOverviewBtn.addEventListener("click", () => dom.streamSummarySection.scrollIntoView({ behavior: "smooth" }));
    dom.navScannerBtn.addEventListener("click", () => dom.scannerSection.scrollIntoView({ behavior: "smooth" }));
    dom.navRegistryBtn.addEventListener("click", () => dom.registrySection.scrollIntoView({ behavior: "smooth" }));

    // Image Upload
    dom.imageUploadInput.addEventListener("change", (ev) => {
      const file = ev.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          state.backdropImage = img;
          state.backdropSource = "upload";
          state.sourceLabel = file.name;
          renderTopHeader();
          updateCanvasNotice();
          renderCanvas();
          showToast(`Loaded frame image: ${file.name}`);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

    // Modal handlers
    [dom.openJsonModalBtn, dom.uploadNewJsonBtn].forEach((btn) => {
      btn.addEventListener("click", () => {
        dom.jsonModal.hidden = false;
        dom.validationStatus.hidden = true;
      });
    });

    dom.closeModalBtn.addEventListener("click", () => {
      dom.jsonModal.hidden = true;
    });

    dom.jsonFileInput.addEventListener("change", (ev) => {
      const file = ev.target.files?.[0];
      if (!file) return;
      state._pendingFileName = file.name;
      const reader = new FileReader();
      reader.onload = () => {
        dom.jsonInput.value = String(reader.result || "");
      };
      reader.readAsText(file);
    });

    dom.applyJsonBtn.addEventListener("click", () => {
      try {
        const parsed = JSON.parse(dom.jsonInput.value);
        const res = window.MedjesticValidator.validateDetectionReport(parsed);
        dom.validationStatus.hidden = false;
        if (!res.valid) {
          dom.validationStatus.className = "validation-status validation-err";
          dom.validationStatus.innerHTML = `<strong>Validation failed:</strong><br>${res.errors.map(escapeHtml).join("<br>")}`;
          return;
        }
        dom.validationStatus.className = "validation-status validation-ok";
        dom.validationStatus.innerHTML =
          `<strong>Valid payload!</strong> Loaded ${parsed.detections.length} detections.` +
          (res.warnings.length ? `<br>Warnings: ${res.warnings.map(escapeHtml).join(" | ")}` : "");
        loadReport(parsed, dom.jsonFileInput.files?.[0]?.name || "custom-payload.json");
        setTimeout(() => {
          dom.jsonModal.hidden = true;
        }, 600);
      } catch (err) {
        dom.validationStatus.hidden = false;
        dom.validationStatus.className = "validation-status validation-err";
        dom.validationStatus.textContent = `JSON parse error: ${err.message}`;
      }
    });

    const resetAction = () => {
      state.minConfidence = 0;
      state.zoom = 1;
      state.viewMode = "traced";
      document.querySelectorAll("[data-conf-preset]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-conf-preset") === "0"));
      document.querySelectorAll("[data-view-mode]").forEach((b) => b.classList.toggle("active", b.getAttribute("data-view-mode") === "traced"));
      loadReport(window.MEDJESTIC_SAMPLE_DATA, "sample-detection.json");
      dom.jsonModal.hidden = true;
      showToast("Reset to default 28-specimen detection sample.");
    };

    dom.resetSampleBtn.addEventListener("click", resetAction);
    dom.resetSampleQuickBtn.addEventListener("click", resetAction);
  }

  function init() {
    [
      "navOverviewBtn",
      "navScannerBtn",
      "navRegistryBtn",
      "sidebarPdfBtn",
      "timestampText",
      "downloadPdfTopBtn",
      "exportCsvBtn",
      "openJsonModalBtn",
      "notifBellBtn",
      "notifBadge",
      "scannerSection",
      "runtimePill",
      "zoomOutBtn",
      "zoomLabel",
      "zoomInBtn",
      "imageUploadInput",
      "frameTracedTop",
      "frameDimText",
      "detectionCanvas",
      "canvasTooltip",
      "frameModelText",
      "frameCertaintyText",
      "frameTracedBottom",
      "canvasNoticeText",
      "streamSummarySection",
      "streamSubtitle",
      "batchAuditBtn",
      "donutSvg",
      "donutTotalNum",
      "streamLegendList",
      "batchAvgHsi",
      "cumulativeWeight",
      "intakeAlertState",
      "intakeFileLabel",
      "voiceAlertBtn",
      "uploadNewJsonBtn",
      "downloadPdfQuickBtn",
      "resetSampleQuickBtn",
      "tracedListTitle",
      "streamPills",
      "cycleStatusText",
      "prevSpecimenBtn",
      "nextSpecimenBtn",
      "specimenList",
      "selectedHeroContainer",
      "tabPanelContent",
      "logAuditBtn",
      "downloadPdfFooterBtn",
      "registrySection",
      "tableCount",
      "searchInput",
      "exportJsonBtn",
      "detectionsTbody",
      "jsonModal",
      "closeModalBtn",
      "jsonFileInput",
      "jsonInput",
      "validationStatus",
      "resetSampleBtn",
      "applyJsonBtn",
      "toastEl",
      "pdfPrintView"
    ].forEach((id) => {
      dom[id] = $(id);
    });

    bindEvents();
    loadReport(window.MEDJESTIC_SAMPLE_DATA, "sample-detection.json");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
