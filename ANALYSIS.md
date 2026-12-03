# Medical Waste Detection Analysis Report

**Model:** `MEDjestic-ViT-B16-v1.0.0`  
**Inference Timestamp:** `2026-12-03 14:21:26`  
**Runtime:** `gpu` (`gpu_fallback_reason: null`)  
**Frame Dimensions:** `1200 × 1600 px` (`28` tracked detections)

---

## 1. Executive Summary

- **Primary Specimen:** `Syringes` (`99.91%` confidence, `#1`), categorized under **Sharps Waste** (**Yellow Category**), Hazard Index `78/100` (`High` risk).
- **Aggregate Mass & Footprint:** `3.36 kg` total estimated mass (`0.12 kg` per item × `28`), `2.338 kg CO₂e` cumulative carbon footprint, and `1,000 years` maximum landfill persistence (driven by `Glass Equipment`).
- **Stream Split:** `14` **Sharps Waste** (`50.0%`), `9` **Biohazard Waste** (`32.1%`), and `5` **Recyclable Waste** (`17.9%`).
- **Bin Segregation:** `23` **Yellow Category** items (`82.1%`) vs. `5` **Blue Category** items (`17.9%`).

---

## 2. Critical Clinical & Safety Findings

### A. Scene-Level Risk Exceeds Primary Specimen Risk
Although the top-level summary reports `riskLevel: "High"` and `hazardIndex: 78` (inherited from primary specimen `#1 Syringes`), **9 of the 28 detections (`32.1%`) are `Critical` risk**:

- **4 × `Body Tissue or Organ`** (`#9, #10, #13, #19`): **Hazard Index `98/100`**, requires **double-bagged heavy-gauge yellow biohazard bags**, refrigerated holding (`< 4°C`) if delayed, **high-temperature twin-chamber incineration (`> 1100°C`)**, and **PAPR / N95 respirator + fluid-impervious apron + heavy-duty nitrile gloves + safety goggles**.
- **5 × `Syringe Needles`** (`#6, #8, #20, #21, #26`): **Hazard Index `96/100`**, extreme percutaneous exposure hazard (`HBV`, `HCV`, `HIV`), requires **double nitrile gloves + cut-resistant under-gloves + safety goggles**, bedside needle destruction/cutting without manual recapping, and sealing rigid sharps containers at `75%` capacity.

**Operational Recommendation:** Triage and PPE selection for this mixed tray must follow the **worst-case Critical requirements** (`Hazard 98`) rather than the primary `Syringes` (`Hazard 78`) PPE baseline.

### B. Confidence & Classification Ambiguity Audit
While top-level `is_uncertain` is `false` (due to `#1 Syringes` at `99.91%`), secondary detections exhibit significant uncertainty:

- **15 of 28 detections (`53.6%`)** have top-1 confidence below `50%` (`22.16%`–`47.72%`).
- **10 detections (`#16, #17, #19, #22, #23, #24, #25, #26, #27, #28`)** have a top-1 vs. top-2 probability margin under `15` percentage points:
  - `#27`: `Organic Waste` (`24.2%`) vs. `Syringe Needles` (`23.6%`) — **`0.6 pp` margin** (high-stakes sharp vs. biohazard ambiguity).
  - `#23`: `Organic Waste` (`29.3%`) vs. `Plastic Equipment` (`26.8%`) — **`2.5 pp` margin** (Yellow biohazard vs. Blue recyclable cross-bin boundary).
  - `#24`: `Plastic Equipment` (`29.2%`) vs. `Glass Equipment` (`25.6%`) — **`3.7 pp` margin** (Blue recyclable vs. Yellow sharps boundary).
  - `#25`: `Glass Equipment` (`28.3%`) vs. `Plastic Equipment` (`24.5%`) — **`3.8 pp` margin**.
  - `#19`: `Body Tissue or Organ` (`40.0%`) vs. `Organic Waste` (`35.4%`) — **`4.6 pp` margin**.
  - `#28`: `Plastic Equipment` (`22.2%`) vs. `Body Tissue or Organ` (`13.5%`) — **`8.6 pp` margin** (potential biohazard contamination risk if routed to Blue bin).

**Operational Recommendation:** Apply a `>= 0.35` or `>= 0.50` confidence gate in automated sorting, or route cross-bin low-margin items (`#23, #24, #25, #28`) to **Yellow Category** by default to prevent biohazard/sharps contamination of the Blue recycling stream.

---

## 3. Class-by-Class Breakdown

| Class Label | Count | Avg Conf | Conf Range | Risk | Hazard | Bin | Sum CO₂e (kg) |
|---|---:|---:|---|---|---:|---|---:|
| `Glass Equipment` | 7 | 47.32% | 28.28%–68.04% | High | 75 | Yellow Category | 0.630 |
| `Syringe Needles` | 5 | 42.35% | 24.42%–57.58% | Critical | 96 | Yellow Category | 0.175 |
| `Organic Waste` | 5 | 42.64% | 24.18%–61.25% | High | 70 | Yellow Category | 0.325 |
| `Plastic Equipment` | 5 | 38.82% | 22.16%–52.00% | Low | 18 | Blue Category | 0.160 |
| `Body Tissue or Organ` | 4 | 49.61% | 40.00%–54.27% | Critical | 98 | Yellow Category | 0.880 |
| `Syringes` | 1 | 99.91% | 99.91% | High | 78 | Yellow Category | 0.048 |
| `Metal Equipment` | 1 | 57.74% | 57.74% | High | 80 | Yellow Category | 0.120 |
| **Total** | **28** | — | — | **9 Crit / 14 High / 5 Low** | **Max 98** | **23 Y / 5 B** | **2.338** |

---

## 4. Payload & Coordinate Schema Notes

- **Bounding Box Format:** All 28 `box` arrays follow `[xmin, ymin, xmax, ymax]` pixel coordinates bounded within `[0, 0, 1200, 1600]` (`0` out-of-bounds boxes).
- **Additive Root Rollups:** Root `weight` (`3.36`) and `carbonFootprintKg` (`2.338`) equal the exact sum of the 28 detection entries; `landfillPersistenceYears` (`1000`) equals the maximum across detections.
- **Image Field Note:** In the source payload, `annotatedImage` was truncated inside the base64 JPEG string. The dashboard handles missing/truncated image strings gracefully using a scaled `1200 × 1600 px` coordinate grid and allows uploading the original frame image directly in the UI.
