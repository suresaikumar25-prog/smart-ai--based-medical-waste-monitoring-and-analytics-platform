// Auto-generated from fixtures/sample-detection.json
window.MEDJESTIC_SAMPLE_DATA = {
    "detectedType":  "Syringes",
    "category":  "Sharps Waste",
    "confidence":  0.9991,
    "runtime":  "gpu",
    "gpu_fallback_reason":  null,
    "is_uncertain":  false,
    "uncertainty_warning":  null,
    "riskLevel":  "High",
    "disposalMethod":  "Autoclaving \u0026 Shredding",
    "colorBin":  "Yellow Category",
    "recyclable":  "No",
    "recyclingMethod":  "None (Regulated Sharps)",
    "impact":  "High risk of needle stick injuries and bloodborne pathogens (HBV, HCV, HIV).",
    "compliance":  "Dispose in puncture-proof sharps container. Do not recap. Seal container at 3/4 full capacity.",
    "overview":  "Detected 28 medical waste item(s). Primary specimen: Syringes (99.9%).",
    "hazardIndex":  78,
    "infectionVector":  "Percutaneous bloodborne pathogen transmission",
    "carbonFootprintKg":  2.338,
    "landfillPersistenceYears":  1000,
    "materialComposition":  [
                                {
                                    "color":  "#3b82f6",
                                    "material":  "Medical Polypropylene (PP)",
                                    "percentage":  68
                                },
                                {
                                    "color":  "#60a5fa",
                                    "material":  "Polyethylene Plunger Core",
                                    "percentage":  22
                                },
                                {
                                    "color":  "#f59e0b",
                                    "material":  "Silicone Lubricant / Residual Fluids",
                                    "percentage":  10
                                }
                            ],
    "whoProtocol":  [
                        "Do not attempt to recap, detach, or bend needle with hands.",
                        "Drop syringe directly into yellow puncture-resistant sharps container.",
                        "Autoclave at 121u{00B0}C for 30 min before secondary mechanical shredding."
                    ],
    "requiredPPE":  [
                        "Nitrile Examination Gloves",
                        "Puncture-Resistant Heavy Apron",
                        "Face Shield"
                    ],
    "audioAlert":  "Warning: Sharps medical syringe detected. Dispose immediately in rigid puncture-proof yellow container.",
    "boundingBoxes":  [
                          {
                              "id":  1,
                              "track_id":  1,
                              "label":  "Syringes",
                              "confidence":  0.9991,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          61,
                                          434,
                                          905,
                                          1267
                                      ]
                          },
                          {
                              "id":  2,
                              "track_id":  2,
                              "label":  "Glass Equipment",
                              "confidence":  0.6804,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          983,
                                          1333,
                                          1021,
                                          1366
                                      ]
                          },
                          {
                              "id":  3,
                              "track_id":  3,
                              "label":  "Glass Equipment",
                              "confidence":  0.6731,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          469,
                                          610,
                                          750,
                                          787
                                      ]
                          },
                          {
                              "id":  4,
                              "track_id":  4,
                              "label":  "Organic Waste",
                              "confidence":  0.6125,
                              "category":  "Biohazard Waste",
                              "color":  "#F97316",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          0,
                                          325,
                                          117,
                                          485
                                      ]
                          },
                          {
                              "id":  5,
                              "track_id":  5,
                              "label":  "Metal Equipment",
                              "confidence":  0.5774,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          127,
                                          977,
                                          312,
                                          1159
                                      ]
                          },
                          {
                              "id":  6,
                              "track_id":  6,
                              "label":  "Syringe Needles",
                              "confidence":  0.5758,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          0,
                                          1501,
                                          1018,
                                          1531
                                      ]
                          },
                          {
                              "id":  7,
                              "track_id":  7,
                              "label":  "Organic Waste",
                              "confidence":  0.5711,
                              "category":  "Biohazard Waste",
                              "color":  "#F97316",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          465,
                                          252,
                                          766,
                                          502
                                      ]
                          },
                          {
                              "id":  8,
                              "track_id":  8,
                              "label":  "Syringe Needles",
                              "confidence":  0.5612,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          751,
                                          217,
                                          961,
                                          430
                                      ]
                          },
                          {
                              "id":  9,
                              "track_id":  9,
                              "label":  "Body Tissue or Organ",
                              "confidence":  0.5427,
                              "category":  "Biohazard Waste",
                              "color":  "#F97316",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          489,
                                          227,
                                          711,
                                          327
                                      ]
                          },
                          {
                              "id":  10,
                              "track_id":  10,
                              "label":  "Body Tissue or Organ",
                              "confidence":  0.5318,
                              "category":  "Biohazard Waste",
                              "color":  "#F97316",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          801,
                                          630,
                                          874,
                                          1015
                                      ]
                          },
                          {
                              "id":  11,
                              "track_id":  11,
                              "label":  "Glass Equipment",
                              "confidence":  0.5306,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          125,
                                          1322,
                                          942,
                                          1420
                                      ]
                          },
                          {
                              "id":  12,
                              "track_id":  12,
                              "label":  "Plastic Equipment",
                              "confidence":  0.52,
                              "category":  "Recyclable Waste",
                              "color":  "#3B82F6",
                              "colorBin":  "Blue Category",
                              "box":  [
                                          607,
                                          494,
                                          756,
                                          649
                                      ]
                          },
                          {
                              "id":  13,
                              "track_id":  13,
                              "label":  "Body Tissue or Organ",
                              "confidence":  0.5097,
                              "category":  "Biohazard Waste",
                              "color":  "#F97316",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          882,
                                          526,
                                          961,
                                          1068
                                      ]
                          },
                          {
                              "id":  14,
                              "track_id":  14,
                              "label":  "Plastic Equipment",
                              "confidence":  0.4772,
                              "category":  "Recyclable Waste",
                              "color":  "#3B82F6",
                              "colorBin":  "Blue Category",
                              "box":  [
                                          797,
                                          1349,
                                          830,
                                          1380
                                      ]
                          },
                          {
                              "id":  15,
                              "track_id":  15,
                              "label":  "Glass Equipment",
                              "confidence":  0.4378,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          0,
                                          106,
                                          380,
                                          169
                                      ]
                          },
                          {
                              "id":  16,
                              "track_id":  16,
                              "label":  "Plastic Equipment",
                              "confidence":  0.43,
                              "category":  "Recyclable Waste",
                              "color":  "#3B82F6",
                              "colorBin":  "Blue Category",
                              "box":  [
                                          33,
                                          1089,
                                          233,
                                          1278
                                      ]
                          },
                          {
                              "id":  17,
                              "track_id":  17,
                              "label":  "Organic Waste",
                              "confidence":  0.4132,
                              "category":  "Biohazard Waste",
                              "color":  "#F97316",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          565,
                                          305,
                                          709,
                                          437
                                      ]
                          },
                          {
                              "id":  18,
                              "track_id":  18,
                              "label":  "Glass Equipment",
                              "confidence":  0.4007,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          921,
                                          69,
                                          1200,
                                          141
                                      ]
                          },
                          {
                              "id":  19,
                              "track_id":  19,
                              "label":  "Body Tissue or Organ",
                              "confidence":  0.4,
                              "category":  "Biohazard Waste",
                              "color":  "#F97316",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          970,
                                          460,
                                          1049,
                                          724
                                      ]
                          },
                          {
                              "id":  20,
                              "track_id":  20,
                              "label":  "Syringe Needles",
                              "confidence":  0.3849,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          212,
                                          1343,
                                          555,
                                          1403
                                      ]
                          },
                          {
                              "id":  21,
                              "track_id":  21,
                              "label":  "Syringe Needles",
                              "confidence":  0.3513,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          0,
                                          0,
                                          690,
                                          35
                                      ]
                          },
                          {
                              "id":  22,
                              "track_id":  22,
                              "label":  "Glass Equipment",
                              "confidence":  0.3067,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          423,
                                          652,
                                          610,
                                          831
                                      ]
                          },
                          {
                              "id":  23,
                              "track_id":  23,
                              "label":  "Organic Waste",
                              "confidence":  0.2934,
                              "category":  "Biohazard Waste",
                              "color":  "#F97316",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          679,
                                          1356,
                                          705,
                                          1379
                                      ]
                          },
                          {
                              "id":  24,
                              "track_id":  24,
                              "label":  "Plastic Equipment",
                              "confidence":  0.2923,
                              "category":  "Recyclable Waste",
                              "color":  "#3B82F6",
                              "colorBin":  "Blue Category",
                              "box":  [
                                          346,
                                          76,
                                          1056,
                                          158
                                      ]
                          },
                          {
                              "id":  25,
                              "track_id":  25,
                              "label":  "Glass Equipment",
                              "confidence":  0.2828,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          0,
                                          172,
                                          465,
                                          220
                                      ]
                          },
                          {
                              "id":  26,
                              "track_id":  26,
                              "label":  "Syringe Needles",
                              "confidence":  0.2442,
                              "category":  "Sharps Waste",
                              "color":  "#EAB308",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          861,
                                          1350,
                                          889,
                                          1372
                                      ]
                          },
                          {
                              "id":  27,
                              "track_id":  27,
                              "label":  "Organic Waste",
                              "confidence":  0.2418,
                              "category":  "Biohazard Waste",
                              "color":  "#F97316",
                              "colorBin":  "Yellow Category",
                              "box":  [
                                          179,
                                          1361,
                                          213,
                                          1394
                                      ]
                          },
                          {
                              "id":  28,
                              "track_id":  28,
                              "label":  "Plastic Equipment",
                              "confidence":  0.2216,
                              "category":  "Recyclable Waste",
                              "color":  "#3B82F6",
                              "colorBin":  "Blue Category",
                              "box":  [
                                          458,
                                          1360,
                                          530,
                                          1386
                                      ]
                          }
                      ],
    "weight":  3.36,
    "timestamp":  "2026-12-03 14:21:26",
    "modelUsed":  "MEDjestic-ViT-B16-v1.0.0",
    "detections":  [
                       {
                           "id":  1,
                           "track_id":  1,
                           "label":  "Syringes",
                           "detectedType":  "Syringes",
                           "category":  "Sharps Waste",
                           "confidence":  0.9991,
                           "box":  [
                                       61,
                                       434,
                                       905,
                                       1267
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Autoclaving \u0026 Shredding",
                           "recyclable":  "No",
                           "recyclingMethod":  "None (Regulated Sharps)",
                           "impact":  "High risk of needle stick injuries and bloodborne pathogens (HBV, HCV, HIV).",
                           "compliance":  "Dispose in puncture-proof sharps container. Do not recap. Seal container at 3/4 full capacity.",
                           "overview":  "Single-use hypodermic syringe barrel and plunger. Regulated as clinical sharps waste requiring immediate point-of-use segregation.",
                           "hazardIndex":  78,
                           "infectionVector":  "Percutaneous bloodborne pathogen transmission",
                           "carbonFootprintKg":  0.048,
                           "landfillPersistenceYears":  450,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#3b82f6",
                                                           "material":  "Medical Polypropylene (PP)",
                                                           "percentage":  68
                                                       },
                                                       {
                                                           "color":  "#60a5fa",
                                                           "material":  "Polyethylene Plunger Core",
                                                           "percentage":  22
                                                       },
                                                       {
                                                           "color":  "#f59e0b",
                                                           "material":  "Silicone Lubricant / Residual Fluids",
                                                           "percentage":  10
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Do not attempt to recap, detach, or bend needle with hands.",
                                               "Drop syringe directly into yellow puncture-resistant sharps container.",
                                               "Autoclave at 121u{00B0}C for 30 min before secondary mechanical shredding."
                                           ],
                           "requiredPPE":  [
                                               "Nitrile Examination Gloves",
                                               "Puncture-Resistant Heavy Apron",
                                               "Face Shield"
                                           ],
                           "audioAlert":  "Warning: Sharps medical syringe detected. Dispose immediately in rigid puncture-proof yellow container.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.9991,
                                                     "percentage":  99.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0007,
                                                     "percentage":  0.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0001,
                                                     "percentage":  0,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0,
                                                     "percentage":  0,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0,
                                                     "percentage":  0,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0,
                                                     "percentage":  0,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0,
                                                     "percentage":  0,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0,
                                                     "percentage":  0,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0,
                                                     "percentage":  0,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0,
                                                     "percentage":  0,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0,
                                                     "percentage":  0,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0,
                                                     "percentage":  0,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0,
                                                     "Glass Equipment":  0.0001,
                                                     "Metal Equipment":  0,
                                                     "Organic Waste":  0,
                                                     "Plastic Equipment":  0,
                                                     "Paper Equipment":  0,
                                                     "Syringe Needles":  0.0007,
                                                     "Gauze":  0,
                                                     "Gloves":  0,
                                                     "Masks":  0,
                                                     "Syringes":  0.9991,
                                                     "Tweezers":  0
                                                 }
                       },
                       {
                           "id":  2,
                           "track_id":  2,
                           "label":  "Glass Equipment",
                           "detectedType":  "Glass Equipment",
                           "category":  "Sharps Waste",
                           "confidence":  0.6804,
                           "box":  [
                                       983,
                                       1333,
                                       1021,
                                       1366
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Secure Containment \u0026 Autoclaving",
                           "recyclable":  "Partial",
                           "recyclingMethod":  "Decontaminate and send to specialist glass recycler.",
                           "impact":  "Severe puncture and laceration risk from broken glass edges.",
                           "compliance":  "Place in rigid puncture-resistant containers. Label clearly.",
                           "overview":  "Laboratory or clinical glassware (flasks, test tubes, slides). Risk of shattering and lacerations.",
                           "hazardIndex":  75,
                           "infectionVector":  "Laceration cuts and percutaneous chemical/biological exposure",
                           "carbonFootprintKg":  0.09,
                           "landfillPersistenceYears":  1000,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#0ea5e9",
                                                           "material":  "Soda-Lime / Borosilicate Glass",
                                                           "percentage":  94
                                                       },
                                                       {
                                                           "color":  "#f59e0b",
                                                           "material":  "Chemical Reagent / Serum Film",
                                                           "percentage":  6
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Place in puncture-proof cardboard or plastic container.",
                                               "Do not exceed fill level beyond 3/4 capacity.",
                                               "Autoclave and send for controlled glass recycling."
                                           ],
                           "requiredPPE":  [
                                               "Cut-Resistant Gloves",
                                               "Safety Glasses"
                                           ],
                           "audioAlert":  "Glass clinical equipment detected. Dispose in puncture-resistant container.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.6804,
                                                     "percentage":  68,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.2194,
                                                     "percentage":  21.9,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0543,
                                                     "percentage":  5.4,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.0287,
                                                     "percentage":  2.9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0047,
                                                     "percentage":  0.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.003,
                                                     "percentage":  0.3,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0025,
                                                     "percentage":  0.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.002,
                                                     "percentage":  0.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0019,
                                                     "percentage":  0.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0017,
                                                     "percentage":  0.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0011,
                                                     "percentage":  0.1,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0003,
                                                     "percentage":  0,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.002,
                                                     "Glass Equipment":  0.6804,
                                                     "Metal Equipment":  0.0047,
                                                     "Organic Waste":  0.0287,
                                                     "Plastic Equipment":  0.2194,
                                                     "Paper Equipment":  0.0025,
                                                     "Syringe Needles":  0.0543,
                                                     "Gauze":  0.003,
                                                     "Gloves":  0.0011,
                                                     "Masks":  0.0003,
                                                     "Syringes":  0.0019,
                                                     "Tweezers":  0.0017
                                                 }
                       },
                       {
                           "id":  3,
                           "track_id":  3,
                           "label":  "Glass Equipment",
                           "detectedType":  "Glass Equipment",
                           "category":  "Sharps Waste",
                           "confidence":  0.6731,
                           "box":  [
                                       469,
                                       610,
                                       750,
                                       787
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Secure Containment \u0026 Autoclaving",
                           "recyclable":  "Partial",
                           "recyclingMethod":  "Decontaminate and send to specialist glass recycler.",
                           "impact":  "Severe puncture and laceration risk from broken glass edges.",
                           "compliance":  "Place in rigid puncture-resistant containers. Label clearly.",
                           "overview":  "Laboratory or clinical glassware (flasks, test tubes, slides). Risk of shattering and lacerations.",
                           "hazardIndex":  75,
                           "infectionVector":  "Laceration cuts and percutaneous chemical/biological exposure",
                           "carbonFootprintKg":  0.09,
                           "landfillPersistenceYears":  1000,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#0ea5e9",
                                                           "material":  "Soda-Lime / Borosilicate Glass",
                                                           "percentage":  94
                                                       },
                                                       {
                                                           "color":  "#f59e0b",
                                                           "material":  "Chemical Reagent / Serum Film",
                                                           "percentage":  6
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Place in puncture-proof cardboard or plastic container.",
                                               "Do not exceed fill level beyond 3/4 capacity.",
                                               "Autoclave and send for controlled glass recycling."
                                           ],
                           "requiredPPE":  [
                                               "Cut-Resistant Gloves",
                                               "Safety Glasses"
                                           ],
                           "audioAlert":  "Glass clinical equipment detected. Dispose in puncture-resistant container.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.6731,
                                                     "percentage":  67.3,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.16,
                                                     "percentage":  16,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.1044,
                                                     "percentage":  10.4,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0476,
                                                     "percentage":  4.8,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0057,
                                                     "percentage":  0.6,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.0038,
                                                     "percentage":  0.4,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0024,
                                                     "percentage":  0.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0016,
                                                     "percentage":  0.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0005,
                                                     "percentage":  0,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0005,
                                                     "percentage":  0,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0003,
                                                     "percentage":  0,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0002,
                                                     "percentage":  0,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0024,
                                                     "Glass Equipment":  0.6731,
                                                     "Metal Equipment":  0.0005,
                                                     "Organic Waste":  0.0038,
                                                     "Plastic Equipment":  0.16,
                                                     "Paper Equipment":  0.0057,
                                                     "Syringe Needles":  0.0476,
                                                     "Gauze":  0.0002,
                                                     "Gloves":  0.0005,
                                                     "Masks":  0.0003,
                                                     "Syringes":  0.1044,
                                                     "Tweezers":  0.0016
                                                 }
                       },
                       {
                           "id":  4,
                           "track_id":  4,
                           "label":  "Organic Waste",
                           "detectedType":  "Organic Waste",
                           "category":  "Biohazard Waste",
                           "confidence":  0.6125,
                           "box":  [
                                       0,
                                       325,
                                       117,
                                       485
                                   ],
                           "color":  "#F97316",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Incineration",
                           "recyclable":  "No",
                           "recyclingMethod":  "None",
                           "impact":  "Biological decomposition vector. Potential pathogenic contamination.",
                           "compliance":  "Bag in yellow biohazard containers. Do not mix with municipal waste.",
                           "overview":  "Organic clinical waste material including biological specimens and contaminated swabs.",
                           "hazardIndex":  70,
                           "infectionVector":  "Biological decomposition and cross-contamination",
                           "carbonFootprintKg":  0.065,
                           "landfillPersistenceYears":  1,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#84cc16",
                                                           "material":  "Organic Biological Material",
                                                           "percentage":  85
                                                       },
                                                       {
                                                           "color":  "#22d3ee",
                                                           "material":  "Moisture / Biological Fluids",
                                                           "percentage":  15
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Place in yellow biohazard container.",
                                               "Seal bags with tamper-evident ties.",
                                               "Route to licensed clinical incineration facility."
                                           ],
                           "requiredPPE":  [
                                               "Nitrile Examination Gloves",
                                               "Surgical Mask"
                                           ],
                           "audioAlert":  "Organic clinical waste detected. Route to Yellow Category biohazard stream.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.6125,
                                                     "percentage":  61.3,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.1616,
                                                     "percentage":  16.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0695,
                                                     "percentage":  7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0424,
                                                     "percentage":  4.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.0413,
                                                     "percentage":  4.1,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0298,
                                                     "percentage":  3,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0192,
                                                     "percentage":  1.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0126,
                                                     "percentage":  1.3,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0051,
                                                     "percentage":  0.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0038,
                                                     "percentage":  0.4,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0014,
                                                     "percentage":  0.1,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0006,
                                                     "percentage":  0.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.1616,
                                                     "Glass Equipment":  0.0126,
                                                     "Metal Equipment":  0.0695,
                                                     "Organic Waste":  0.6125,
                                                     "Plastic Equipment":  0.0413,
                                                     "Paper Equipment":  0.0051,
                                                     "Syringe Needles":  0.0424,
                                                     "Gauze":  0.0298,
                                                     "Gloves":  0.0038,
                                                     "Masks":  0.0014,
                                                     "Syringes":  0.0006,
                                                     "Tweezers":  0.0192
                                                 }
                       },
                       {
                           "id":  5,
                           "track_id":  5,
                           "label":  "Metal Equipment",
                           "detectedType":  "Metal Equipment",
                           "category":  "Sharps Waste",
                           "confidence":  0.5774,
                           "box":  [
                                       127,
                                       977,
                                       312,
                                       1159
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Autoclaving \u0026 Secure Containment",
                           "recyclable":  "Partial",
                           "recyclingMethod":  "Autoclave sterilization then metal recycling.",
                           "impact":  "Lacerations and bloodborne pathogen cross-infection risk.",
                           "compliance":  "Place in puncture-proof metal sharps bins. Seal when 75% full.",
                           "overview":  "Metallic surgical implements, disposable blades, or stainless steel instruments.",
                           "hazardIndex":  80,
                           "infectionVector":  "Lacerations and bloodborne pathogen transmission",
                           "carbonFootprintKg":  0.12,
                           "landfillPersistenceYears":  100,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#64748b",
                                                           "material":  "Martensitic / Austenitic Stainless Steel",
                                                           "percentage":  96
                                                       },
                                                       {
                                                           "color":  "#ef4444",
                                                           "material":  "Trace Biological Contaminant",
                                                           "percentage":  4
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Deposit in heavy-gauge puncture-resistant sharps box.",
                                               "Steam sterilize at 134u{00B0}C for 18 minutes.",
                                               "Recover metal for specialized clinical recycling."
                                           ],
                           "requiredPPE":  [
                                               "Puncture-Resistant Gloves",
                                               "Face Visor"
                                           ],
                           "audioAlert":  "Surgical metal sharps detected. Deposit in rigid puncture-proof bin.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.5774,
                                                     "percentage":  57.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.1887,
                                                     "percentage":  18.9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.1691,
                                                     "percentage":  16.9,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0196,
                                                     "percentage":  2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0174,
                                                     "percentage":  1.7,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0166,
                                                     "percentage":  1.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0066,
                                                     "percentage":  0.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0024,
                                                     "percentage":  0.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0016,
                                                     "percentage":  0.2,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0004,
                                                     "percentage":  0,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0002,
                                                     "percentage":  0,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0001,
                                                     "percentage":  0,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0196,
                                                     "Glass Equipment":  0.0166,
                                                     "Metal Equipment":  0.5774,
                                                     "Organic Waste":  0.1887,
                                                     "Plastic Equipment":  0.1691,
                                                     "Paper Equipment":  0.0174,
                                                     "Syringe Needles":  0.0066,
                                                     "Gauze":  0.0024,
                                                     "Gloves":  0.0004,
                                                     "Masks":  0.0016,
                                                     "Syringes":  0.0001,
                                                     "Tweezers":  0.0002
                                                 }
                       },
                       {
                           "id":  6,
                           "track_id":  6,
                           "label":  "Syringe Needles",
                           "detectedType":  "Syringe Needles",
                           "category":  "Sharps Waste",
                           "confidence":  0.5758,
                           "box":  [
                                       0,
                                       1501,
                                       1018,
                                       1531
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "Critical",
                           "disposalMethod":  "Puncture-Proof Containment followed by Encapsulation",
                           "recyclable":  "No",
                           "recyclingMethod":  "None (Biohazard Sharps)",
                           "impact":  "Extreme sharp laceration hazard and high-risk transmission of bloodborne viruses.",
                           "compliance":  "Dispose immediately in rigid puncture-proof sharps boxes. Never recap or hand-pass needles.",
                           "overview":  "Exposed surgical/hypodermic stainless steel cannula. Highest percutaneous occupational transmission risk for healthcare workers.",
                           "hazardIndex":  96,
                           "infectionVector":  "Direct subcutaneous inoculation of HBV, HCV, and HIV",
                           "carbonFootprintKg":  0.035,
                           "landfillPersistenceYears":  120,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#64748b",
                                                           "material":  "AISI 304 Surgical Stainless Steel",
                                                           "percentage":  76
                                                       },
                                                       {
                                                           "color":  "#3b82f6",
                                                           "material":  "Polypropylene Luer-Lok Hub",
                                                           "percentage":  16
                                                       },
                                                       {
                                                           "color":  "#ef4444",
                                                           "material":  "Blood / Biological Fluid Contaminant",
                                                           "percentage":  8
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Use needle destroyer/cutter immediately at bedside.",
                                               "Never recap, bend, or manipulate exposed needle manually.",
                                               "Rigid sharps container must be sealed and autoclaved when 75% full."
                                           ],
                           "requiredPPE":  [
                                               "Double Nitrile Gloves",
                                               "Cut-Resistant Under-Gloves",
                                               "Safety Goggles"
                                           ],
                           "audioAlert":  "Critical Alert: Exposed needle detected. Extreme puncture hazard. Deposit in rigid sharps box now.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.5758,
                                                     "percentage":  57.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.1165,
                                                     "percentage":  11.6,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0614,
                                                     "percentage":  6.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.0469,
                                                     "percentage":  4.7,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0457,
                                                     "percentage":  4.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0428,
                                                     "percentage":  4.3,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0326,
                                                     "percentage":  3.3,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0248,
                                                     "percentage":  2.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0192,
                                                     "percentage":  1.9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.013,
                                                     "percentage":  1.3,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0125,
                                                     "percentage":  1.2,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0089,
                                                     "percentage":  0.9,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0326,
                                                     "Glass Equipment":  0.0457,
                                                     "Metal Equipment":  0.0428,
                                                     "Organic Waste":  0.1165,
                                                     "Plastic Equipment":  0.0469,
                                                     "Paper Equipment":  0.0248,
                                                     "Syringe Needles":  0.5758,
                                                     "Gauze":  0.0192,
                                                     "Gloves":  0.0125,
                                                     "Masks":  0.0089,
                                                     "Syringes":  0.013,
                                                     "Tweezers":  0.0614
                                                 }
                       },
                       {
                           "id":  7,
                           "track_id":  7,
                           "label":  "Organic Waste",
                           "detectedType":  "Organic Waste",
                           "category":  "Biohazard Waste",
                           "confidence":  0.5711,
                           "box":  [
                                       465,
                                       252,
                                       766,
                                       502
                                   ],
                           "color":  "#F97316",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Incineration",
                           "recyclable":  "No",
                           "recyclingMethod":  "None",
                           "impact":  "Biological decomposition vector. Potential pathogenic contamination.",
                           "compliance":  "Bag in yellow biohazard containers. Do not mix with municipal waste.",
                           "overview":  "Organic clinical waste material including biological specimens and contaminated swabs.",
                           "hazardIndex":  70,
                           "infectionVector":  "Biological decomposition and cross-contamination",
                           "carbonFootprintKg":  0.065,
                           "landfillPersistenceYears":  1,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#84cc16",
                                                           "material":  "Organic Biological Material",
                                                           "percentage":  85
                                                       },
                                                       {
                                                           "color":  "#22d3ee",
                                                           "material":  "Moisture / Biological Fluids",
                                                           "percentage":  15
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Place in yellow biohazard container.",
                                               "Seal bags with tamper-evident ties.",
                                               "Route to licensed clinical incineration facility."
                                           ],
                           "requiredPPE":  [
                                               "Nitrile Examination Gloves",
                                               "Surgical Mask"
                                           ],
                           "audioAlert":  "Organic clinical waste detected. Route to Yellow Category biohazard stream.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.5711,
                                                     "percentage":  57.1,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.1802,
                                                     "percentage":  18,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0889,
                                                     "percentage":  8.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0594,
                                                     "percentage":  5.9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.0409,
                                                     "percentage":  4.1,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0185,
                                                     "percentage":  1.8,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0176,
                                                     "percentage":  1.8,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0077,
                                                     "percentage":  0.8,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0052,
                                                     "percentage":  0.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0045,
                                                     "percentage":  0.4,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0036,
                                                     "percentage":  0.4,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0024,
                                                     "percentage":  0.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.1802,
                                                     "Glass Equipment":  0.0024,
                                                     "Metal Equipment":  0.0077,
                                                     "Organic Waste":  0.5711,
                                                     "Plastic Equipment":  0.0409,
                                                     "Paper Equipment":  0.0185,
                                                     "Syringe Needles":  0.0176,
                                                     "Gauze":  0.0594,
                                                     "Gloves":  0.0045,
                                                     "Masks":  0.0036,
                                                     "Syringes":  0.0052,
                                                     "Tweezers":  0.0889
                                                 }
                       },
                       {
                           "id":  8,
                           "track_id":  8,
                           "label":  "Syringe Needles",
                           "detectedType":  "Syringe Needles",
                           "category":  "Sharps Waste",
                           "confidence":  0.5612,
                           "box":  [
                                       751,
                                       217,
                                       961,
                                       430
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "Critical",
                           "disposalMethod":  "Puncture-Proof Containment followed by Encapsulation",
                           "recyclable":  "No",
                           "recyclingMethod":  "None (Biohazard Sharps)",
                           "impact":  "Extreme sharp laceration hazard and high-risk transmission of bloodborne viruses.",
                           "compliance":  "Dispose immediately in rigid puncture-proof sharps boxes. Never recap or hand-pass needles.",
                           "overview":  "Exposed surgical/hypodermic stainless steel cannula. Highest percutaneous occupational transmission risk for healthcare workers.",
                           "hazardIndex":  96,
                           "infectionVector":  "Direct subcutaneous inoculation of HBV, HCV, and HIV",
                           "carbonFootprintKg":  0.035,
                           "landfillPersistenceYears":  120,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#64748b",
                                                           "material":  "AISI 304 Surgical Stainless Steel",
                                                           "percentage":  76
                                                       },
                                                       {
                                                           "color":  "#3b82f6",
                                                           "material":  "Polypropylene Luer-Lok Hub",
                                                           "percentage":  16
                                                       },
                                                       {
                                                           "color":  "#ef4444",
                                                           "material":  "Blood / Biological Fluid Contaminant",
                                                           "percentage":  8
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Use needle destroyer/cutter immediately at bedside.",
                                               "Never recap, bend, or manipulate exposed needle manually.",
                                               "Rigid sharps container must be sealed and autoclaved when 75% full."
                                           ],
                           "requiredPPE":  [
                                               "Double Nitrile Gloves",
                                               "Cut-Resistant Under-Gloves",
                                               "Safety Goggles"
                                           ],
                           "audioAlert":  "Critical Alert: Exposed needle detected. Extreme puncture hazard. Deposit in rigid sharps box now.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.5612,
                                                     "percentage":  56.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.3161,
                                                     "percentage":  31.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0651,
                                                     "percentage":  6.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.0435,
                                                     "percentage":  4.4,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0066,
                                                     "percentage":  0.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0025,
                                                     "percentage":  0.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0021,
                                                     "percentage":  0.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0009,
                                                     "percentage":  0.1,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.0008,
                                                     "percentage":  0.1,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0005,
                                                     "percentage":  0,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0003,
                                                     "percentage":  0,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0002,
                                                     "percentage":  0,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0651,
                                                     "Glass Equipment":  0.0002,
                                                     "Metal Equipment":  0.0066,
                                                     "Organic Waste":  0.0435,
                                                     "Plastic Equipment":  0.0008,
                                                     "Paper Equipment":  0.0009,
                                                     "Syringe Needles":  0.5612,
                                                     "Gauze":  0.0025,
                                                     "Gloves":  0.0005,
                                                     "Masks":  0.0003,
                                                     "Syringes":  0.0021,
                                                     "Tweezers":  0.3161
                                                 }
                       },
                       {
                           "id":  9,
                           "track_id":  9,
                           "label":  "Body Tissue or Organ",
                           "detectedType":  "Body Tissue or Organ",
                           "category":  "Biohazard Waste",
                           "confidence":  0.5427,
                           "box":  [
                                       489,
                                       227,
                                       711,
                                       327
                                   ],
                           "color":  "#F97316",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "Critical",
                           "disposalMethod":  "High-Temperature Incineration",
                           "recyclable":  "No",
                           "recyclingMethod":  "None",
                           "impact":  "Severe biological infection hazard, rapid decomposition, and pathogenic outbreak vector.",
                           "compliance":  "Double bag in heavy-duty yellow biohazard bags. Incinerate immediately at over 1100u{00B0}C.",
                           "overview":  "Human anatomical tissue, biopsy specimens, or surgical resections. Highly regulated biohazard category.",
                           "hazardIndex":  98,
                           "infectionVector":  "Primary biohazard transmission, systemic pathogens",
                           "carbonFootprintKg":  0.22,
                           "landfillPersistenceYears":  0,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#dc2626",
                                                           "material":  "Organic Cellular Tissue \u0026 Water",
                                                           "percentage":  75
                                                       },
                                                       {
                                                           "color":  "#991b1b",
                                                           "material":  "Biological Blood \u0026 Plasma",
                                                           "percentage":  20
                                                       },
                                                       {
                                                           "color":  "#f87171",
                                                           "material":  "Histological Preservative / Saline",
                                                           "percentage":  5
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Double-bag in heavy gauge yellow biohazard bags.",
                                               "Store in refrigerated holding under 4u{00B0}C if not incinerated immediately.",
                                               "Completely incinerate in twin-chamber high-temperature facility."
                                           ],
                           "requiredPPE":  [
                                               "Heavy-Duty Nitrile Gloves",
                                               "Fluid-Impervious Apron",
                                               "PAPR / N95 Respirator",
                                               "Safety Goggles"
                                           ],
                           "audioAlert":  "Critical Biohazard: Anatomical tissue detected. Double-bag in Yellow Category immediately.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.5427,
                                                     "percentage":  54.3,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.2168,
                                                     "percentage":  21.7,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.1654,
                                                     "percentage":  16.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0171,
                                                     "percentage":  1.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0155,
                                                     "percentage":  1.6,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.0111,
                                                     "percentage":  1.1,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0107,
                                                     "percentage":  1.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0085,
                                                     "percentage":  0.8,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0066,
                                                     "percentage":  0.7,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0024,
                                                     "percentage":  0.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0022,
                                                     "percentage":  0.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0011,
                                                     "percentage":  0.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.5427,
                                                     "Glass Equipment":  0.0011,
                                                     "Metal Equipment":  0.0085,
                                                     "Organic Waste":  0.2168,
                                                     "Plastic Equipment":  0.0111,
                                                     "Paper Equipment":  0.0022,
                                                     "Syringe Needles":  0.0171,
                                                     "Gauze":  0.1654,
                                                     "Gloves":  0.0155,
                                                     "Masks":  0.0066,
                                                     "Syringes":  0.0024,
                                                     "Tweezers":  0.0107
                                                 }
                       },
                       {
                           "id":  10,
                           "track_id":  10,
                           "label":  "Body Tissue or Organ",
                           "detectedType":  "Body Tissue or Organ",
                           "category":  "Biohazard Waste",
                           "confidence":  0.5318,
                           "box":  [
                                       801,
                                       630,
                                       874,
                                       1015
                                   ],
                           "color":  "#F97316",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "Critical",
                           "disposalMethod":  "High-Temperature Incineration",
                           "recyclable":  "No",
                           "recyclingMethod":  "None",
                           "impact":  "Severe biological infection hazard, rapid decomposition, and pathogenic outbreak vector.",
                           "compliance":  "Double bag in heavy-duty yellow biohazard bags. Incinerate immediately at over 1100u{00B0}C.",
                           "overview":  "Human anatomical tissue, biopsy specimens, or surgical resections. Highly regulated biohazard category.",
                           "hazardIndex":  98,
                           "infectionVector":  "Primary biohazard transmission, systemic pathogens",
                           "carbonFootprintKg":  0.22,
                           "landfillPersistenceYears":  0,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#dc2626",
                                                           "material":  "Organic Cellular Tissue \u0026 Water",
                                                           "percentage":  75
                                                       },
                                                       {
                                                           "color":  "#991b1b",
                                                           "material":  "Biological Blood \u0026 Plasma",
                                                           "percentage":  20
                                                       },
                                                       {
                                                           "color":  "#f87171",
                                                           "material":  "Histological Preservative / Saline",
                                                           "percentage":  5
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Double-bag in heavy gauge yellow biohazard bags.",
                                               "Store in refrigerated holding under 4u{00B0}C if not incinerated immediately.",
                                               "Completely incinerate in twin-chamber high-temperature facility."
                                           ],
                           "requiredPPE":  [
                                               "Heavy-Duty Nitrile Gloves",
                                               "Fluid-Impervious Apron",
                                               "PAPR / N95 Respirator",
                                               "Safety Goggles"
                                           ],
                           "audioAlert":  "Critical Biohazard: Anatomical tissue detected. Double-bag in Yellow Category immediately.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.5318,
                                                     "percentage":  53.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.2563,
                                                     "percentage":  25.6,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0522,
                                                     "percentage":  5.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0387,
                                                     "percentage":  3.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0288,
                                                     "percentage":  2.9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.019,
                                                     "percentage":  1.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0187,
                                                     "percentage":  1.9,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0147,
                                                     "percentage":  1.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0142,
                                                     "percentage":  1.4,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.012,
                                                     "percentage":  1.2,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0089,
                                                     "percentage":  0.9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0046,
                                                     "percentage":  0.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.5318,
                                                     "Glass Equipment":  0.0046,
                                                     "Metal Equipment":  0.0522,
                                                     "Organic Waste":  0.2563,
                                                     "Plastic Equipment":  0.012,
                                                     "Paper Equipment":  0.0089,
                                                     "Syringe Needles":  0.0387,
                                                     "Gauze":  0.0288,
                                                     "Gloves":  0.0142,
                                                     "Masks":  0.0187,
                                                     "Syringes":  0.0147,
                                                     "Tweezers":  0.019
                                                 }
                       },
                       {
                           "id":  11,
                           "track_id":  11,
                           "label":  "Glass Equipment",
                           "detectedType":  "Glass Equipment",
                           "category":  "Sharps Waste",
                           "confidence":  0.5306,
                           "box":  [
                                       125,
                                       1322,
                                       942,
                                       1420
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Secure Containment \u0026 Autoclaving",
                           "recyclable":  "Partial",
                           "recyclingMethod":  "Decontaminate and send to specialist glass recycler.",
                           "impact":  "Severe puncture and laceration risk from broken glass edges.",
                           "compliance":  "Place in rigid puncture-resistant containers. Label clearly.",
                           "overview":  "Laboratory or clinical glassware (flasks, test tubes, slides). Risk of shattering and lacerations.",
                           "hazardIndex":  75,
                           "infectionVector":  "Laceration cuts and percutaneous chemical/biological exposure",
                           "carbonFootprintKg":  0.09,
                           "landfillPersistenceYears":  1000,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#0ea5e9",
                                                           "material":  "Soda-Lime / Borosilicate Glass",
                                                           "percentage":  94
                                                       },
                                                       {
                                                           "color":  "#f59e0b",
                                                           "material":  "Chemical Reagent / Serum Film",
                                                           "percentage":  6
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Place in puncture-proof cardboard or plastic container.",
                                               "Do not exceed fill level beyond 3/4 capacity.",
                                               "Autoclave and send for controlled glass recycling."
                                           ],
                           "requiredPPE":  [
                                               "Cut-Resistant Gloves",
                                               "Safety Glasses"
                                           ],
                           "audioAlert":  "Glass clinical equipment detected. Dispose in puncture-resistant container.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.5306,
                                                     "percentage":  53.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.1831,
                                                     "percentage":  18.3,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0801,
                                                     "percentage":  8,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.0514,
                                                     "percentage":  5.1,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.0512,
                                                     "percentage":  5.1,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0336,
                                                     "percentage":  3.4,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0287,
                                                     "percentage":  2.9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.019,
                                                     "percentage":  1.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0069,
                                                     "percentage":  0.7,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0068,
                                                     "percentage":  0.7,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0056,
                                                     "percentage":  0.6,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.003,
                                                     "percentage":  0.3,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0056,
                                                     "Glass Equipment":  0.5306,
                                                     "Metal Equipment":  0.1831,
                                                     "Organic Waste":  0.0514,
                                                     "Plastic Equipment":  0.0512,
                                                     "Paper Equipment":  0.0287,
                                                     "Syringe Needles":  0.0336,
                                                     "Gauze":  0.0068,
                                                     "Gloves":  0.0069,
                                                     "Masks":  0.0801,
                                                     "Syringes":  0.019,
                                                     "Tweezers":  0.003
                                                 }
                       },
                       {
                           "id":  12,
                           "track_id":  12,
                           "label":  "Plastic Equipment",
                           "detectedType":  "Plastic Equipment",
                           "category":  "Recyclable Waste",
                           "confidence":  0.52,
                           "box":  [
                                       607,
                                       494,
                                       756,
                                       649
                                   ],
                           "color":  "#3B82F6",
                           "colorBin":  "Blue Category",
                           "riskLevel":  "Low",
                           "disposalMethod":  "Decontaminate then Shredding \u0026 Polymer Recycling",
                           "recyclable":  "Yes",
                           "recyclingMethod":  "Polymer pelletization for non-clinical plastics",
                           "impact":  "Reduces carbon footprint. Saves raw material oil extraction.",
                           "compliance":  "Ensure not contaminated. Sanitize before placing in blue bin.",
                           "overview":  "Clean non-clinical plastic apparatus, packaging, or measuring cups. Prime candidate for sustainable recycling.",
                           "hazardIndex":  18,
                           "infectionVector":  "Non-hazardous surface contaminants (Low Risk)",
                           "carbonFootprintKg":  0.032,
                           "landfillPersistenceYears":  450,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#3b82f6",
                                                           "material":  "High-Density Polyethylene (HDPE)",
                                                           "percentage":  60
                                                       },
                                                       {
                                                           "color":  "#60a5fa",
                                                           "material":  "Polypropylene (PP)",
                                                           "percentage":  35
                                                       },
                                                       {
                                                           "color":  "#94a3b8",
                                                           "material":  "Inert Paper Label / Adhesive",
                                                           "percentage":  5
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Verify absence of blood or chemical contamination.",
                                               "Deposit in Blue Category clean plastic container.",
                                               "Compress and bale for circular polymer recycling."
                                           ],
                           "requiredPPE":  [
                                               "General Handling Gloves"
                                           ],
                           "audioAlert":  "Recyclable plastic apparatus detected. Place in Blue Category recycling.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.52,
                                                     "percentage":  52,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.3427,
                                                     "percentage":  34.3,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0585,
                                                     "percentage":  5.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0195,
                                                     "percentage":  2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.019,
                                                     "percentage":  1.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0186,
                                                     "percentage":  1.9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0099,
                                                     "percentage":  1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0073,
                                                     "percentage":  0.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0035,
                                                     "percentage":  0.4,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0005,
                                                     "percentage":  0,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0002,
                                                     "percentage":  0,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0002,
                                                     "percentage":  0,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0035,
                                                     "Glass Equipment":  0.019,
                                                     "Metal Equipment":  0.0585,
                                                     "Organic Waste":  0.3427,
                                                     "Plastic Equipment":  0.52,
                                                     "Paper Equipment":  0.0195,
                                                     "Syringe Needles":  0.0099,
                                                     "Gauze":  0.0186,
                                                     "Gloves":  0.0005,
                                                     "Masks":  0.0002,
                                                     "Syringes":  0.0002,
                                                     "Tweezers":  0.0073
                                                 }
                       },
                       {
                           "id":  13,
                           "track_id":  13,
                           "label":  "Body Tissue or Organ",
                           "detectedType":  "Body Tissue or Organ",
                           "category":  "Biohazard Waste",
                           "confidence":  0.5097,
                           "box":  [
                                       882,
                                       526,
                                       961,
                                       1068
                                   ],
                           "color":  "#F97316",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "Critical",
                           "disposalMethod":  "High-Temperature Incineration",
                           "recyclable":  "No",
                           "recyclingMethod":  "None",
                           "impact":  "Severe biological infection hazard, rapid decomposition, and pathogenic outbreak vector.",
                           "compliance":  "Double bag in heavy-duty yellow biohazard bags. Incinerate immediately at over 1100u{00B0}C.",
                           "overview":  "Human anatomical tissue, biopsy specimens, or surgical resections. Highly regulated biohazard category.",
                           "hazardIndex":  98,
                           "infectionVector":  "Primary biohazard transmission, systemic pathogens",
                           "carbonFootprintKg":  0.22,
                           "landfillPersistenceYears":  0,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#dc2626",
                                                           "material":  "Organic Cellular Tissue \u0026 Water",
                                                           "percentage":  75
                                                       },
                                                       {
                                                           "color":  "#991b1b",
                                                           "material":  "Biological Blood \u0026 Plasma",
                                                           "percentage":  20
                                                       },
                                                       {
                                                           "color":  "#f87171",
                                                           "material":  "Histological Preservative / Saline",
                                                           "percentage":  5
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Double-bag in heavy gauge yellow biohazard bags.",
                                               "Store in refrigerated holding under 4u{00B0}C if not incinerated immediately.",
                                               "Completely incinerate in twin-chamber high-temperature facility."
                                           ],
                           "requiredPPE":  [
                                               "Heavy-Duty Nitrile Gloves",
                                               "Fluid-Impervious Apron",
                                               "PAPR / N95 Respirator",
                                               "Safety Goggles"
                                           ],
                           "audioAlert":  "Critical Biohazard: Anatomical tissue detected. Double-bag in Yellow Category immediately.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.5097,
                                                     "percentage":  51,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.2659,
                                                     "percentage":  26.6,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0455,
                                                     "percentage":  4.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0412,
                                                     "percentage":  4.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0354,
                                                     "percentage":  3.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.028,
                                                     "percentage":  2.8,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0193,
                                                     "percentage":  1.9,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0189,
                                                     "percentage":  1.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0182,
                                                     "percentage":  1.8,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0066,
                                                     "percentage":  0.7,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0059,
                                                     "percentage":  0.6,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.0053,
                                                     "percentage":  0.5,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.5097,
                                                     "Glass Equipment":  0.0189,
                                                     "Metal Equipment":  0.0354,
                                                     "Organic Waste":  0.2659,
                                                     "Plastic Equipment":  0.0053,
                                                     "Paper Equipment":  0.0059,
                                                     "Syringe Needles":  0.028,
                                                     "Gauze":  0.0182,
                                                     "Gloves":  0.0066,
                                                     "Masks":  0.0193,
                                                     "Syringes":  0.0455,
                                                     "Tweezers":  0.0412
                                                 }
                       },
                       {
                           "id":  14,
                           "track_id":  14,
                           "label":  "Plastic Equipment",
                           "detectedType":  "Plastic Equipment",
                           "category":  "Recyclable Waste",
                           "confidence":  0.4772,
                           "box":  [
                                       797,
                                       1349,
                                       830,
                                       1380
                                   ],
                           "color":  "#3B82F6",
                           "colorBin":  "Blue Category",
                           "riskLevel":  "Low",
                           "disposalMethod":  "Decontaminate then Shredding \u0026 Polymer Recycling",
                           "recyclable":  "Yes",
                           "recyclingMethod":  "Polymer pelletization for non-clinical plastics",
                           "impact":  "Reduces carbon footprint. Saves raw material oil extraction.",
                           "compliance":  "Ensure not contaminated. Sanitize before placing in blue bin.",
                           "overview":  "Clean non-clinical plastic apparatus, packaging, or measuring cups. Prime candidate for sustainable recycling.",
                           "hazardIndex":  18,
                           "infectionVector":  "Non-hazardous surface contaminants (Low Risk)",
                           "carbonFootprintKg":  0.032,
                           "landfillPersistenceYears":  450,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#3b82f6",
                                                           "material":  "High-Density Polyethylene (HDPE)",
                                                           "percentage":  60
                                                       },
                                                       {
                                                           "color":  "#60a5fa",
                                                           "material":  "Polypropylene (PP)",
                                                           "percentage":  35
                                                       },
                                                       {
                                                           "color":  "#94a3b8",
                                                           "material":  "Inert Paper Label / Adhesive",
                                                           "percentage":  5
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Verify absence of blood or chemical contamination.",
                                               "Deposit in Blue Category clean plastic container.",
                                               "Compress and bale for circular polymer recycling."
                                           ],
                           "requiredPPE":  [
                                               "General Handling Gloves"
                                           ],
                           "audioAlert":  "Recyclable plastic apparatus detected. Place in Blue Category recycling.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.4772,
                                                     "percentage":  47.7,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.1467,
                                                     "percentage":  14.7,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.1023,
                                                     "percentage":  10.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0948,
                                                     "percentage":  9.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0706,
                                                     "percentage":  7.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.041,
                                                     "percentage":  4.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.027,
                                                     "percentage":  2.7,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0119,
                                                     "percentage":  1.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0117,
                                                     "percentage":  1.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.01,
                                                     "percentage":  1,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0044,
                                                     "percentage":  0.4,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0022,
                                                     "percentage":  0.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.1023,
                                                     "Glass Equipment":  0.0948,
                                                     "Metal Equipment":  0.041,
                                                     "Organic Waste":  0.1467,
                                                     "Plastic Equipment":  0.4772,
                                                     "Paper Equipment":  0.0117,
                                                     "Syringe Needles":  0.0706,
                                                     "Gauze":  0.027,
                                                     "Gloves":  0.01,
                                                     "Masks":  0.0044,
                                                     "Syringes":  0.0119,
                                                     "Tweezers":  0.0022
                                                 }
                       },
                       {
                           "id":  15,
                           "track_id":  15,
                           "label":  "Glass Equipment",
                           "detectedType":  "Glass Equipment",
                           "category":  "Sharps Waste",
                           "confidence":  0.4378,
                           "box":  [
                                       0,
                                       106,
                                       380,
                                       169
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Secure Containment \u0026 Autoclaving",
                           "recyclable":  "Partial",
                           "recyclingMethod":  "Decontaminate and send to specialist glass recycler.",
                           "impact":  "Severe puncture and laceration risk from broken glass edges.",
                           "compliance":  "Place in rigid puncture-resistant containers. Label clearly.",
                           "overview":  "Laboratory or clinical glassware (flasks, test tubes, slides). Risk of shattering and lacerations.",
                           "hazardIndex":  75,
                           "infectionVector":  "Laceration cuts and percutaneous chemical/biological exposure",
                           "carbonFootprintKg":  0.09,
                           "landfillPersistenceYears":  1000,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#0ea5e9",
                                                           "material":  "Soda-Lime / Borosilicate Glass",
                                                           "percentage":  94
                                                       },
                                                       {
                                                           "color":  "#f59e0b",
                                                           "material":  "Chemical Reagent / Serum Film",
                                                           "percentage":  6
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Place in puncture-proof cardboard or plastic container.",
                                               "Do not exceed fill level beyond 3/4 capacity.",
                                               "Autoclave and send for controlled glass recycling."
                                           ],
                           "requiredPPE":  [
                                               "Cut-Resistant Gloves",
                                               "Safety Glasses"
                                           ],
                           "audioAlert":  "Glass clinical equipment detected. Dispose in puncture-resistant container.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.4378,
                                                     "percentage":  43.8,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0925,
                                                     "percentage":  9.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.092,
                                                     "percentage":  9.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0897,
                                                     "percentage":  9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.068,
                                                     "percentage":  6.8,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0605,
                                                     "percentage":  6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.046,
                                                     "percentage":  4.6,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0322,
                                                     "percentage":  3.2,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0245,
                                                     "percentage":  2.4,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0227,
                                                     "percentage":  2.3,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0218,
                                                     "percentage":  2.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0124,
                                                     "percentage":  1.2,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0245,
                                                     "Glass Equipment":  0.4378,
                                                     "Metal Equipment":  0.0925,
                                                     "Organic Waste":  0.046,
                                                     "Plastic Equipment":  0.068,
                                                     "Paper Equipment":  0.0897,
                                                     "Syringe Needles":  0.0605,
                                                     "Gauze":  0.0218,
                                                     "Gloves":  0.0124,
                                                     "Masks":  0.0322,
                                                     "Syringes":  0.0227,
                                                     "Tweezers":  0.092
                                                 }
                       },
                       {
                           "id":  16,
                           "track_id":  16,
                           "label":  "Plastic Equipment",
                           "detectedType":  "Plastic Equipment",
                           "category":  "Recyclable Waste",
                           "confidence":  0.43,
                           "box":  [
                                       33,
                                       1089,
                                       233,
                                       1278
                                   ],
                           "color":  "#3B82F6",
                           "colorBin":  "Blue Category",
                           "riskLevel":  "Low",
                           "disposalMethod":  "Decontaminate then Shredding \u0026 Polymer Recycling",
                           "recyclable":  "Yes",
                           "recyclingMethod":  "Polymer pelletization for non-clinical plastics",
                           "impact":  "Reduces carbon footprint. Saves raw material oil extraction.",
                           "compliance":  "Ensure not contaminated. Sanitize before placing in blue bin.",
                           "overview":  "Clean non-clinical plastic apparatus, packaging, or measuring cups. Prime candidate for sustainable recycling.",
                           "hazardIndex":  18,
                           "infectionVector":  "Non-hazardous surface contaminants (Low Risk)",
                           "carbonFootprintKg":  0.032,
                           "landfillPersistenceYears":  450,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#3b82f6",
                                                           "material":  "High-Density Polyethylene (HDPE)",
                                                           "percentage":  60
                                                       },
                                                       {
                                                           "color":  "#60a5fa",
                                                           "material":  "Polypropylene (PP)",
                                                           "percentage":  35
                                                       },
                                                       {
                                                           "color":  "#94a3b8",
                                                           "material":  "Inert Paper Label / Adhesive",
                                                           "percentage":  5
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Verify absence of blood or chemical contamination.",
                                               "Deposit in Blue Category clean plastic container.",
                                               "Compress and bale for circular polymer recycling."
                                           ],
                           "requiredPPE":  [
                                               "General Handling Gloves"
                                           ],
                           "audioAlert":  "Recyclable plastic apparatus detected. Place in Blue Category recycling.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.43,
                                                     "percentage":  43,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.2855,
                                                     "percentage":  28.6,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.1496,
                                                     "percentage":  15,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0868,
                                                     "percentage":  8.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.019,
                                                     "percentage":  1.9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0142,
                                                     "percentage":  1.4,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0042,
                                                     "percentage":  0.4,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0037,
                                                     "percentage":  0.4,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0031,
                                                     "percentage":  0.3,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0019,
                                                     "percentage":  0.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0017,
                                                     "percentage":  0.2,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0004,
                                                     "percentage":  0,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.019,
                                                     "Glass Equipment":  0.0042,
                                                     "Metal Equipment":  0.0868,
                                                     "Organic Waste":  0.2855,
                                                     "Plastic Equipment":  0.43,
                                                     "Paper Equipment":  0.1496,
                                                     "Syringe Needles":  0.0142,
                                                     "Gauze":  0.0019,
                                                     "Gloves":  0.0017,
                                                     "Masks":  0.0031,
                                                     "Syringes":  0.0004,
                                                     "Tweezers":  0.0037
                                                 }
                       },
                       {
                           "id":  17,
                           "track_id":  17,
                           "label":  "Organic Waste",
                           "detectedType":  "Organic Waste",
                           "category":  "Biohazard Waste",
                           "confidence":  0.4132,
                           "box":  [
                                       565,
                                       305,
                                       709,
                                       437
                                   ],
                           "color":  "#F97316",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Incineration",
                           "recyclable":  "No",
                           "recyclingMethod":  "None",
                           "impact":  "Biological decomposition vector. Potential pathogenic contamination.",
                           "compliance":  "Bag in yellow biohazard containers. Do not mix with municipal waste.",
                           "overview":  "Organic clinical waste material including biological specimens and contaminated swabs.",
                           "hazardIndex":  70,
                           "infectionVector":  "Biological decomposition and cross-contamination",
                           "carbonFootprintKg":  0.065,
                           "landfillPersistenceYears":  1,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#84cc16",
                                                           "material":  "Organic Biological Material",
                                                           "percentage":  85
                                                       },
                                                       {
                                                           "color":  "#22d3ee",
                                                           "material":  "Moisture / Biological Fluids",
                                                           "percentage":  15
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Place in yellow biohazard container.",
                                               "Seal bags with tamper-evident ties.",
                                               "Route to licensed clinical incineration facility."
                                           ],
                           "requiredPPE":  [
                                               "Nitrile Examination Gloves",
                                               "Surgical Mask"
                                           ],
                           "audioAlert":  "Organic clinical waste detected. Route to Yellow Category biohazard stream.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.4132,
                                                     "percentage":  41.3,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.3077,
                                                     "percentage":  30.8,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.1616,
                                                     "percentage":  16.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0438,
                                                     "percentage":  4.4,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0177,
                                                     "percentage":  1.8,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.0168,
                                                     "percentage":  1.7,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0152,
                                                     "percentage":  1.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0093,
                                                     "percentage":  0.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0052,
                                                     "percentage":  0.5,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0052,
                                                     "percentage":  0.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0029,
                                                     "percentage":  0.3,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0015,
                                                     "percentage":  0.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.3077,
                                                     "Glass Equipment":  0.0015,
                                                     "Metal Equipment":  0.0093,
                                                     "Organic Waste":  0.4132,
                                                     "Plastic Equipment":  0.0168,
                                                     "Paper Equipment":  0.0052,
                                                     "Syringe Needles":  0.0152,
                                                     "Gauze":  0.1616,
                                                     "Gloves":  0.0177,
                                                     "Masks":  0.0052,
                                                     "Syringes":  0.0029,
                                                     "Tweezers":  0.0438
                                                 }
                       },
                       {
                           "id":  18,
                           "track_id":  18,
                           "label":  "Glass Equipment",
                           "detectedType":  "Glass Equipment",
                           "category":  "Sharps Waste",
                           "confidence":  0.4007,
                           "box":  [
                                       921,
                                       69,
                                       1200,
                                       141
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Secure Containment \u0026 Autoclaving",
                           "recyclable":  "Partial",
                           "recyclingMethod":  "Decontaminate and send to specialist glass recycler.",
                           "impact":  "Severe puncture and laceration risk from broken glass edges.",
                           "compliance":  "Place in rigid puncture-resistant containers. Label clearly.",
                           "overview":  "Laboratory or clinical glassware (flasks, test tubes, slides). Risk of shattering and lacerations.",
                           "hazardIndex":  75,
                           "infectionVector":  "Laceration cuts and percutaneous chemical/biological exposure",
                           "carbonFootprintKg":  0.09,
                           "landfillPersistenceYears":  1000,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#0ea5e9",
                                                           "material":  "Soda-Lime / Borosilicate Glass",
                                                           "percentage":  94
                                                       },
                                                       {
                                                           "color":  "#f59e0b",
                                                           "material":  "Chemical Reagent / Serum Film",
                                                           "percentage":  6
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Place in puncture-proof cardboard or plastic container.",
                                               "Do not exceed fill level beyond 3/4 capacity.",
                                               "Autoclave and send for controlled glass recycling."
                                           ],
                           "requiredPPE":  [
                                               "Cut-Resistant Gloves",
                                               "Safety Glasses"
                                           ],
                           "audioAlert":  "Glass clinical equipment detected. Dispose in puncture-resistant container.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.4007,
                                                     "percentage":  40.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.2103,
                                                     "percentage":  21,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0848,
                                                     "percentage":  8.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.0846,
                                                     "percentage":  8.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0668,
                                                     "percentage":  6.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0369,
                                                     "percentage":  3.7,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0351,
                                                     "percentage":  3.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0296,
                                                     "percentage":  3,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.022,
                                                     "percentage":  2.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0142,
                                                     "percentage":  1.4,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0078,
                                                     "percentage":  0.8,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0071,
                                                     "percentage":  0.7,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0296,
                                                     "Glass Equipment":  0.4007,
                                                     "Metal Equipment":  0.0848,
                                                     "Organic Waste":  0.0846,
                                                     "Plastic Equipment":  0.2103,
                                                     "Paper Equipment":  0.0351,
                                                     "Syringe Needles":  0.0668,
                                                     "Gauze":  0.0369,
                                                     "Gloves":  0.0071,
                                                     "Masks":  0.0142,
                                                     "Syringes":  0.0078,
                                                     "Tweezers":  0.022
                                                 }
                       },
                       {
                           "id":  19,
                           "track_id":  19,
                           "label":  "Body Tissue or Organ",
                           "detectedType":  "Body Tissue or Organ",
                           "category":  "Biohazard Waste",
                           "confidence":  0.4,
                           "box":  [
                                       970,
                                       460,
                                       1049,
                                       724
                                   ],
                           "color":  "#F97316",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "Critical",
                           "disposalMethod":  "High-Temperature Incineration",
                           "recyclable":  "No",
                           "recyclingMethod":  "None",
                           "impact":  "Severe biological infection hazard, rapid decomposition, and pathogenic outbreak vector.",
                           "compliance":  "Double bag in heavy-duty yellow biohazard bags. Incinerate immediately at over 1100u{00B0}C.",
                           "overview":  "Human anatomical tissue, biopsy specimens, or surgical resections. Highly regulated biohazard category.",
                           "hazardIndex":  98,
                           "infectionVector":  "Primary biohazard transmission, systemic pathogens",
                           "carbonFootprintKg":  0.22,
                           "landfillPersistenceYears":  0,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#dc2626",
                                                           "material":  "Organic Cellular Tissue \u0026 Water",
                                                           "percentage":  75
                                                       },
                                                       {
                                                           "color":  "#991b1b",
                                                           "material":  "Biological Blood \u0026 Plasma",
                                                           "percentage":  20
                                                       },
                                                       {
                                                           "color":  "#f87171",
                                                           "material":  "Histological Preservative / Saline",
                                                           "percentage":  5
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Double-bag in heavy gauge yellow biohazard bags.",
                                               "Store in refrigerated holding under 4u{00B0}C if not incinerated immediately.",
                                               "Completely incinerate in twin-chamber high-temperature facility."
                                           ],
                           "requiredPPE":  [
                                               "Heavy-Duty Nitrile Gloves",
                                               "Fluid-Impervious Apron",
                                               "PAPR / N95 Respirator",
                                               "Safety Goggles"
                                           ],
                           "audioAlert":  "Critical Biohazard: Anatomical tissue detected. Double-bag in Yellow Category immediately.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.4,
                                                     "percentage":  40,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.3535,
                                                     "percentage":  35.4,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.1287,
                                                     "percentage":  12.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0656,
                                                     "percentage":  6.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0161,
                                                     "percentage":  1.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0081,
                                                     "percentage":  0.8,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0067,
                                                     "percentage":  0.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0066,
                                                     "percentage":  0.7,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0062,
                                                     "percentage":  0.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0047,
                                                     "percentage":  0.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.0028,
                                                     "percentage":  0.3,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0011,
                                                     "percentage":  0.1,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.4,
                                                     "Glass Equipment":  0.0067,
                                                     "Metal Equipment":  0.1287,
                                                     "Organic Waste":  0.3535,
                                                     "Plastic Equipment":  0.0028,
                                                     "Paper Equipment":  0.0011,
                                                     "Syringe Needles":  0.0656,
                                                     "Gauze":  0.0047,
                                                     "Gloves":  0.0081,
                                                     "Masks":  0.0066,
                                                     "Syringes":  0.0161,
                                                     "Tweezers":  0.0062
                                                 }
                       },
                       {
                           "id":  20,
                           "track_id":  20,
                           "label":  "Syringe Needles",
                           "detectedType":  "Syringe Needles",
                           "category":  "Sharps Waste",
                           "confidence":  0.3849,
                           "box":  [
                                       212,
                                       1343,
                                       555,
                                       1403
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "Critical",
                           "disposalMethod":  "Puncture-Proof Containment followed by Encapsulation",
                           "recyclable":  "No",
                           "recyclingMethod":  "None (Biohazard Sharps)",
                           "impact":  "Extreme sharp laceration hazard and high-risk transmission of bloodborne viruses.",
                           "compliance":  "Dispose immediately in rigid puncture-proof sharps boxes. Never recap or hand-pass needles.",
                           "overview":  "Exposed surgical/hypodermic stainless steel cannula. Highest percutaneous occupational transmission risk for healthcare workers.",
                           "hazardIndex":  96,
                           "infectionVector":  "Direct subcutaneous inoculation of HBV, HCV, and HIV",
                           "carbonFootprintKg":  0.035,
                           "landfillPersistenceYears":  120,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#64748b",
                                                           "material":  "AISI 304 Surgical Stainless Steel",
                                                           "percentage":  76
                                                       },
                                                       {
                                                           "color":  "#3b82f6",
                                                           "material":  "Polypropylene Luer-Lok Hub",
                                                           "percentage":  16
                                                       },
                                                       {
                                                           "color":  "#ef4444",
                                                           "material":  "Blood / Biological Fluid Contaminant",
                                                           "percentage":  8
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Use needle destroyer/cutter immediately at bedside.",
                                               "Never recap, bend, or manipulate exposed needle manually.",
                                               "Rigid sharps container must be sealed and autoclaved when 75% full."
                                           ],
                           "requiredPPE":  [
                                               "Double Nitrile Gloves",
                                               "Cut-Resistant Under-Gloves",
                                               "Safety Goggles"
                                           ],
                           "audioAlert":  "Critical Alert: Exposed needle detected. Extreme puncture hazard. Deposit in rigid sharps box now.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.3849,
                                                     "percentage":  38.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.1953,
                                                     "percentage":  19.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.088,
                                                     "percentage":  8.8,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0879,
                                                     "percentage":  8.8,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0497,
                                                     "percentage":  5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.0497,
                                                     "percentage":  5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0376,
                                                     "percentage":  3.8,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0372,
                                                     "percentage":  3.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0211,
                                                     "percentage":  2.1,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0205,
                                                     "percentage":  2.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0142,
                                                     "percentage":  1.4,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0138,
                                                     "percentage":  1.4,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0376,
                                                     "Glass Equipment":  0.1953,
                                                     "Metal Equipment":  0.0879,
                                                     "Organic Waste":  0.0497,
                                                     "Plastic Equipment":  0.088,
                                                     "Paper Equipment":  0.0497,
                                                     "Syringe Needles":  0.3849,
                                                     "Gauze":  0.0211,
                                                     "Gloves":  0.0138,
                                                     "Masks":  0.0142,
                                                     "Syringes":  0.0205,
                                                     "Tweezers":  0.0372
                                                 }
                       },
                       {
                           "id":  21,
                           "track_id":  21,
                           "label":  "Syringe Needles",
                           "detectedType":  "Syringe Needles",
                           "category":  "Sharps Waste",
                           "confidence":  0.3513,
                           "box":  [
                                       0,
                                       0,
                                       690,
                                       35
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "Critical",
                           "disposalMethod":  "Puncture-Proof Containment followed by Encapsulation",
                           "recyclable":  "No",
                           "recyclingMethod":  "None (Biohazard Sharps)",
                           "impact":  "Extreme sharp laceration hazard and high-risk transmission of bloodborne viruses.",
                           "compliance":  "Dispose immediately in rigid puncture-proof sharps boxes. Never recap or hand-pass needles.",
                           "overview":  "Exposed surgical/hypodermic stainless steel cannula. Highest percutaneous occupational transmission risk for healthcare workers.",
                           "hazardIndex":  96,
                           "infectionVector":  "Direct subcutaneous inoculation of HBV, HCV, and HIV",
                           "carbonFootprintKg":  0.035,
                           "landfillPersistenceYears":  120,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#64748b",
                                                           "material":  "AISI 304 Surgical Stainless Steel",
                                                           "percentage":  76
                                                       },
                                                       {
                                                           "color":  "#3b82f6",
                                                           "material":  "Polypropylene Luer-Lok Hub",
                                                           "percentage":  16
                                                       },
                                                       {
                                                           "color":  "#ef4444",
                                                           "material":  "Blood / Biological Fluid Contaminant",
                                                           "percentage":  8
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Use needle destroyer/cutter immediately at bedside.",
                                               "Never recap, bend, or manipulate exposed needle manually.",
                                               "Rigid sharps container must be sealed and autoclaved when 75% full."
                                           ],
                           "requiredPPE":  [
                                               "Double Nitrile Gloves",
                                               "Cut-Resistant Under-Gloves",
                                               "Safety Goggles"
                                           ],
                           "audioAlert":  "Critical Alert: Exposed needle detected. Extreme puncture hazard. Deposit in rigid sharps box now.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.3513,
                                                     "percentage":  35.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.1675,
                                                     "percentage":  16.8,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.1294,
                                                     "percentage":  12.9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.0825,
                                                     "percentage":  8.2,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0762,
                                                     "percentage":  7.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0437,
                                                     "percentage":  4.4,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0384,
                                                     "percentage":  3.8,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0363,
                                                     "percentage":  3.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0297,
                                                     "percentage":  3,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0184,
                                                     "percentage":  1.8,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0183,
                                                     "percentage":  1.8,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0084,
                                                     "percentage":  0.8,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0384,
                                                     "Glass Equipment":  0.1675,
                                                     "Metal Equipment":  0.0363,
                                                     "Organic Waste":  0.1294,
                                                     "Plastic Equipment":  0.0825,
                                                     "Paper Equipment":  0.0437,
                                                     "Syringe Needles":  0.3513,
                                                     "Gauze":  0.0297,
                                                     "Gloves":  0.0184,
                                                     "Masks":  0.0084,
                                                     "Syringes":  0.0183,
                                                     "Tweezers":  0.0762
                                                 }
                       },
                       {
                           "id":  22,
                           "track_id":  22,
                           "label":  "Glass Equipment",
                           "detectedType":  "Glass Equipment",
                           "category":  "Sharps Waste",
                           "confidence":  0.3067,
                           "box":  [
                                       423,
                                       652,
                                       610,
                                       831
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Secure Containment \u0026 Autoclaving",
                           "recyclable":  "Partial",
                           "recyclingMethod":  "Decontaminate and send to specialist glass recycler.",
                           "impact":  "Severe puncture and laceration risk from broken glass edges.",
                           "compliance":  "Place in rigid puncture-resistant containers. Label clearly.",
                           "overview":  "Laboratory or clinical glassware (flasks, test tubes, slides). Risk of shattering and lacerations.",
                           "hazardIndex":  75,
                           "infectionVector":  "Laceration cuts and percutaneous chemical/biological exposure",
                           "carbonFootprintKg":  0.09,
                           "landfillPersistenceYears":  1000,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#0ea5e9",
                                                           "material":  "Soda-Lime / Borosilicate Glass",
                                                           "percentage":  94
                                                       },
                                                       {
                                                           "color":  "#f59e0b",
                                                           "material":  "Chemical Reagent / Serum Film",
                                                           "percentage":  6
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Place in puncture-proof cardboard or plastic container.",
                                               "Do not exceed fill level beyond 3/4 capacity.",
                                               "Autoclave and send for controlled glass recycling."
                                           ],
                           "requiredPPE":  [
                                               "Cut-Resistant Gloves",
                                               "Safety Glasses"
                                           ],
                           "audioAlert":  "Glass clinical equipment detected. Dispose in puncture-resistant container.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.3067,
                                                     "percentage":  30.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.1984,
                                                     "percentage":  19.8,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.1057,
                                                     "percentage":  10.6,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0949,
                                                     "percentage":  9.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0938,
                                                     "percentage":  9.4,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.0784,
                                                     "percentage":  7.8,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0399,
                                                     "percentage":  4,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0375,
                                                     "percentage":  3.8,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0208,
                                                     "percentage":  2.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0149,
                                                     "percentage":  1.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0048,
                                                     "percentage":  0.5,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0043,
                                                     "percentage":  0.4,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0375,
                                                     "Glass Equipment":  0.3067,
                                                     "Metal Equipment":  0.0208,
                                                     "Organic Waste":  0.0784,
                                                     "Plastic Equipment":  0.1057,
                                                     "Paper Equipment":  0.1984,
                                                     "Syringe Needles":  0.0949,
                                                     "Gauze":  0.0149,
                                                     "Gloves":  0.0043,
                                                     "Masks":  0.0048,
                                                     "Syringes":  0.0938,
                                                     "Tweezers":  0.0399
                                                 }
                       },
                       {
                           "id":  23,
                           "track_id":  23,
                           "label":  "Organic Waste",
                           "detectedType":  "Organic Waste",
                           "category":  "Biohazard Waste",
                           "confidence":  0.2934,
                           "box":  [
                                       679,
                                       1356,
                                       705,
                                       1379
                                   ],
                           "color":  "#F97316",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Incineration",
                           "recyclable":  "No",
                           "recyclingMethod":  "None",
                           "impact":  "Biological decomposition vector. Potential pathogenic contamination.",
                           "compliance":  "Bag in yellow biohazard containers. Do not mix with municipal waste.",
                           "overview":  "Organic clinical waste material including biological specimens and contaminated swabs.",
                           "hazardIndex":  70,
                           "infectionVector":  "Biological decomposition and cross-contamination",
                           "carbonFootprintKg":  0.065,
                           "landfillPersistenceYears":  1,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#84cc16",
                                                           "material":  "Organic Biological Material",
                                                           "percentage":  85
                                                       },
                                                       {
                                                           "color":  "#22d3ee",
                                                           "material":  "Moisture / Biological Fluids",
                                                           "percentage":  15
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Place in yellow biohazard container.",
                                               "Seal bags with tamper-evident ties.",
                                               "Route to licensed clinical incineration facility."
                                           ],
                           "requiredPPE":  [
                                               "Nitrile Examination Gloves",
                                               "Surgical Mask"
                                           ],
                           "audioAlert":  "Organic clinical waste detected. Route to Yellow Category biohazard stream.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.2934,
                                                     "percentage":  29.3,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.2681,
                                                     "percentage":  26.8,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.1111,
                                                     "percentage":  11.1,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.1047,
                                                     "percentage":  10.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0453,
                                                     "percentage":  4.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0431,
                                                     "percentage":  4.3,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0408,
                                                     "percentage":  4.1,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0386,
                                                     "percentage":  3.9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.0234,
                                                     "percentage":  2.3,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0175,
                                                     "percentage":  1.8,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0091,
                                                     "percentage":  0.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0048,
                                                     "percentage":  0.5,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.1111,
                                                     "Glass Equipment":  0.0234,
                                                     "Metal Equipment":  0.0453,
                                                     "Organic Waste":  0.2934,
                                                     "Plastic Equipment":  0.2681,
                                                     "Paper Equipment":  0.0386,
                                                     "Syringe Needles":  0.0431,
                                                     "Gauze":  0.1047,
                                                     "Gloves":  0.0408,
                                                     "Masks":  0.0048,
                                                     "Syringes":  0.0175,
                                                     "Tweezers":  0.0091
                                                 }
                       },
                       {
                           "id":  24,
                           "track_id":  24,
                           "label":  "Plastic Equipment",
                           "detectedType":  "Plastic Equipment",
                           "category":  "Recyclable Waste",
                           "confidence":  0.2923,
                           "box":  [
                                       346,
                                       76,
                                       1056,
                                       158
                                   ],
                           "color":  "#3B82F6",
                           "colorBin":  "Blue Category",
                           "riskLevel":  "Low",
                           "disposalMethod":  "Decontaminate then Shredding \u0026 Polymer Recycling",
                           "recyclable":  "Yes",
                           "recyclingMethod":  "Polymer pelletization for non-clinical plastics",
                           "impact":  "Reduces carbon footprint. Saves raw material oil extraction.",
                           "compliance":  "Ensure not contaminated. Sanitize before placing in blue bin.",
                           "overview":  "Clean non-clinical plastic apparatus, packaging, or measuring cups. Prime candidate for sustainable recycling.",
                           "hazardIndex":  18,
                           "infectionVector":  "Non-hazardous surface contaminants (Low Risk)",
                           "carbonFootprintKg":  0.032,
                           "landfillPersistenceYears":  450,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#3b82f6",
                                                           "material":  "High-Density Polyethylene (HDPE)",
                                                           "percentage":  60
                                                       },
                                                       {
                                                           "color":  "#60a5fa",
                                                           "material":  "Polypropylene (PP)",
                                                           "percentage":  35
                                                       },
                                                       {
                                                           "color":  "#94a3b8",
                                                           "material":  "Inert Paper Label / Adhesive",
                                                           "percentage":  5
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Verify absence of blood or chemical contamination.",
                                               "Deposit in Blue Category clean plastic container.",
                                               "Compress and bale for circular polymer recycling."
                                           ],
                           "requiredPPE":  [
                                               "General Handling Gloves"
                                           ],
                           "audioAlert":  "Recyclable plastic apparatus detected. Place in Blue Category recycling.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.2923,
                                                     "percentage":  29.2,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.2555,
                                                     "percentage":  25.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.1906,
                                                     "percentage":  19.1,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.0659,
                                                     "percentage":  6.6,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0589,
                                                     "percentage":  5.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0499,
                                                     "percentage":  5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0274,
                                                     "percentage":  2.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0253,
                                                     "percentage":  2.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0142,
                                                     "percentage":  1.4,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0106,
                                                     "percentage":  1.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0071,
                                                     "percentage":  0.7,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0024,
                                                     "percentage":  0.2,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0253,
                                                     "Glass Equipment":  0.2555,
                                                     "Metal Equipment":  0.0499,
                                                     "Organic Waste":  0.0659,
                                                     "Plastic Equipment":  0.2923,
                                                     "Paper Equipment":  0.1906,
                                                     "Syringe Needles":  0.0274,
                                                     "Gauze":  0.0071,
                                                     "Gloves":  0.0024,
                                                     "Masks":  0.0142,
                                                     "Syringes":  0.0106,
                                                     "Tweezers":  0.0589
                                                 }
                       },
                       {
                           "id":  25,
                           "track_id":  25,
                           "label":  "Glass Equipment",
                           "detectedType":  "Glass Equipment",
                           "category":  "Sharps Waste",
                           "confidence":  0.2828,
                           "box":  [
                                       0,
                                       172,
                                       465,
                                       220
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Secure Containment \u0026 Autoclaving",
                           "recyclable":  "Partial",
                           "recyclingMethod":  "Decontaminate and send to specialist glass recycler.",
                           "impact":  "Severe puncture and laceration risk from broken glass edges.",
                           "compliance":  "Place in rigid puncture-resistant containers. Label clearly.",
                           "overview":  "Laboratory or clinical glassware (flasks, test tubes, slides). Risk of shattering and lacerations.",
                           "hazardIndex":  75,
                           "infectionVector":  "Laceration cuts and percutaneous chemical/biological exposure",
                           "carbonFootprintKg":  0.09,
                           "landfillPersistenceYears":  1000,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#0ea5e9",
                                                           "material":  "Soda-Lime / Borosilicate Glass",
                                                           "percentage":  94
                                                       },
                                                       {
                                                           "color":  "#f59e0b",
                                                           "material":  "Chemical Reagent / Serum Film",
                                                           "percentage":  6
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Place in puncture-proof cardboard or plastic container.",
                                               "Do not exceed fill level beyond 3/4 capacity.",
                                               "Autoclave and send for controlled glass recycling."
                                           ],
                           "requiredPPE":  [
                                               "Cut-Resistant Gloves",
                                               "Safety Glasses"
                                           ],
                           "audioAlert":  "Glass clinical equipment detected. Dispose in puncture-resistant container.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.2828,
                                                     "percentage":  28.3,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.2445,
                                                     "percentage":  24.4,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.147,
                                                     "percentage":  14.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.0905,
                                                     "percentage":  9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0665,
                                                     "percentage":  6.6,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.064,
                                                     "percentage":  6.4,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0311,
                                                     "percentage":  3.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0204,
                                                     "percentage":  2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0159,
                                                     "percentage":  1.6,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.015,
                                                     "percentage":  1.5,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0144,
                                                     "percentage":  1.4,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0078,
                                                     "percentage":  0.8,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0159,
                                                     "Glass Equipment":  0.2828,
                                                     "Metal Equipment":  0.147,
                                                     "Organic Waste":  0.0905,
                                                     "Plastic Equipment":  0.2445,
                                                     "Paper Equipment":  0.0665,
                                                     "Syringe Needles":  0.0311,
                                                     "Gauze":  0.0204,
                                                     "Gloves":  0.0078,
                                                     "Masks":  0.0144,
                                                     "Syringes":  0.015,
                                                     "Tweezers":  0.064
                                                 }
                       },
                       {
                           "id":  26,
                           "track_id":  26,
                           "label":  "Syringe Needles",
                           "detectedType":  "Syringe Needles",
                           "category":  "Sharps Waste",
                           "confidence":  0.2442,
                           "box":  [
                                       861,
                                       1350,
                                       889,
                                       1372
                                   ],
                           "color":  "#EAB308",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "Critical",
                           "disposalMethod":  "Puncture-Proof Containment followed by Encapsulation",
                           "recyclable":  "No",
                           "recyclingMethod":  "None (Biohazard Sharps)",
                           "impact":  "Extreme sharp laceration hazard and high-risk transmission of bloodborne viruses.",
                           "compliance":  "Dispose immediately in rigid puncture-proof sharps boxes. Never recap or hand-pass needles.",
                           "overview":  "Exposed surgical/hypodermic stainless steel cannula. Highest percutaneous occupational transmission risk for healthcare workers.",
                           "hazardIndex":  96,
                           "infectionVector":  "Direct subcutaneous inoculation of HBV, HCV, and HIV",
                           "carbonFootprintKg":  0.035,
                           "landfillPersistenceYears":  120,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#64748b",
                                                           "material":  "AISI 304 Surgical Stainless Steel",
                                                           "percentage":  76
                                                       },
                                                       {
                                                           "color":  "#3b82f6",
                                                           "material":  "Polypropylene Luer-Lok Hub",
                                                           "percentage":  16
                                                       },
                                                       {
                                                           "color":  "#ef4444",
                                                           "material":  "Blood / Biological Fluid Contaminant",
                                                           "percentage":  8
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Use needle destroyer/cutter immediately at bedside.",
                                               "Never recap, bend, or manipulate exposed needle manually.",
                                               "Rigid sharps container must be sealed and autoclaved when 75% full."
                                           ],
                           "requiredPPE":  [
                                               "Double Nitrile Gloves",
                                               "Cut-Resistant Under-Gloves",
                                               "Safety Goggles"
                                           ],
                           "audioAlert":  "Critical Alert: Exposed needle detected. Extreme puncture hazard. Deposit in rigid sharps box now.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.2442,
                                                     "percentage":  24.4,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.1509,
                                                     "percentage":  15.1,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.1434,
                                                     "percentage":  14.3,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.116,
                                                     "percentage":  11.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.1086,
                                                     "percentage":  10.9,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0959,
                                                     "percentage":  9.6,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0472,
                                                     "percentage":  4.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0264,
                                                     "percentage":  2.6,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0237,
                                                     "percentage":  2.4,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0192,
                                                     "percentage":  1.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0185,
                                                     "percentage":  1.8,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.006,
                                                     "percentage":  0.6,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0185,
                                                     "Glass Equipment":  0.116,
                                                     "Metal Equipment":  0.1434,
                                                     "Organic Waste":  0.1509,
                                                     "Plastic Equipment":  0.1086,
                                                     "Paper Equipment":  0.0237,
                                                     "Syringe Needles":  0.2442,
                                                     "Gauze":  0.0959,
                                                     "Gloves":  0.0264,
                                                     "Masks":  0.006,
                                                     "Syringes":  0.0472,
                                                     "Tweezers":  0.0192
                                                 }
                       },
                       {
                           "id":  27,
                           "track_id":  27,
                           "label":  "Organic Waste",
                           "detectedType":  "Organic Waste",
                           "category":  "Biohazard Waste",
                           "confidence":  0.2418,
                           "box":  [
                                       179,
                                       1361,
                                       213,
                                       1394
                                   ],
                           "color":  "#F97316",
                           "colorBin":  "Yellow Category",
                           "riskLevel":  "High",
                           "disposalMethod":  "Incineration",
                           "recyclable":  "No",
                           "recyclingMethod":  "None",
                           "impact":  "Biological decomposition vector. Potential pathogenic contamination.",
                           "compliance":  "Bag in yellow biohazard containers. Do not mix with municipal waste.",
                           "overview":  "Organic clinical waste material including biological specimens and contaminated swabs.",
                           "hazardIndex":  70,
                           "infectionVector":  "Biological decomposition and cross-contamination",
                           "carbonFootprintKg":  0.065,
                           "landfillPersistenceYears":  1,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#84cc16",
                                                           "material":  "Organic Biological Material",
                                                           "percentage":  85
                                                       },
                                                       {
                                                           "color":  "#22d3ee",
                                                           "material":  "Moisture / Biological Fluids",
                                                           "percentage":  15
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Place in yellow biohazard container.",
                                               "Seal bags with tamper-evident ties.",
                                               "Route to licensed clinical incineration facility."
                                           ],
                           "requiredPPE":  [
                                               "Nitrile Examination Gloves",
                                               "Surgical Mask"
                                           ],
                           "audioAlert":  "Organic clinical waste detected. Route to Yellow Category biohazard stream.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.2418,
                                                     "percentage":  24.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.2362,
                                                     "percentage":  23.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.2319,
                                                     "percentage":  23.2,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.1098,
                                                     "percentage":  11,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.0652,
                                                     "percentage":  6.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0244,
                                                     "percentage":  2.4,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0238,
                                                     "percentage":  2.4,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.0223,
                                                     "percentage":  2.2,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.0209,
                                                     "percentage":  2.1,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0111,
                                                     "percentage":  1.1,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0069,
                                                     "percentage":  0.7,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.0057,
                                                     "percentage":  0.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.0223,
                                                     "Glass Equipment":  0.2319,
                                                     "Metal Equipment":  0.0244,
                                                     "Organic Waste":  0.2418,
                                                     "Plastic Equipment":  0.1098,
                                                     "Paper Equipment":  0.0238,
                                                     "Syringe Needles":  0.2362,
                                                     "Gauze":  0.0652,
                                                     "Gloves":  0.0111,
                                                     "Masks":  0.0069,
                                                     "Syringes":  0.0057,
                                                     "Tweezers":  0.0209
                                                 }
                       },
                       {
                           "id":  28,
                           "track_id":  28,
                           "label":  "Plastic Equipment",
                           "detectedType":  "Plastic Equipment",
                           "category":  "Recyclable Waste",
                           "confidence":  0.2216,
                           "box":  [
                                       458,
                                       1360,
                                       530,
                                       1386
                                   ],
                           "color":  "#3B82F6",
                           "colorBin":  "Blue Category",
                           "riskLevel":  "Low",
                           "disposalMethod":  "Decontaminate then Shredding \u0026 Polymer Recycling",
                           "recyclable":  "Yes",
                           "recyclingMethod":  "Polymer pelletization for non-clinical plastics",
                           "impact":  "Reduces carbon footprint. Saves raw material oil extraction.",
                           "compliance":  "Ensure not contaminated. Sanitize before placing in blue bin.",
                           "overview":  "Clean non-clinical plastic apparatus, packaging, or measuring cups. Prime candidate for sustainable recycling.",
                           "hazardIndex":  18,
                           "infectionVector":  "Non-hazardous surface contaminants (Low Risk)",
                           "carbonFootprintKg":  0.032,
                           "landfillPersistenceYears":  450,
                           "materialComposition":  [
                                                       {
                                                           "color":  "#3b82f6",
                                                           "material":  "High-Density Polyethylene (HDPE)",
                                                           "percentage":  60
                                                       },
                                                       {
                                                           "color":  "#60a5fa",
                                                           "material":  "Polypropylene (PP)",
                                                           "percentage":  35
                                                       },
                                                       {
                                                           "color":  "#94a3b8",
                                                           "material":  "Inert Paper Label / Adhesive",
                                                           "percentage":  5
                                                       }
                                                   ],
                           "whoProtocol":  [
                                               "Verify absence of blood or chemical contamination.",
                                               "Deposit in Blue Category clean plastic container.",
                                               "Compress and bale for circular polymer recycling."
                                           ],
                           "requiredPPE":  [
                                               "General Handling Gloves"
                                           ],
                           "audioAlert":  "Recyclable plastic apparatus detected. Place in Blue Category recycling.",
                           "weight":  0.12,
                           "probabilities":  [
                                                 {
                                                     "label":  "Plastic Equipment",
                                                     "confidence":  0.2216,
                                                     "percentage":  22.2,
                                                     "category":  "Recyclable Waste",
                                                     "colorBin":  "Blue Category"
                                                 },
                                                 {
                                                     "label":  "Body Tissue or Organ",
                                                     "confidence":  0.1352,
                                                     "percentage":  13.5,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gauze",
                                                     "confidence":  0.1286,
                                                     "percentage":  12.9,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringes",
                                                     "confidence":  0.1157,
                                                     "percentage":  11.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Organic Waste",
                                                     "confidence":  0.0877,
                                                     "percentage":  8.8,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Gloves",
                                                     "confidence":  0.0749,
                                                     "percentage":  7.5,
                                                     "category":  "Infectious Waste",
                                                     "colorBin":  "Red Category"
                                                 },
                                                 {
                                                     "label":  "Paper Equipment",
                                                     "confidence":  0.0735,
                                                     "percentage":  7.4,
                                                     "category":  "Biohazard Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Metal Equipment",
                                                     "confidence":  0.0557,
                                                     "percentage":  5.6,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Glass Equipment",
                                                     "confidence":  0.048,
                                                     "percentage":  4.8,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Syringe Needles",
                                                     "confidence":  0.0291,
                                                     "percentage":  2.9,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 },
                                                 {
                                                     "label":  "Masks",
                                                     "confidence":  0.0229,
                                                     "percentage":  2.3,
                                                     "category":  "General Waste",
                                                     "colorBin":  "Black Category"
                                                 },
                                                 {
                                                     "label":  "Tweezers",
                                                     "confidence":  0.007,
                                                     "percentage":  0.7,
                                                     "category":  "Sharps Waste",
                                                     "colorBin":  "Yellow Category"
                                                 }
                                             ],
                           "all_probabilities":  {
                                                     "Body Tissue or Organ":  0.1352,
                                                     "Glass Equipment":  0.048,
                                                     "Metal Equipment":  0.0557,
                                                     "Organic Waste":  0.0877,
                                                     "Plastic Equipment":  0.2216,
                                                     "Paper Equipment":  0.0735,
                                                     "Syringe Needles":  0.0291,
                                                     "Gauze":  0.1286,
                                                     "Gloves":  0.0749,
                                                     "Masks":  0.0229,
                                                     "Syringes":  0.1157,
                                                     "Tweezers":  0.007
                                                 }
                       }
                   ],
    "itemsCount":  28,
    "streamBreakdown":  {
                            "Sharps Waste":  14,
                            "Biohazard Waste":  9,
                            "Recyclable Waste":  5
                        },
    "imageDimensions":  {
                            "width":  1200,
                            "height":  1600
                        },
    "annotatedImage":  null
};
