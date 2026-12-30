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

## How the flat cut affects live fitting

At each resize, the [panel mapping](../src/fit3d/panel-metric.js) reads the same stitch lines as the 2D pattern. Seam allowances are excluded. The torso below the armholes, sleeves, rib strips, upper seat, elastic waist and trouser legs use local grain directions. A shared seam vertex has a separate coordinate on each cut edge. This keeps the front and back leg widths distinct and lets the cuff grain turn across the sleeve grain.

The [solver](../src/fit3d/solver.js) starts with a garment arranged on the mannequin. The fitted shape still guides the shoulder yoke, folded hood and crotch bridge. For mapped edges, the flat cut can shorten the fitted rest length by up to 3.8% or lengthen it by up to 0.9%. These numerical limits keep excess cloth from buckling into sharp points at the grid spacing. They do not describe the stretch limits of real fabric. The model also estimates seam stiffness and bias response. It does not resolve every fold in a gathered or multilayer seam.

## Fit comparisons

[Veselá, Psikuta and Frijns (2018)](https://doi.org/10.1007/s00484-018-1625-0), Tables 2–3 and [supplementary Tables S2–S3](https://static-content.springer.com/esm/art%3A10.1007%2Fs00484-018-1625-0/MediaObjects/484_2018_1625_MOESM1_ESM.pdf), report the garment surface area divided by the bare mannequin area for each region. The references below are means of three dressings. Selected ratios and ease values are adapted under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Calculations, proxy regions and comparisons are Formline’s.

These comparisons cover the live mannequin on a standing form with 101 cm chest, 74 cm waist and 94 cm hip inputs. The separate product view has no mannequin and is outside this comparison.

| Fit | Regions | Reference | Build 3df65db | Build f666af2 | With panel mapping |
| --- | --- | --- | --- | --- | --- |
| Regular T-shirt | Chest / back | 1.13 / 1.12 | 1.174 / 1.200 | 1.135 / 1.121 | 1.134 / 1.121 |
| Loose T-shirt | Chest / back | 1.20 / 1.18 | 1.210 / 1.242 | 1.200 / 1.177 | 1.199 / 1.177 |
| Sweater | Chest / back | 1.17 / 1.12 | 1.219 / 1.251 | 1.176 / 1.130 | 1.176 / 1.131 |
| Regular jeans | Upper / lower leg | 1.13 / 1.41 | 1.259 / 1.509 | 1.192 / 1.449 | 1.189 / 1.441 |
| Loose jeans | Upper / lower leg | 1.20 / 1.56 | 1.346 / 1.664 | 1.290 / 1.621 | 1.287 / 1.613 |
| Trousers | Upper / lower leg | 1.28 / 1.56 | 1.403 / 1.766 | 1.348 / 1.720 | 1.345 / 1.712 |

The mean absolute difference across these 12 area ratios fell from 0.09847 in build 3df65db to 0.04210 in f666af2 and **0.03932 with panel mapping**. The table rounds each ratio to three decimals. The largest remaining difference is on the lower leg of the trousers. The sweater back and loose T-shirt chest moved slightly farther from their reference values. These cases guided tuning. The result describes agreement on the calibration set only. It cannot verify every fold or predict accuracy on unseen bodies. Unknown knee and ankle widths were approximated with a straight cut at the measured calf ease. Further taper would change the cut requested by the designer.

The [Mert et al. trouser study](https://proc.3dbody.tech/papers/2015/15114_20mert.pdf#page=5) also informed where leg fullness sits. We used the front/back differences in Figure 4 as approximate targets. The pattern shifts available space behind the thigh and toward the shin, then reserves part of each circumference for folds. The original twill was lighter than the preset.

### Hoodie

The 400 g/m² French terry hoodie uses the sweater scan as a proxy. Its chest and back area ratios were 1.175 and 1.127 against the sweater references of 1.17 and 1.12. Both are excluded from the 12 ratios.

The [Dehen Heavy Duty Hoodie](https://dehen1920.com/products/heavy-duty-hoodie-black) provides a separate size check. The model’s 38 in chest and the size M garment’s 47 in chest imply 22.86 cm of ease. We supplied the published 27 in back length as the nearest Formline input. After settling, the centre-back path measured 68.88 cm, compared with 69.82 cm in 85468b4 and 73.32 cm in 3df65db. The path remains 0.30 cm longer than the published flat measurement of 68.58 cm. Formline specifies length from the high shoulder, so some difference is expected. This checks a supplied dimension. A scan of the dressed hoodie was unavailable.

The fitted view uses shaped guides for the dropped shoulder, sleeve fullness and gathers above the wrist and waistband. These shapes enter the cloth simulation before it measures the constraints. Smaller creases affect shading on the solved triangles. Their strength changes with local stretch, sleeve length and cuff width. The guide offsets and crease positions are artistic estimates. Run `node --test tests/terry-fit.test.mjs` to check shoulder continuity through size changes and the response to a wider cuff.

### FT-400 stretch and fit inputs

[Nature’s Fabrics](https://naturesfabrics.com/products/black-heavy-organic-cotton-french-terry-fabric) lists black 100% organic cotton French terry at 400 g/m² with approximately 30% stretch across the width and 25% along the length. The supplier does not report a load, recovery cycle or measured bending and shear curves. Formline uses 30/25 as an estimate of relative extensibility. The live solver uses reciprocal square-root gains across and along the grain to preserve mean log compliance. Product panels use the same ratio in their material coordinates. Bias links and ribbing retain separate estimates. The 389 g/m² K-30 reference still supplies the drape and thickness terms. No lab measurements for a particular 400 g/m² production lot are implied.

Open **Live 3D** in Fitting to compare your current cut with the [Stanley/Stella Cooper Dry STSU797 spec sheet](https://lynka.eu/media/fitsize/en/sa_stsu797.pdf). Its half chest is measured 2.5 cm below the armhole. Formline doubles this width and subtracts the result from the project circumference. The comparison uses the printed size labels without converting grading systems. It leaves all project values unchanged. The same sheet informed the 2×1 rib appearance and parallel stitching. A second comparison uses a published 107 cm body chest to show how much room the edited garment would have on that chest.

#### Checks on published examples

Run `node scripts/check-terry.mjs` to reproduce the following diagnostics. Dimensions are in cm. The first three numbers are flat input dimensions. The next three are lengths measured along the settled mesh after 68 steps. The paths follow the first torso ring below the underarm, centre back including the rib, and the mean outer sleeve line from each cap to the cuff.

| Example | Chest input | Length input | Sleeve input | Chest path | Back path | Sleeve path |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Formline M | 124 | 70 | 58 | 123.21 | 70.30 | 57.88 |
| Ninepine S inputs | 123 | 68 | 61.5 | 118.98 | 68.95 | 59.26 |
| Konna L inputs | 124 | 74 | 56 | 126.82 | 74.85 | 57.61 |
| Formline L at 107 cm body chest | 132.30 | 72 | 59 | 131.93 | 72.59 | 59.47 |

* [Ninepine Relaxed Serif](https://www.ninepine.com/collections/b2b/products/relaxed-serif-hoodie-black) lists a 172 cm model wearing S. The S dimensions come from the flat chart. The model’s chest is unavailable, so the simulation uses Formline’s S form.
* [Konna Minimal](https://konnaclothing.com/product/minimal-hoodie/) lists a 175 cm, 85 kg model wearing L. We also applied its 55 cm shoulder width. The fabric is brushed. Formline uses its own L form and loop-back fabric. This is a separate check of dimensions.
* [UNIT Central at THE ICONIC](https://www.theiconic.co.nz/unit-central-mens-hooded-pullover-hoodie-2602555.html) lists a 185 cm model with a 107 cm chest wearing L. Only the chest is applied to the simulator. The L cut is Formline’s. Height, waist, hips and pose do not specify this mannequin.

Before the supported hem correction, the Ninepine and Konna back paths exceeded the supplied lengths by 1.67 and 1.73 cm. The fitted guide takes up 60% of this mean, at most 1.02 cm, where there is enough ease and length for the band to support the shell. Different neck and length landmarks account for part of the difference. These two inputs were used for tuning. They cannot independently validate it. The table compares dimensions and cannot establish fit accuracy on a person, individual wrinkle positions or parity with a commercial renderer.

The hood folds towards the front and rear yoke in garment coordinates. Both side profiles of the default M are rendered over transparency at 1 mm per pixel in `tests/hood-profile.test.mjs`. Very loose sizes or an adjusted neckline can still show local separation, including between the cord and shell. The drawcord follows the cloth and has no independent pendulum dynamics.

### Reproduction

Run `node scripts/check-wear.mjs` after installing dependencies. It simulates 68 steps on a standing form, clips individual triangles to matched regions, and outputs the dimensions, areas, ratios, signed errors and hoodie check. To compare an older build, run the same script with its imports pointing at that build’s source. The reference torso sectors approximate the scanner regions and omit sleeves, pockets and hoods.

Run `node --test tests/panel-metric.test.mjs` to check the flat measurements, seam joins, grain directions and the cloth response when only the cut changes. Run `npm run check:fit` for garment intersection checks and `npm run test:folds` for manipulation and resizing tests. The panel mapping passed 306 static configurations and 600 moving frames in the mesh check. The extended pressure sequences covered 2,940 frames without a detected cloth intersection or a rejected step. These cases cannot establish collision-free behaviour under every motion.

## Product photography

The [product cuts](../src/fit3d/cuts.js) use the same centimetre stitch contours that drive the DXF export. The front, back, sleeves, folded strips and four hood pieces have independent rest coordinates. The [trouser cuts](../src/fit3d/trouser-cut.js) include the different front and rear rise curves. The [assembly solver](../src/fit3d/sew.js) joins matching vertices, resists stretching and bending, and settles the garment under gravity. Support positions and the initial folds are arranged for a flat product view. The pocket perimeter attaches to the front panel while the opening can lift.

Studio draws the yarn in cloth coordinates and uses a separate soft light for product shots. The appearance of the fibres, initial fold placement and lighting are artistic approximations. A product shot is independent of the mannequin. Body measurements affect the fitted views. The factory pack includes the selected studio crop and separate fitted front and back views.

Run `node scripts/check-products.mjs` to check the subdivided textile surfaces for the four garments, three templates and eight sizes. The test covers static presets. It excludes decorative topstitching and embroidery, arbitrary manual edits and motion. The check for dynamic fitting uses separate geometry. Passing the geometry checks does not measure agreement with photographs of sewn samples.
