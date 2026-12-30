# Formline Cloud

A Cloudflare Worker serving the Formline browser application's encrypted sync endpoint. The public root links back to the project library. The sync protocol uses HTTPS POST requests with the access capability in the request body. The decryption key stays on the device. R2 stores only ciphertext at opaque object paths, with conditional writes for conflict detection. Retiring a library overwrites its ciphertext with a zero-length marker. No list or plaintext export endpoint is provided.

Run `node --test`, then `bash scripts/build.sh` and `node scripts/validate-artifact.mjs`.
