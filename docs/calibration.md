# Drape and fit calibration

Formline uses physical swatch tests and standing fit measurements to estimate the way garments hang. The source fabrics, dress forms and patterns differ from Formline’s. A sample sewn from the production roll remains the best check before cutting.

## What the samples measure

The common reference is the [study by Sánchez-Banderas, Cirio, Knowles and Rodríguez](https://doi.org/10.1109/TVCG.2026.3665029). The authors publish an [86-fabric dataset](https://sites.google.com/view/alejandrora/home) and [explain the measurements](https://filedn.eu/l8vDXhPLwQPyaW6XewVeXCk/publications/accuracy_mech_digitization/supplementary.pdf). The calibration uses selected specimen metadata and real Cusick results. The original dataset and vendor simulation parameters are excluded from the app.

A 30 cm circular specimen drapes over an 18 cm support. A low drape coefficient means the fabric collapses more under its own weight. The measured count, projected height and angular irregularity of the folds inform the spacing, depth and asymmetry of the preview. Projected height describes a contour in the test image. A 20 mm contour measurement does not imply a 20 mm bump on a shirt.

| Formline fabric | Sample IDs | How the reference differs |
| --- | --- | --- |
| Heavy French terry | K-44, K-30 | Cotton and cotton with 3% elastane. The 400 g/m² preset exceeds the heavier 389 g/m² sample. |
| Combed double knit | K-39 | Cotton-rich interlock with polyester |
| Brushed fleece | K-23 | Same nominal cotton/polyester ratio, different weight |
| Heather fleece | K-25 | Brushed fleece with a different fibre blend |
| Cotton jersey | K-19, K-10, K-36 | The default 190 g/m² lies between 146 and 211 g/m² cotton samples. |
| Merino blend | K-43 | Rib knit with 15% wool and 61% acrylic, plus nylon and elastane. The preset has more wool. |
| Stretch twill | W-18 | 255 g/m² cotton with 4% elastane versus 280 g/m² with 3% elastane |

The [response model](../src/fit3d/calibration.js) interpolates the available samples by weight within each construction. Outside this range it retains the nearest sample and adjusts the simulated mass separately. Two fabrics of identical weight can drape differently. The app shows the reference in the Live 3D panel and keeps the design weight on the pattern and bill of materials.

Directional bending for the sweater also uses the ratio of wale to course stiffness from [Milano rib wool tests, Table 3](https://www.mdpi.com/2673-7248/6/3/104). The model reduces the effect for the blend. That experiment used a different support geometry, so its drape coefficient is excluded from the common series. The conversion to solver compliance and crease relief is an engineering estimate. The solver still uses estimated friction, stretching and shear.

## Fit comparisons

[Veselá, Psikuta and Frijns (2018)](https://doi.org/10.1007/s00484-018-1625-0), Tables 2–3 and [supplementary Tables S2–S3](https://static-content.springer.com/esm/art%3A10.1007%2Fs00484-018-1625-0/MediaObjects/484_2018_1625_MOESM1_ESM.pdf), report the garment surface area divided by the bare mannequin area for each region. The references below are means of three dressings. Selected ratios and ease values are adapted under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Calculations, proxy regions and comparisons are Formline’s.

| Fit | Regions | Reference | Previous build 3df65db | Calibrated |
| --- | --- | --- | --- | --- |
| Regular T-shirt | Chest / back | 1.13 / 1.12 | 1.174 / 1.200 | 1.135 / 1.121 |
| Loose T-shirt | Chest / back | 1.20 / 1.18 | 1.210 / 1.242 | 1.200 / 1.177 |
| Sweater | Chest / back | 1.17 / 1.12 | 1.219 / 1.251 | 1.176 / 1.130 |
| Regular jeans | Upper / lower leg | 1.13 / 1.41 | 1.259 / 1.509 | 1.192 / 1.449 |
| Loose jeans | Upper / lower leg | 1.20 / 1.56 | 1.346 / 1.664 | 1.290 / 1.621 |
| Trousers | Upper / lower leg | 1.28 / 1.56 | 1.403 / 1.766 | 1.348 / 1.720 |

The mean absolute difference across these 12 ratios changed from **0.09847 to 0.04210**. These cases guided tuning. The result describes agreement on the calibration set only. It cannot verify every fold or predict accuracy on unseen bodies. Lower-leg area remains high, especially on trousers. Unknown knee and ankle widths were approximated with a straight cut at the measured calf ease. Further taper would change the cut requested by the designer.

The [Mert et al. trouser study](https://proc.3dbody.tech/papers/2015/15114_20mert.pdf#page=5) also informed where leg fullness sits. We used the front/back differences in Figure 4 as approximate targets. The pattern shifts available space behind the thigh and toward the shin, then reserves part of each circumference for folds. The original twill was lighter than the preset.

### Hoodie

The torso uses the sweater scan as a proxy. It is excluded from the 12 ratios. The [Dehen Heavy Duty Hoodie](https://dehen1920.com/products/heavy-duty-hoodie-black) provides a separate size check. The model’s 38 in chest and the size M garment’s 47 in chest imply 22.86 cm of ease. We supplied the published 27 in back length as the nearest Formline input. After settling, the centre-back path measured 69.97 cm versus 73.32 cm previously. The published flat measurement is 68.58 cm. Formline specifies length from the high shoulder, so some difference is expected. This is a dimensional check using an input, not a scan of the dressed hoodie.

### Reproduction

Run `node scripts/check-wear.mjs` after installing dependencies. It simulates 68 steps on a standing form, clips individual triangles to matched regions, and outputs the dimensions, areas, ratios, signed errors and hoodie check. To compare an older build, run the same script with its imports pointing at that build’s source. The reference torso sectors approximate the scanner regions and omit sleeves, pockets and hoods.

Run `npm run check:fit` for garment intersection checks and `npm run test:folds` for manipulation and resizing tests. These cover selected cases. They do not establish collision-free behaviour under all motion.
