/* TRU BUYER HUB v1 (Dec 30, 2026) - /first-time-home-buyer is hub 1 of Dan's 8 situation hubs ("Buying your first home").
 The page already has the program matcher, the quick affordability card, the 12-step video series and the program
 comparison, so v1 adds only what the hub plan calls for:
 - A 30-second answer as the first block inside #tru-fthb (the dense-mode header script hides other siblings).
 - "Ways to need less cash up front" cards after the "less down than you think" section: down payment assistance,
   0% down VA and USDA, 3% down conventional, 2-1 temporary buydown, seller-paid closing costs, buy before you sell.
 - A "First-Time Home Buyer Questions" FAQ (6 questions) at the end of #tru-fthb, with FAQPage schema (the page had none).
 Blocks carry "tru-fb tru-open" so fold-v5 leaves them open. No lender names, no quoted rates.
 data-tru-cta byh-*; PostHog event buyer_hub_click {cta}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/first-time-home-buyer') return;
  if (window.__truByh) return; window.__truByh = 1;

  var CSS = '' +
    '.byh{color:#33475b;font-family:inherit}' +
    '.byh h2{color:#103860;font-size:24px;line-height:1.3;margin:26px 0 6px;font-weight:700}' +
    '.byh .sub{font-size:16px;margin:0 0 14px}' +
    '.byh-ans{background:#f4f8fc;border-left:5px solid #D4A24A;border-radius:10px;padding:16px 18px;margin:8px 0 18px}' +
    '.byh-ans b.k{display:block;font-size:12px;letter-spacing:.08em;color:#D4A24A;margin-bottom:6px}' +
    '.byh-ans p{margin:0;font-size:16.5px;line-height:1.6}' +
    '.byh-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:0 0 22px}' +
    '.byh-g a{display:block;background:#fff;border:1px solid #cfe0f2;border-radius:12px;padding:14px 16px;color:#33475b;box-shadow:0 2px 6px rgba(16,56,96,.06);text-decoration:none!important}' +
    '.byh-g a:hover{border-color:#D4A24A}' +
    '.byh-g .t{display:block;color:#103860;font-weight:700;font-size:16.5px;margin-bottom:4px}' +
    '.byh-g .d{display:block;font-size:14.5px;line-height:1.45}' +
    '.byh-g .go{display:inline-block;margin-top:8px;color:#103860;font-weight:700;font-size:14px;border-bottom:2px solid #D4A24A}' +
    '.byh-faq details{border-bottom:1px solid #e3ecf6;padding:12px 0}.byh-faq summary{cursor:pointer;color:#103860;font-weight:700;font-size:16.5px}' +
    '.byh-faq details p{margin:8px 0 0;font-size:16px;line-height:1.6}' +
    '@media(max-width:760px){.byh-g{grid-template-columns:1fr}.byh h2{font-size:21px}}';

  var ANS = '<div class="byh-ans"><b class="k">THE 30-SECOND ANSWER</b><p>Most first-time buyers need far less than 20% down: 3% on many conventional loans, 3.5% on FHA, and nothing on VA or USDA. FHA starts around 580 credit and conventional around 620. Down payment assistance, seller-paid closing costs and a temporary rate buydown can cut what you need at the closing table even further. One pre-approval with us checks every program across 30+ lenders.</p></div>';

  function card(href, cta, t, d, go) {
    return '<a href="' + href + '" data-tru-cta="byh-' + cta + '"><span class="t">' + t + '</span><span class="d">' + d + '</span><span class="go">' + go + ' &rarr;</span></a>';
  }
  var MORE = '<h2>Ways to need less cash up front</h2>' +
    '<p class="sub">Stack these with the right loan and the amount you need to buy can drop a lot.</p>' +
    '<div class="byh-g">' +
    card('/down-payment-assistance', 'dpa', 'Down payment assistance', 'Grants and forgivable or repayable second mortgages that cover some or all of your down payment.', 'See DPA programs') +
    card('/loan-programs/va-loans', 'va', '0% down: VA and USDA', 'Veterans and service members put nothing down on VA. USDA does the same in eligible areas for buyers under its income limits.', 'See VA loans') +
    card('/loan-programs/conventional-loans', 'conv3', '3% down conventional', 'First-time buyer conventional programs start at 3% down, and mortgage insurance drops off as you build equity.', 'See conventional loans') +
    card('/book-a-call', 'buydown', '2-1 temporary buydown', 'A lower payment in years one and two, often paid by the seller, so the first years are easier while your income grows.', 'Ask about a buydown') +
    card('/book-a-call', 'sellercred', 'Seller-paid closing costs', 'Sellers can often pay part of your closing costs. We help your agent ask for the right amount for your loan type.', 'Talk it through') +
    card('/buy-before-you-sell', 'bbys', 'Own a home already?', 'Buy your next home before you sell the one you have, with a non-contingent offer.', 'Buy before you sell') +
    '</div>';

  var FAQ = [
    ['How much do I need for a down payment on my first home?', 'Often 3% to 3.5% of the price on conventional and FHA loans, and nothing on VA or USDA. Down payment assistance can cover some or all of that. Plan for closing costs too, usually about 2% to 5% of the price, which sellers can sometimes pay.'],
    ['What credit score do I need to buy my first home?', 'FHA loans start around 580, and some go lower with a larger down payment. Conventional loans usually start at 620. A higher score lowers your rate and mortgage insurance, so it is worth checking your score before you shop.'],
    ['Is FHA or conventional better for a first-time buyer?', 'FHA is usually easier with lower credit or higher debt. Conventional is often cheaper with good credit, because its mortgage insurance can come off later. We price both side by side for you.'],
    ['What is a 2-1 buydown?', 'A temporary buydown lowers your rate by 2% in year one and 1% in year two, then it returns to the note rate. The cost is paid up front, often by the seller, and you must still qualify at the full rate.'],
    ['Do I have to be a first-time buyer to use these programs?', 'No. FHA, VA and USDA are open to repeat buyers. Many 3% down and assistance programs count you as first-time if you have not owned a home in the last three years.'],
    ['How do I get pre-approved?', 'Start one application and allow one credit pull. We compare 30+ lenders, tell you what you qualify for, and give you a pre-approval letter to shop with.']
  ];

  function track(e) {
    var a = e.target.closest && e.target.closest('a[data-tru-cta^="byh-"]');
    if (!a) return;
    try { if (window.posthog && posthog.capture) posthog.capture('buyer_hub_click', { cta: a.getAttribute('data-tru-cta') }); } catch (x) {}
  }

  function build() {
    var root = document.getElementById('tru-fthb');
    if (!root || document.getElementById('byh-ans')) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

    var a = document.createElement('div'); a.id = 'byh-ans'; a.className = 'byh tru-fb tru-open'; a.innerHTML = ANS;
    root.insertBefore(a, root.firstChild);

    var m = document.createElement('div'); m.id = 'byh-more'; m.className = 'byh tru-fb tru-open'; m.innerHTML = MORE;
    var ftg = document.getElementById('tru-ftg');
    if (ftg && ftg.parentNode === root) root.insertBefore(m, ftg); else a.parentNode.insertBefore(m, a.nextSibling);

    var f = document.createElement('div'); f.id = 'byh-faq'; f.className = 'byh byh-faq tru-fb tru-open';
    f.innerHTML = '<h2>First-Time Home Buyer Questions</h2>' + FAQ.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('');
    root.appendChild(f);

    var s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'byh-faq-ld';
    s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(function (q) { return { '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } }; }) });
    if (![].some.call(document.querySelectorAll('script[type="application/ld+json"]'), function (x) { return /FAQPage/.test(x.textContent); })) document.head.appendChild(s);
    document.addEventListener('click', track, true);
  }

  var tries = 0;
  (function wait() {
    if (document.getElementById('tru-ftg') || tries > 40) { build(); return; }
    tries++; setTimeout(wait, 150);
  })();
})();
