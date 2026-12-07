# Building the per-page bundles (v22+)
Run from this folder: `npm i acorn`, then `node mkbase.js <source.js> && node analyze.js && node run.js && node build.js`.
`run.js` runs every code block once per page path in a sandbox and records which pages it does anything on; a block that touches the page anywhere it can't prove otherwise is kept everywhere. `build.js` writes `out/vNN/<id>.js` bundles plus `full.js` and `out/map.json` for the router. Then copy the bundles in, commit, and write the router file pointing at that commit.
Before switching the live loader, compare every page's rendered sections against the previous version (that check found no differences for v22 apart from the new /wealth-builder button).
