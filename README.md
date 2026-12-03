# MEDjestic Medical Waste Telemetry Dashboard

Zero-dependency light-mode clinical workspace, JSON Schema, TypeScript definitions, PDF audit report export, and analysis for `MEDjestic-ViT-B16-v1.0.0` medical waste detection payloads.

## Files

- [index.html](file:///c:/Users/ADMIN/Desktop/DashBoard/index.html) — Light-mode clinical workspace (`Detection` header, left cobalt sidebar, AI Waste Scanner, WHO Biohazard Stream Distribution donut, Traced Specimens cycling list, 5-tab Specimen Inspector, full registry table, and A4 PDF print view).
- [css/styles.css](file:///c:/Users/ADMIN/Desktop/DashBoard/css/styles.css) — Light theme styling plus dedicated `@media print` A4 portrait rules for aligned PDF reports.
- [js/app.js](file:///c:/Users/ADMIN/Desktop/DashBoard/js/app.js) — Interactive `1200×1600` canvas (`AI Traced`, `Interactive`, `Original` modes + zoom), keyboard cycling (`←` / `→`), SVG donut & semicircular HSI gauge, 5 inspector tabs, voice alerts, CSV/JSON export, and PDF report builder.
- [js/validator.js](file:///c:/Users/ADMIN/Desktop/DashBoard/js/validator.js) — Runtime JSON payload validator with risk/confidence warnings.
- [js/sample-data.js](file:///c:/Users/ADMIN/Desktop/DashBoard/js/sample-data.js) — Browser-ready fixture derived from `fixtures/sample-detection.json`.
- [fixtures/sample-detection.json](file:///c:/Users/ADMIN/Desktop/DashBoard/fixtures/sample-detection.json) — Complete 28-item detection payload fixture (`annotatedImage` set to `null` due to truncated base64 in source).
- [schemas/detection.schema.json](file:///c:/Users/ADMIN/Desktop/DashBoard/schemas/detection.schema.json) — JSON Schema (Draft 2020-12) for MEDjestic detection reports.
- [types/detection.d.ts](file:///c:/Users/ADMIN/Desktop/DashBoard/types/detection.d.ts) — TypeScript interfaces and union types for payloads.
- [ANALYSIS.md](file:///c:/Users/ADMIN/Desktop/DashBoard/ANALYSIS.md) — Detailed clinical, safety, confidence-margin, and environmental analysis of the 28 detections.

## Usage

1. Open [index.html](file:///c:/Users/ADMIN/Desktop/DashBoard/index.html) in Chrome, Edge, or Firefox.
2. Click any bounding box on the scanner canvas, click any card in **TRACED SPECIMENS**, or use `←` / `→` keys to cycle specimens and inspect **Overview & Risk**, **Probabilities**, **Protocol**, **Safety & PPE**, and **Material**.
3. Click **Download PDF** (in the top bar, intake bar, sidebar, or inspector footer) and select **Save as PDF** in the print dialog for a properly aligned A4 report (Page 1: executive KPIs, annotated frame snapshot, WHO stream table, and focused specimen protocol; Page 2+: full 28-row registry table with repeating headers).
