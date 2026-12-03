/**
 * Runtime structural validator matching schemas/detection.schema.json.
 */
(function (global) {
  "use strict";

  const REQUIRED_ROOT_KEYS = [
    "detectedType",
    "category",
    "confidence",
    "runtime",
    "is_uncertain",
    "riskLevel",
    "disposalMethod",
    "colorBin",
    "recyclable",
    "recyclingMethod",
    "impact",
    "compliance",
    "overview",
    "hazardIndex",
    "infectionVector",
    "carbonFootprintKg",
    "landfillPersistenceYears",
    "materialComposition",
    "whoProtocol",
    "requiredPPE",
    "audioAlert",
    "boundingBoxes",
    "weight",
    "timestamp",
    "modelUsed",
    "detections",
    "itemsCount",
    "streamBreakdown",
    "imageDimensions"
  ];

  const REQUIRED_DETECTION_KEYS = [
    "id",
    "track_id",
    "label",
    "detectedType",
    "category",
    "confidence",
    "box",
    "color",
    "colorBin",
    "riskLevel",
    "disposalMethod",
    "hazardIndex",
    "carbonFootprintKg",
    "landfillPersistenceYears",
    "materialComposition",
    "whoProtocol",
    "requiredPPE",
    "probabilities",
    "all_probabilities"
  ];

  function isValidBox(box) {
    return (
      Array.isArray(box) &&
      box.length === 4 &&
      box.every((n) => typeof n === "number" && Number.isFinite(n) && n >= 0) &&
      box[2] >= box[0] &&
      box[3] >= box[1]
    );
  }

  function validateDetectionReport(payload) {
    const errors = [];
    const warnings = [];

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return { valid: false, errors: ["Root payload must be a JSON object."], warnings };
    }

    for (const key of REQUIRED_ROOT_KEYS) {
      if (!(key in payload)) {
        errors.push(`Missing required root property: "${key}"`);
      }
    }

    if (typeof payload.confidence !== "number" || payload.confidence < 0 || payload.confidence > 1) {
      errors.push('"confidence" must be a number between 0 and 1.');
    }

    if (typeof payload.hazardIndex !== "number" || payload.hazardIndex < 0 || payload.hazardIndex > 100) {
      errors.push('"hazardIndex" must be a number between 0 and 100.');
    }

    if (!payload.imageDimensions || typeof payload.imageDimensions.width !== "number" || typeof payload.imageDimensions.height !== "number") {
      errors.push('"imageDimensions" must contain numeric "width" and "height".');
    }

    if (!Array.isArray(payload.detections)) {
      errors.push('"detections" must be an array.');
    } else {
      if (typeof payload.itemsCount === "number" && payload.itemsCount !== payload.detections.length) {
        warnings.push(`itemsCount (${payload.itemsCount}) differs from detections.length (${payload.detections.length}).`);
      }

      payload.detections.forEach((det, idx) => {
        for (const key of REQUIRED_DETECTION_KEYS) {
          if (!(key in det)) {
            errors.push(`detections[${idx}] missing required property "${key}".`);
          }
        }
        if (!isValidBox(det.box)) {
          errors.push(`detections[${idx}].box must be [xmin, ymin, xmax, ymax] with xmax >= xmin and ymax >= ymin.`);
        }
      });

      const criticalCount = payload.detections.filter((d) => d.riskLevel === "Critical").length;
      if (criticalCount > 0 && payload.riskLevel !== "Critical") {
        warnings.push(`Primary riskLevel is "${payload.riskLevel}", but ${criticalCount} item(s) in the scene are "Critical".`);
      }

      const lowConfCount = payload.detections.filter((d) => d.confidence < 0.5).length;
      if (lowConfCount > 0 && payload.is_uncertain === false) {
        warnings.push(`${lowConfCount} detection(s) have confidence < 50% despite is_uncertain=false.`);
      }
    }

    if (typeof payload.annotatedImage === "string" && payload.annotatedImage.length > 0) {
      if (!payload.annotatedImage.startsWith("data:image/")) {
        warnings.push('"annotatedImage" does not start with a standard data:image/ URI.');
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings
    };
  }

  global.MedjesticValidator = {
    validateDetectionReport
  };
})(window);
