# Formline Cloud

A Cloudflare Worker serving the Formline browser application's encrypted sync endpoint. The public root links back to the project library. The sync protocol uses HTTPS POST requests with the access capability in the request body. The decryption key stays on the device. R2 stores only ciphertext at opaque object paths, with conditional writes for conflict detection. Retiring a library overwrites its ciphertext with a zero-length marker. No list or plaintext export endpoint is provided.

The unbundled Worker entry point is [worker.js](worker.js). It uses the R2 binding `BUCKET` and accepts the public GitHub Pages origin. Run `node --test tests/cloud*.test.mjs` at the repository root for protocol, concurrency, validation and storage checks. [cloudProtocol.js](../src/cloudProtocol.js) contains the matching browser protocol. The static site and Worker have separate deployments.

The server has no recovery key. Keep the private pairing code outside the browser. A local project file remains usable after disconnection. The service keeps a single encrypted snapshot per active library. It does not provide full version history.

## Image generation

The public frontend also posts one bounded recipe per image to `/v2/garment`. This route has no access to the storage binding. Cloud images and the fit header are returned directly with no-store headers. See [design](../docs/design.md) for the inputs and limits. The renderer accepts only the official web origin. CORS is a browser restriction and does not authenticate a caller.

After installing dependencies and dwebp, run `npm run build:cloud` from the repository root. The output `dist/cloud/index.js` is an ESM worker with the two compressed atlas sheets embedded. Passing a destination after `--` overrides that path. Publish it separately from the browser application and preserve the existing encrypted library binding. A deployment must include the generated atlas. The server tests use an injected fixture for the unbundled renderer.
