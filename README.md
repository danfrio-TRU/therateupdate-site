# therateupdate-site

Front-end enhancements for **[therateupdate.com](https://www.therateupdate.com/)**: page layouts, calculators, FAQ and video sections, and search (schema) markup for The Rate Update with Dan Frio.

The site runs on LenderHomePage. Its Custom JavaScript box loads `tru-site-vN.js` from this repository through the jsDelivr CDN, so visitors download the code once and their browser reuses it on every page.

## How updates work
1. Add a new version file (`tru-site-v2.js`, `tru-site-v3.js`, ...). Never edit a version that is already live.
2. Point the loader in LenderHomePage → Settings → Integrations → Custom Javascript at the new file, save, then clear the site cache.
3. Keep the previous version so you can switch back instantly.

## About
Dan Frio, Mortgage Advisor, 38 years in mortgage lending. One application, one credit pull, 30+ lenders compared.

- Website: https://www.therateupdate.com/
- YouTube: https://www.youtube.com/@TheRateUpdatewithDanFrio
- Book a call: https://www.therateupdate.com/book-a-call

Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781 | Equal Housing Lender | 524 Main St, Hazard, KY 41701

## Version log
- v21 (Dec 6, 2026): TRU VIDEO EMBEDS adds three click-to-play video sections with key moments, transcripts and VideoObject markup: USDA Loans Explained (KBItzqke4lY) on /loan-programs/usda-loans, the 3 credit bureaus video (dGoQwowI7fM) on /mortgage-basics/credit, and Home Title Theft (I0Cep78mwTY) on /homeowners.
- v20 (Dec 5, 2026): on /find-homes-before-they-are-listed the TRU FC PROMO section now sits right below the hero instead of inside it.
- v19 (Dec 5, 2026): adds TRU FC PROMO, the 55-second Foreclosure.com promo (Vimeo 1252968628, embed-only) with affiliate buttons, disclosures and VideoObject markup at the top of /distressed-property-resources-for-agents-investors, and a matching section with links to that page on /find-homes-before-they-are-listed.
- v18 (Dec 4, 2026): adds TRU HC SHOW, the "Housing Crash DEBUNKED...Now Velocity Banking" show (YouTube KRAJQfPnMQU) as a click-to-play section with key moments and VideoObject markup right after the calculator on /wealth-builder. It stays hidden until the video goes public on Dec 8, 2026 at 1:00 PM CT.
- v17 (Dec 4, 2026): adds TRU VIDEO EMBEDS v1 (click-to-play YouTube sections, key moments, transcripts and VideoObject markup on /rent-vs-buy-a-home, /loan-programs/fha-loans, /reverse-mortgage, /credit-score-to-buy-a-house and /blog/how-much-house-can-i-afford-on-120k). Previously in the LenderHomePage Custom Javascript box.
