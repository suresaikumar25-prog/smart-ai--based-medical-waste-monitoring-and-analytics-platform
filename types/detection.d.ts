/**
 * TypeScript definitions for MEDjestic Medical Waste Detection Payloads.
 * Model: MEDjestic-ViT-B16-v1.0.0
 */

export type WasteCategory =
  | "Sharps Waste"
  | "Biohazard Waste"
  | "Recyclable Waste"
  | "Infectious Waste"
  | "General Waste";

export type ColorBin =
  | "Yellow Category"
  | "Blue Category"
  | "Red Category"
  | "Black Category";

export type RiskLevel = "Low" | "Medium" | "High" | "Critical";

export type RecyclableStatus = "Yes" | "No" | "Partial";

export type RuntimeMode = "gpu" | "cpu";

/** Bounding box in pixel coordinates: [xmin, ymin, xmax, ymax] */
export type BoundingBoxCoords = [number, number, number, number];

export type WasteClassLabel =
  | "Body Tissue or Organ"
  | "Glass Equipment"
  | "Metal Equipment"
  | "Organic Waste"
  | "Plastic Equipment"
  | "Paper Equipment"
  | "Syringe Needles"
  | "Gauze"
  | "Gloves"
  | "Masks"
  | "Syringes"
  | "Tweezers";

export interface MaterialComponent {
  material: string;
  percentage: number;
  color: string;
}

export interface BoundingBoxEntry {
  id: number;
  track_id: number;
  label: WasteClassLabel | string;
  confidence: number;
  category: WasteCategory | string;
  color: string;
  colorBin: ColorBin | string;
  box: BoundingBoxCoords;
}

export interface ClassProbability {
  label: WasteClassLabel | string;
  confidence: number;
  percentage: number;
  category: WasteCategory | string;
  colorBin: ColorBin | string;
}

export interface DetectionItem {
  id: number;
  track_id: number;
  label: WasteClassLabel | string;
  detectedType: WasteClassLabel | string;
  category: WasteCategory | string;
  confidence: number;
  box: BoundingBoxCoords;
  color: string;
  colorBin: ColorBin | string;
  riskLevel: RiskLevel | string;
  disposalMethod: string;
  recyclable: RecyclableStatus | string;
  recyclingMethod: string;
  impact: string;
  compliance: string;
  overview: string;
  hazardIndex: number;
  infectionVector: string;
  carbonFootprintKg: number;
  landfillPersistenceYears: number;
  materialComposition: MaterialComponent[];
  whoProtocol: string[];
  requiredPPE: string[];
  audioAlert: string;
  weight: number;
  probabilities: ClassProbability[];
  all_probabilities: Record<WasteClassLabel | string, number>;
}

export interface ImageDimensions {
  width: number;
  height: number;
}

export interface MedicalWasteDetectionReport {
  detectedType: WasteClassLabel | string;
  category: WasteCategory | string;
  confidence: number;
  runtime: RuntimeMode | string;
  gpu_fallback_reason: string | null;
  is_uncertain: boolean;
  uncertainty_warning: string | null;
  riskLevel: RiskLevel | string;
  disposalMethod: string;
  colorBin: ColorBin | string;
  recyclable: RecyclableStatus | string;
  recyclingMethod: string;
  impact: string;
  compliance: string;
  overview: string;
  hazardIndex: number;
  infectionVector: string;
  carbonFootprintKg: number;
  landfillPersistenceYears: number;
  materialComposition: MaterialComponent[];
  whoProtocol: string[];
  requiredPPE: string[];
  audioAlert: string;
  boundingBoxes: BoundingBoxEntry[];
  weight: number;
  timestamp: string;
  modelUsed: string;
  detections: DetectionItem[];
  itemsCount: number;
  streamBreakdown: Record<string, number>;
  imageDimensions: ImageDimensions;
  annotatedImage: string | null;
}
