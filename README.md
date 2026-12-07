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
- v29 (Dec 7, 2026): same as v28 but loads `addons/rm-fold-v2.js` on /reverse-mortgage, which also removes duplicate content on every device: the second Eligibility Checker and the repeated sections of the embedded "TRU Guide" report (top bar, ribbon, hero, jump menu, basics, how it works, HECM vs private, costs, spouse and heirs, its FAQ, guide cards, second CTA). Kept: balance illustration, "When might it help", sources, Reverse Mortgages 101 video, disclosure footer. All FAQPage schema questions are still answered on the page. Page height: desktop about 25,700px to 17,300px, phone about 15,600px to 10,800px. To undo, point the loader back at tru-site-v28.js (or v27 for no reverse mortgage changes).
- v28 (Dec 7, 2026): same as v27 plus `addons/rm-fold-v1.js` (TRU RM FOLD v1) on /reverse-mortgage only. Fixes the "Reverse Mortgage Basics" block, which showed raw `<\/h2>`, `<\/td>` text and a broken table on every device (its closing tags were double-escaped inside String.raw); makes the dark "What you pay" (#costs) heading white, since it was navy on navy; and on phones (767px and narrower) folds the long reading sections into tap-to-open headings (page goes from about 45,300px to 17,400px on a phone). Quote, consultation, first eligibility checker, videos and Your Next Step stay open; all text stays on the page for Google. To undo, point the loader back at tru-site-v27.js.
- v27 (Dec 7, 2026): same as v26 plus `addons/video-embeds-plus-v1.js` (TRU VIDEO EMBEDS PLUS v1) on three pages: USDA Loans Explained (KBItzqke4lY) on /loan-programs/usda-loans, the 3 credit bureaus video (dGoQwowI7fM) on /mortgage-basics/credit and Home Title Theft (I0Cep78mwTY) on /homeowners, each as a click-to-play section with key moments, transcript and VideoObject markup. To undo, point the loader back at tru-site-v26.js.
- v26 (Dec 7, 2026): same as v25 plus `addons/hc-blog-gate-v1.js` (TRU HC BLOG GATE) on /blog/housing-market-crash-debunked-velocity-banking only. Until the video goes public (Dec 8, 2026 1:00 PM CT) the YouTube player in that post is replaced by a "Premieres Tue Dec 8, 1 PM CT" card; after that time the normal player shows and the add-on does nothing. To undo, point the loader back at tru-site-v25.js.
- v24 (Dec 7, 2026): same as v23 with `addons/wb-3step-v2.js`: the three /wealth-builder step buttons are now equal width, centered and color-coded (red Watch, gold Run my numbers, green Apply or book a call), and the Step 3 Apply card is green to match. To undo, point the loader back at tru-site-v23.js.
- v23 (Dec 7, 2026): same as v22 plus `addons/wb-3step-v1.js` (TRU WB 3STEP) on /wealth-builder only. PostHog showed visitors stalling about 25% down the 18,000px page, inside the full calculator, and rarely reaching Apply or Book a Call. The page is now 3 steps: 1 Watch the documentary, 2 a 3-box payoff estimate (6.99% demo rate) with the full calculator folded underneath, 3 Apply or Book a Call. Every learning section and all 11 FAQs stay on the page, folded under "Learn More", so their headings, text and schema are still there for Google. The 5-Day HELOC strip, the duplicate Next Step/Rate Watch rows and the credit band are hidden on this page only; the Dec 8 velocity banking show (TRU HC SHOW) is placed above Learn More. To undo, point the loader back at tru-site-v22.js.
- v22 (Dec 6, 2026): speed. `tru-site-v22.js` is now a small page router: each page loads only the code it uses from `/v22/<id>.js` (about 85–190 KB instead of 580 KB). Pages it does not know load `/v22/full.js`, which has everything; new blog posts load the shared blog build. Also: the Rate Watch pop-up now waits until the visitor's 2nd page and no longer shows on /wealth-builder or /book-a-call (TRU PAGE COUNT + TRU_RATE_WATCH_POPUP), and /wealth-builder gets a "Run My Wealth Builder Numbers" button right under the opening video (TRU WB QUICK RUN). To change site code from now on, edit the source blocks, rebuild the /v23 bundles and router together.
- v21 (Dec 6, 2026): adds TRU WB TOP. /wealth-builder now opens at the top of the page even when the link carries the calculator anchor (#tru-vbcalc or #wb-calc); the on-page "Run My Numbers" buttons still scroll to the calculator.
- v20 (Dec 5, 2026): on /find-homes-before-they-are-listed the TRU FC PROMO section now sits right below the hero instead of inside it.
- v19 (Dec 5, 2026): adds TRU FC PROMO, the 55-second Foreclosure.com promo (Vimeo 1252968628, embed-only) with affiliate buttons, disclosures and VideoObject markup at the top of /distressed-property-resources-for-agents-investors, and a matching section with links to that page on /find-homes-before-they-are-listed.
- v18 (Dec 4, 2026): adds TRU HC SHOW, the "Housing Crash DEBUNKED...Now Velocity Banking" show (YouTube KRAJQfPnMQU) as a click-to-play section with key moments and VideoObject markup right after the calculator on /wealth-builder. It stays hidden until the video goes public on Dec 8, 2026 at 1:00 PM CT.
- v17 (Dec 4, 2026): adds TRU VIDEO EMBEDS v1 (click-to-play YouTube sections, key moments, transcripts and VideoObject markup on /rent-vs-buy-a-home, /loan-programs/fha-loans, /reverse-mortgage, /credit-score-to-buy-a-house and /blog/how-much-house-can-i-afford-on-120k). Previously in the LenderHomePage Custom Javascript box.
