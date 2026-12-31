# Third-party notices

Formline's original code and artwork have no open-source license. The licenses listed here apply to the respective third-party components.

## Included code

[Three.js](https://github.com/mrdoob/three.js/tree/r170) revision 170 is included as [three.module.js](src/native/three.module.js). Its [MIT license and copyright notice](src/native/LICENSE) apply to Three.js.

## Packages installed by npm

The exact versions and dependency tree are recorded in [package-lock.json](package-lock.json). Each package retains its own license and copyright notices.

| Component | License |
| --- | --- |
| Inter variable font via @fontsource-variable/inter | [SIL Open Font License 1.1](docs/Inter-OFL.txt) |
| React and React DOM | MIT |
| Tabler Icons React | MIT |
| fflate | MIT |
| html2canvas | MIT |
| jsPDF | MIT |
| Vite, @vitejs/plugin-react and vite-plugin-singlefile | MIT |

## Illustrations and references

The six WebP images under `src/art/` are AI-generated garment and fabric illustrations. The garment previews in `docs/` were rendered from the included Formline templates. [Nike's US unisex size guide](https://www.nike.com/size-fit/gender-neutral-clothing-mens-based-alpha/) is the reference for the default body ranges. Measurements and ease vary by brand.

## Optional on-device image model

When requested, the browser downloads [Diffusers.js](https://github.com/huggingface/diffusers.js) by Hugging Face and [Bonsai Image](https://huggingface.co/prism-ml/bonsai-image-ternary-4B-mlx-2bit) by Prism ML directly from jsDelivr and Hugging Face. Both are offered under Apache 2.0. Bonsai Image builds on FLUX.2 [klein] 4B by Black Forest Labs and Qwen3-4B by Alibaba Cloud. Model weights are separate from this repository and its hosted build.

The front and back texture sheets under `src/art/atlas` are AI-generated illustrations.
