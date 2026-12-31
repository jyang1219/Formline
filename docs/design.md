# From a brief to a fitting

For example, enter “An oversized black 400 GSM French terry hoodie, half zip, ivory raglan sleeves, no drawcords” or “黑色宽松 400 克毛圈布连帽卫衣，半拉链，米白插肩袖，无抽绳”. Compare the four results, open a front or back view and try the selected design in live 3D. Changing the color or fabric keeps the measurements. Each new batch adds four more proposals.

## How cloud images work

1. The browser interprets supported fit and construction vocabulary in English and Chinese. A small neural network per garment family maps nine controls to an editable pattern. The training examples are synthetic drafting variations. To reproduce the weights, run `node src/design/cutTraining.js`. Explicit measurements take priority within the editor limits.
2. The hosted application sends one compact recipe per image. It includes the controls, grading and fit adjustments, material, weight, dyes, seed, construction settings, framing, face and any supported chest motif or short lettering. The render API receives these values in readable form over HTTPS. It does not receive the raw brief, uploaded reference, body profile, sync secret or account information. Optional encrypted project sync is a separate operation.
3. The [cloud worker](../cloud/README.md) runs the cut decoder, applies edits and generates a seeded texture from a small autoregressive neural model trained on seven textile families. Run `node scripts/train-yarn.mjs` with dwebp installed to reproduce it. It is a visual texture model with no physical calibration. The worker shapes the neutral garment atlas using the measurements and renders a smooth, transparent PNG with material, dye, panels, details and optional chest artwork. This specialized generator has a finite garment vocabulary. It cannot synthesize arbitrary silhouettes or prints from free text.
4. The client checks the returned cut and discards stale results. It keeps up to 24 images in browser storage under hashed recipe keys. A local preview with procedural grain stays editable during network delays. The public site can retry failed renders. Offline and self-hosted builds use the local preview only.

## Transfer to 3D

The hoodie, T-shirt, sweater and pants use the selected measurements, material, weight, dyes and applicable trims. The pattern controls include a hoodie pocket, drawcords, closed zip treatments, contrast panels and stripes. Small supported chest motifs and quoted lettering of one to four Latin letters or digits are rendered from shared pixels anchored in garment centimetres. Try “navy T-shirt with a small yellow star on the left chest”. The same design feeds the 3D fitting, Studio and image export. The 2D and 3D renderers use different geometry, lights and fabric shading. Compare design features and measurements, not pixel values or simulated physical accuracy. Check the result before sending a sample for production.

## Source artwork

The front and back art is stored as two 1254 × 1254 WebP texture sheets in `src/art/atlas`. The back sheet uses the front as its reference.

<details>
<summary>Image generation prompts</summary>

```text
Produce a single square, ultra-detailed photographic MATERIAL ATLAS for an apparel rendering engine. Exactly FOUR real garments in a strict 2 by 2 contact sheet, one per quadrant, each fully visible from the FRONT, each entirely isolated on completely pure white (#FFFFFF) seamless background. No text, no separator, no numbers, no layout graphics, no letters, no tags, no brand marks, no logos. Only garments. All four the exact same medium neutral grey solid-dyed hue, distinctly different material textures. This is clean ecommerce catalog photography, centered high-quality direct top-down flat lays, 90 degree orthographic, authentic textile grain, precise stitches, sharp seam ridges, rib-knit cuffs, fine realistic edge thickness and soft illumination inside the seams, crisp tonal details. PERFECTLY FLAT, professionally steam pressed, ZERO wrinkles, ZERO rippling, ZERO creases or rumples anywhere, not even along sleeves, waistband, sleeves or armpits. Fronts lying absolutely smooth and taut. The two sides are symmetrical. Bottom hems parallel to the bottom edge. No ground shadows. Keep a narrow white gutter, garments do not touch one another or the edge of the canvas. Use as much of each quarter as possible.
UPPER LEFT: front grey heavyweight premium cotton 400 GSM oversized long-sleeve pullover hoodie, neatly shaped open hood with deep hood lining, two slender straight drawcords with gunmetal tips, smooth single sewn kangaroo pouch, wide rib band hem. Long sleeves pointing straight down outside the body parallel to the sides, cuffs almost level with hem.
UPPER RIGHT: front plain mid grey short-sleeve combed cotton T-shirt, ribbed crew neck, broad short sleeves extending diagonally out from the body.
LOWER LEFT: front medium grey luxurious merino wool knitted crew neck long sleeve sweater, visibly ribbed collar and ribbed cuffs and hem. Fine visible knit. Sleeves pointing straight down beside body, cuffs level with hem.
LOWER RIGHT: front medium grey pair of full-length straight-legged twill trousers with belt loops, precise slit hip pockets, covered fly and single button, flat waistband, legs separated with thin white gap.
Everything perfectly flat, evenly lit, high end studio product photography, no person or mannequin, no hanger, no perspective.

This is a contact sheet showing the fronts of four garments. Produce the BACK VIEW contact sheet of the exact same medium grey garments. Same order and same 2x2 positions, sizes, visual scale, framing, identical real fabrics, same medium neutral grey material colors and texture, overhead straight-on orthopedic flat lay product photo, pure white seamless background with no ground shadows. EXACTLY four neatly steam pressed pristine perfectly flat garments with NO wrinkles NO creases anywhere, absolutely smooth and taut fabric, sharp defined seams and realistic fine textile detail. UPPER LEFT the back of the same hoodie with a large neatly flattened hood resting on top of the back of the sweatshirt, center seam down hood. There is NO pocket, NO drawcords and NO graphics visible on the back. UPPER RIGHT back view of plain T-shirt with back neck seam. LOWER LEFT rear view of plain merino sweater with high back rib knit neck. LOWER RIGHT rear view of same pair of grey twill trousers with back waistband, 2 horizontal welt back pockets, NO button or fly on back. Show ALL FOUR entire garments including sleeves, both bottom hems, collars and cuffs with a small pure white gap before each edge, all completely separated from each other and aligned with their original positions in the 2x2 grid. No text, no graphics, no label, no watermarks, no people or hangers, no tags.
```

</details>
