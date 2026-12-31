# From a brief to a fitting

For example, enter “An oversized black 400 GSM French terry hoodie, half zip, ivory raglan sleeves, no drawcords” or “黑色宽松 400 克毛圈布连帽卫衣，半拉链，米白插肩袖，无抽绳”. Compare the four results, open a front or back view and try the selected design in live 3D. Changing the color or fabric keeps the measurements. Each new batch adds four more proposals.

## Two kinds of preview

* **Quick preview** interprets a bilingual vocabulary for fit and garment details. A small neural network for each garment estimates measurements from nine controls. The training examples are synthetic drafting variations. To reproduce the weights, run `node src/design/cutTraining.js`. Explicit dimensions take priority within the existing size limits. A stored seed and index keep the selected cut stable. The worker in `src/design/garment.worker.js` maps garment regions to the AI-generated front and back texture sheets using those dimensions, then applies the fabric texture and dyes. Sizes are illustrative. Check the measurement table for exact values.
* **Generate AI photos** uses [Bonsai Image](https://huggingface.co/prism-ml/bonsai-image-ternary-4B-mlx-2bit) in the browser to synthesize each image from text. The prompt includes the brief, cut, measurements, selected face, material, color and trims. It requests a smooth pressed garment. The model can still introduce creases or omit details, and front and back images are generated separately. Use the quick views to check the shared construction. The optional reference attachment stays with the project and is excluded from inference.

The optional model uses WebGPU. The first download is about 3.9 GB and browser caches can be cleared or evicted. Downloads come from Hugging Face and jsDelivr. The model runs locally. Enabling project sync separately syncs the project, including its brief. Save important images via the download button. Changing the design invalidates a mismatched photo. The app can still generate quick previews without WebGPU.

## Transfer to 3D

Live fitting uses the dimensions and supported construction details behind the selected image. The garment types are hoodie, T-shirt, sweater and pants. The material, weight and dyes drive the fitted garment. Supported details include drawcords, a hoodie pocket, tonal embroidery, closed zip treatments, contrast sleeves, raglan color panels, a torso stripe, side tape and a contrast waistband. A generated photo can include visual ideas outside these controls. Check artwork, seam placement and hardware with a patternmaker before sampling.

## Source artwork for the quick preview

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

For a brief that requests a small chest graphic, Design can detect a contrasting mark inside the front image and sample it on the live garment. It estimates the print location and scale. Toggle **Preview detected chest artwork** to compare. This preview is temporary. It is excluded from exports, synced data and production files. Provide separate approved artwork to the factory.

The [rose collection](https://jyang1219.github.io/Formline/#collection/rose) preserves the actual four front images from a Bonsai Image run at seed 1133954363, with the brief in `src/design/rose.js`. WebP copies are available only for matching recipes. The model can deviate from instructions, including adding drawcords or changing a contrast panel. Compare with **Show exact cuts** before sampling.
