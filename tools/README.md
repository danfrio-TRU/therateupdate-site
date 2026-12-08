# Building the per-page bundles (v22+)
Run from this folder: `npm i acorn`, then `node mkbase.js <source.js> && node analyze.js && node run.js && node build.js`.
`run.js` runs every code block once per page path in a sandbox and records which pages it does anything on; a block that touches the page anywhere it can't prove otherwise is kept everywhere. `build.js` writes `out/vNN/<id>.js` bundles plus `full.js` and `out/map.json` for the router. Then copy the bundles in, commit, and write the router file pointing at that commit.
Before switching the live loader, compare every page's rendered sections against the previous version (that check found no differences for v22 apart from the new /wealth-builder button).

## v23 (Dec 7, 2026)
Same steps, using `node mkbase23.js` and `VER=v23 node build.js`. mkbase23 applies the v22 changes plus three permanent fixes: removes the Bootstrap 5-only `getOrCreateInstance` call from the phone menu block, un-escapes the closing tags in the TRU RM GUIDE template, and adds TRU CONTRAST FIX (from `addons/contrast-fix-v1.js`) as a sitewide block. Running the old `mkbase.js` with VER unset still rebuilds the live v22 files byte for byte.
