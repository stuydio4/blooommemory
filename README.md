# Bloom Memory prototype

A self-contained React single-page prototype built from the supplied Bloom Memory brief and asset manifests.

## Open locally

From this folder, run any static web server, for example:

```sh
python3 -m http.server 4173
```

Then open `http://127.0.0.1:4173/`.

## Asset note

The uploaded archives did not contain the named hero/background files or the 16 named ready-bouquet photographs. The implementation preserves every ready-bouquet filename in `app.js` as `imagePlaceholder` metadata and uses the supplied mood covers and flower-card photography as intentional editorial fallbacks.
