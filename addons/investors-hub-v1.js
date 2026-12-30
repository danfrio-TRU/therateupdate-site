/* TRU INVESTORS HUB v1 (Dec 30, 2026) - /investors is hub 3 of Dan's 8 situation hubs ("Real estate investors").
 The page already works as a hub (deal doors, next-step bar, guides, FAQ), so v1 only fills the gaps from the hub plan:
 - A 30-second answer right under the intro line.
 - "More investor programs" row under the deal doors: no-ratio DSCR, foreign national investors, fix-and-flip and
   bridge loans (all to /book-a-call, since there is no page for them yet).
 - 3 questions added to "Investor Loan Questions" and to the FAQPage schema.
 /dscr-loans stays the DSCR product page (it ranks for DSCR searches); this page is the investor starting point.
 No lender names, no quoted rates. data-tru-cta ivh-*; PostHog event investors_hub_click {cta}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/investors') return;
  if (window.__truIvh) return; window.__truIvh = 1;

  var CSS = '' +
    '.ivh{color:#33475b;font-family:inherit;max-width:1028px;margin-left:auto;margin-right:auto}' +
    '.ivh-ans{background:#f4f8fc;border-left:5px solid #D4A24A;border-radius:10px;padding:16px 18px;margin:4px 0 18px}' +
    '.ivh-ans b.k{display:block;font-size:12px;letter-spacing:.08em;color:#D4A24A;margin-bottom:6px}' +
    '.ivh-ans p{margin:0;font-size:16.5px;line-height:1.6}' +
    '.ivh-more{margin:6px 0 22px}.ivh-more .hd{font-size:12px;letter-spacing:.08em;color:#103860;font-weight:700;margin:0 0 10px}' +
    '.ivh-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}' +
    '.ivh-g a{display:block;background:#fff;border:1px solid #cfe0f2;border-radius:12px;padding:14px 16px;text-decoration:none!important;color:#33475b;box-shadow:0 2px 6px rgba(16,56,96,.06)}' +
    '.ivh-g a:hover{border-color:#D4A24A}' +
    '.ivh-g .t{display:block;color:#103860;font-weight:700;font-size:16.5px;margin-bottom:4px}' +
    '.ivh-g .d{display:block;font-size:14.5px;line-height:1.45}' +
    '.ivh-g .go{display:inline-block;margin-top:8px;color:#103860;font-weight:700;font-size:14px;border-bottom:2px solid #D4A24A}' +
    '@media(max-width:700px){.ivh-g{grid-template-columns:1fr}}';

  var ANS = '<div class="ivh-ans"><b class="k">THE 30-SECOND ANSWER</b><p>Most investors qualify one of two ways. A DSCR loan qualifies the rental on its rent, with no tax returns, on 1 to 8 units, in your name or your LLC. A bank statement loan qualifies you on 12 or 24 months of deposits. Expect credit around 620 to 700 and 20% to 25% down; cash-out on a rental usually goes up to 70% to 75% of its value.</p></div>';

  var MORE = '<div class="ivh-more"><p class="hd">MORE INVESTOR PROGRAMS</p><div class="ivh-g">' +
    '<a href="/book-a-call" data-tru-cta="ivh-noratio"><span class="t">Rent doesn\'t cover the payment?</span><span class="d">No-ratio DSCR programs can qualify a rental even when the rent comes in below the payment, with a larger down payment.</span><span class="go">Talk it through &rarr;</span></a>' +
    '<a href="/book-a-call" data-tru-cta="ivh-foreign"><span class="t">Investing from outside the U.S.?</span><span class="d">Foreign national DSCR programs finance U.S. rentals without a U.S. credit history, usually with 30% or more down.</span><span class="go">Talk it through &rarr;</span></a>' +
    '<a href="/book-a-call" data-tru-cta="ivh-flip"><span class="t">Fix-and-flip or bridge loan?</span><span class="d">Short-term financing for a purchase and rehab, or to close fast before long-term financing. Tell us the deal and the timeline.</span><span class="go">Talk it through &rarr;</span></a>' +
    '</div></div>';

  var FAQ = [
    ['Can I get a DSCR loan if the rent does not cover the payment?', 'Yes. No-ratio DSCR programs allow a ratio below 1.00, or no minimum at all, in exchange for a larger down payment and a higher credit score. Most start around 640 to 660 credit with 20% to 25% down.'],
    ['Can a foreign national get a mortgage on a U.S. rental property?', 'Yes. Foreign national DSCR programs qualify the property on its rent and do not need a U.S. credit score. Expect about 30% down or more and reserves held in a U.S. account.'],
    ['Do you offer fix-and-flip or bridge loans?', 'Yes, through our investor lending partners for purchase-and-rehab and short-term bridge financing. Book a call with the address, purchase price, rehab budget and timeline, and we will match the right program.']
  ];

  function track(e) {
    var a = e.target.closest && e.target.closest('a[data-tru-cta^="ivh-"]');
    if (!a) return;
    try { if (window.posthog && posthog.capture) posthog.capture('investors_hub_click', { cta: a.getAttribute('data-tru-cta') }); } catch (x) {}
  }

  function build() {
    var doors = document.getElementById('tru-ip-doors');
    var h1 = document.querySelector('h1');
    if (!h1 || document.getElementById('ivh-ans')) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

    var a = document.createElement('div'); a.id = 'ivh-ans'; a.className = 'ivh'; a.innerHTML = ANS;
    if (doors) doors.parentNode.insertBefore(a, doors);
    else h1.parentNode.insertBefore(a, h1.nextSibling);

    if (doors) {
      var m = document.createElement('div'); m.id = 'ivh-more'; m.className = 'ivh'; m.innerHTML = MORE;
      var g = doors.querySelector('.ivh-more'); if (!g) doors.parentNode.insertBefore(m, doors.nextSibling);
    }

    var h = [].filter.call(document.querySelectorAll('h2,h3'), function (x) { return /Investor Loan Questions/i.test(x.textContent); })[0];
    if (h && !document.querySelector('details[data-ivh]')) {
      var last = h; for (var n = h.nextElementSibling; n && n.tagName === 'DETAILS'; n = n.nextElementSibling) last = n;
      FAQ.forEach(function (q) {
        var d = document.createElement('details'); d.setAttribute('data-ivh', '1');
        d.innerHTML = '<summary>' + q[0] + '</summary><p>' + q[1] + '</p>';
        last.parentNode.insertBefore(d, last.nextSibling); last = d;
      });
    }
    var s = [].filter.call(document.querySelectorAll('script[type="application/ld+json"]'), function (x) { return /FAQPage/.test(x.textContent); })[0];
    try {
      var j = s ? JSON.parse(s.textContent) : { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [] };
      var have = {}; (j.mainEntity || []).forEach(function (q) { have[q.name] = 1; });
      FAQ.forEach(function (q) { if (!have[q[0]]) j.mainEntity.push({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } }); });
      if (!s) { s = document.createElement('script'); s.type = 'application/ld+json'; document.head.appendChild(s); }
      s.textContent = JSON.stringify(j);
    } catch (x) {}
    document.addEventListener('click', track, true);
  }

  var tries = 0;
  (function wait() {
    if ((document.getElementById('tru-ip-doors') && [].some.call(document.querySelectorAll('h2'), function (x) { return /Investor Loan Questions/i.test(x.textContent); })) || tries > 40) { build(); return; }
    tries++; setTimeout(wait, 150);
  })();
})();
