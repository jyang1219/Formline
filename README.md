# Formline

**[Open Formline](https://jyang1219.github.io/Formline/)** · [中文说明](README.zh-CN.md) · [Third-party notices](THIRD_PARTY_NOTICES.md)

Formline is a browser-based garment design workspace. It takes a design brief through pattern editing, live 3D fitting and preparation of sample files for a patternmaker.

| [Try a T-shirt](https://jyang1219.github.io/Formline/#try/tee) | [Try a hoodie](https://jyang1219.github.io/Formline/#try/hoodie) | [Try pants](https://jyang1219.github.io/Formline/#try/pants) | [Try a sweater](https://jyang1219.github.io/Formline/#try/sweater) |
| --- | --- | --- | --- |
| ![T-shirt](docs/tee.jpg) | ![Hoodie](docs/hoodie.jpg) | ![Pants](docs/pants.jpg) | ![Sweater](docs/sweater.jpg) |
| [Open product view](https://jyang1219.github.io/Formline/#studio/tee) | [Open product view](https://jyang1219.github.io/Formline/#studio/hoodie) | [Open product view](https://jyang1219.github.io/Formline/#studio/pants) | [Open product view](https://jyang1219.github.io/Formline/#studio/sweater) |

*Size M examples rendered by Formline from the built-in garment templates.*

### [Black oversized hoodie · 400 GSM](https://jyang1219.github.io/Formline/#try/hoodie/M)

The [hoodie lookbook](https://jyang1219.github.io/Formline/#lookbook/hoodie) pairs smooth flat lays with on-model views from the front, side and back. These six AI images show the original US M design. Switch to **Live 3D** to compare the simulated garment, then choose **Edit fit** to open the workspace. Opening the lookbook from Fitting or Studio keeps your current project for the live comparison. The reference images stay separate from the factory pack.

Start on the US M form with a 124 cm garment chest. Use **Chest**, **Shoulder**, **Sleeve**, **Length** or **Hem** to adjust the cut. Choose another size to load its matching dress form. Return to see the edits for each size. The measurement menu also controls the hood, cuff, pocket and ribbing.

The [product view](https://jyang1219.github.io/Formline/#studio/hoodie/M) uses sewn panels from the graded pattern. Fitting uses a body-constrained cloth simulation with shaped guides for the hood, sleeves and hems. Open **Live 3D** for the [fabric and fit references](docs/calibration.md). The 400 g/m² cotton terry uses supplier stretch figures and drape measurements from a similar 389 g/m² swatch. Confirm drape, fit and trim placement with a sewn sample. The drawcord kit needs a separate quote.

## Workflow

1. **Design** — describe a garment in English or Chinese. Compare four flat designs, inspect the fronts and backs and change the fabric or colors. Choose **Generate 4 more** to explore further. Pick one and select **Try selected in 3D**. [Open the hoodie designs](https://jyang1219.github.io/Formline/#design/hoodie/M).
2. **Pattern** — edit the 2D pieces and compare them with the dressed 3D form. Enter absolute measurements or adjustments such as `+1` or `-1/4`. Apply changes to one size or the whole size range.
3. **Fabric** — filter 24 profiles by family, fiber or weight. Change the fabric and dye from the design, pattern, fitting and studio workspaces. Use a swatch, a color picker or a HEX value. The colors are screen previews. Confirm physical swatches, blends and prices with your supplier.
4. **Fitting** — choose US XXS through XXXL to switch both garment and dress form. For a fixed comparison, enter a custom chest for tops or waist and hip for pants. Drag a point or the garment to resize it. Drag empty space around the form to rotate it. Select Pull to tug and release the fabric. Pinch to zoom and pan with two fingers. On desktop, scroll to zoom and hold Alt or Option while dragging to pan.
5. **Studio** — choose a view of the current 3D garment, set an aspect ratio and adjust the crop. The JPG and the photo in the ZIP share the same framing. The lookbook shows references for the original hoodie.
6. **Production** — export a ZIP with a five-page PDF tech pack, size and bill-of-materials CSV files, DXF patterns in millimeters and a JPG.

The app runs locally in the browser and saves projects to browser storage for that origin. No API keys or cloud account are required. English and Chinese labels, centimeters and inches are supported.

### Matched dress forms

**Smooth fit** is the default across design, pattern, fitting and on-body Studio views. It smooths the sewn mesh and brings loose fabric closer to the current form for checking proportions. It leaves the cut, ease, pattern and production measurements intact. Use **Drape** or pull the fabric in the interactive view to run the gravity and contact simulation. The smooth silhouette alone cannot predict tension or production fit.

Fitting opens with a smooth 2D flat beside the live 3D garment. Drag either view to change the same measurements. The signed readout shows the change in centimetres during the drag and the total change from the original cut on release. Press Escape to cancel. Focus a point and use the arrow keys for 0.1 cm steps or hold Shift for 1 cm. In Pattern, drag a piece to adjust its selected dimension. Each drag is one undo step. An edit stays with its selected size unless you choose all sizes. Personal measurements stay fixed until you reset the form. Older projects without an explicit custom form follow the garment's US size.

### Cloud flat lays and live fitting

[Try four rose hoodies](https://jyang1219.github.io/Formline/#collection/rose) or enter a new brief. The public site automatically renders four options in the cloud. No image model download or sign-in is required. Lightweight local previews remain available while images load, when offline or on self-hosted copies.

The browser converts supported English and Chinese phrases to garment settings. Only the render recipe including short garment lettering is submitted to the image service. A specialized cut model and textile generator work with smooth reference imagery. Live 3D uses the same measurements, dyes, supported trims and chest artwork. Arbitrary silhouettes and complex graphics are outside the current vocabulary. See [design and fitting](docs/design.md) for details.

### [Ask Formline](https://jyang1219.github.io/Formline/?assistant=1)

Open **Ask Formline** on the home page or the sparkle button beside a project name. Press **⌘/Ctrl + K** to toggle it. Try “Design a navy hoodie, size M”, then “The sleeves are too long” and “2 cm”. Check the proposed measurements and choose **Apply changes** or **Discard**. Ask “Compare M and L” or “What does it cost?” to check the current preview. **Export pack** opens the export dialog.

The bilingual assistant uses local rules and the project's measurements and cost estimates. It recognizes a limited set of garment edits and questions. Some browsers offer an optional on-device model for additional design advice in English. Its replies cannot apply edits. No hosted model or API key is required.

Chat history and assistant undo steps are temporary and separate for each project. Creating a design saves the initial brief in the project. Confirmed changes and that brief sync if you have enabled cloud sync. Keep private codes out of chat.

### Automatic cloud sync

On the [public project page](https://jyang1219.github.io/Formline/#projects), choose **Set up cloud sync → Enable cloud sync**. Save the private code somewhere secure. On a second device, enter that code and choose **Connect & merge**. No account is required. The offline HTML keeps its files local.

- Connecting merges the full project library, including reference images. The app encrypts it in the browser before sending it to the [storage service](cloud/README.md). Anyone with the code can read, change or delete the library. There is no code recovery service.
- Changes upload after editing pauses. The app checks for remote changes while open, when refocused and on reconnection. Wait for **Synced** before switching devices. If the same project was edited on both devices, compare both copies in Projects.
- Deleting a project syncs to every connected device. **Disconnect this device** keeps local projects. **Delete cloud copy** removes the remote library and retires its code. Export independent backups for long-term storage.
- The sync limit is about 4.5 MiB of project data per library. A browser can run out of local space first. Keep a backup before clearing site data.

### Save a separate file

Open **Projects** and download a `.formline` file. On the other device or at a different URL, open **Projects → Import project**. Each import creates a separate editable copy including size adjustments, the reference image and studio settings. Back up important projects before clearing browser data. Use **Try in 3D** on the homepage to open the selected garment and size directly.

## Local development

Tested with Node.js 24 and npm 11. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To build the static app, run `npm run build`. The browser entry point is `dist/client/index.html`. For a self-contained offline HTML file, run `npm run build:offline` and open `standalone/index.html`.

## Verification

| Command | Checks |
| --- | --- |
| `npm test` | Builds the app and runs the full automated test suite |
| `npm run test:stress` | Includes the 1,300-frame garment suite and a 340-frame cuff regression |
| `node scripts/check-products.mjs` | Checks 96 product views for intersections and degenerate faces in the refined textile panels |
| `npm run test:folds` | Includes 4,240 dynamic cloth frames and 2,400 rendered pocket and embroidery frames |
| `npm run check:fit` | Checks 306 initial configurations and 600 additional frames across the solver and the displayed garment mesh |

See [the solver](src/fit3d/solver.js), [continuous contact detection](src/fit3d/contact.js), [the worker bridge](src/fit3d/stream.js), [the independent mesh checks](scripts/check-drape.mjs) and [the tech pack exporter](src/pack.js).

## Accuracy and scope

The [drape and fit report](docs/calibration.md) lists the physical samples, scan studies, model assumptions and remaining differences. Run `node scripts/check-wear.mjs` to reproduce the area and length comparisons.

The browser solver uses measured dimensions to construct a pre-arranged mesh and steps it with position constraints and continuous collision checks. When several folds meet it constrains their relative motion and retries unresolved steps at half duration. Contact can temporarily limit movement. A Web Worker handles the simulation when available. WebGL2 and a CPU renderer are supported.

Formline estimates its fabric response from published swatch measurements. Pockets and embroidery follow the front panel. Sweaters use cut knit panels. The tests cover selected configurations and motions. Extreme folds can still intersect. Validate material properties, grading, seam allowances and fit on a physical sample before cutting production fabric.

## Source availability

This repository is public for inspection. **No open-source license is granted for Formline's original code or assets.** Third-party components retain their own licenses. See [third-party notices](THIRD_PARTY_NOTICES.md).
