/* TRU VETERANS HUB v1 (Dec 30, 2026) - /loan-programs/va-loans becomes hub 6 of Dan's 8 situation hubs ("Veterans").
 The page keeps its title, H1, rate widget, calculators, videos and FAQ (it ranks for VA searches); v1 adds:
 - A 30-second answer right under the H1.
 - "VA options by situation" cards: buying 0% down, IRRRL, VA cash-out, credit under 620, build or renovate, VA jumbo.
 - 4 questions added to the visible FAQ and the FAQPage schema.
 Both blocks carry "tru-fb tru-open" so fold-v5 leaves them open. No lender names, no quoted rates.
 Facts from the TRU Product Finder (VA section 15): no-FICO VA lenders, 500 FICO VA, VA to $4M, 100% cash-out,
 VA One-Time Close, VA renovation. data-tru-cta vah-*; PostHog event veterans_hub_click {cta}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/loan-programs/va-loans') return;
  if (window.__truVah) return; window.__truVah = 1;

  var CSS = '' +
    '.vah{color:#33475b;font-family:inherit}' +
    '.vah h2{color:#103860;font-size:24px;line-height:1.3;margin:26px 0 6px;font-weight:700}' +
    '.vah .sub{font-size:16px;margin:0 0 14px}' +
    '.vah-ans{background:#f4f8fc;border-left:5px solid #D4A24A;border-radius:10px;padding:16px 18px;margin:8px 0 18px}' +
    '.vah-ans b.k{display:block;font-size:12px;letter-spacing:.08em;color:#D4A24A;margin-bottom:6px}' +
    '.vah-ans p{margin:0;font-size:16.5px;line-height:1.6}' +
    '.vah-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:0 0 22px}' +
    '.vah-g .c{display:block;background:#fff;border:1px solid #cfe0f2;border-radius:12px;padding:14px 16px;color:#33475b;box-shadow:0 2px 6px rgba(16,56,96,.06);text-decoration:none!important}' +
    '.vah-g a.c:hover{border-color:#D4A24A}' +
    '.vah-g .t{display:block;color:#103860;font-weight:700;font-size:16.5px;margin-bottom:4px}' +
    '.vah-g .d{display:block;font-size:14.5px;line-height:1.45}' +
    '.vah-g .go{display:inline-block;margin-top:8px;color:#103860;font-weight:700;font-size:14px;border-bottom:2px solid #D4A24A}' +
    '@media(max-width:760px){.vah-g{grid-template-columns:1fr}.vah h2{font-size:21px}}';

  var ANS = '<div class="vah-ans"><b class="k">THE 30-SECOND ANSWER</b><p>VA loans let eligible veterans, active-duty service members, National Guard and Reserve members, and some surviving spouses buy a primary home with 0% down and no monthly mortgage insurance. The VA sets no minimum credit score: many lenders want 620, but by shopping 30+ lenders we reach programs at 580, 500 and even no score. With full entitlement there is no VA loan limit, and loans go up to $4 million. Already have a VA loan? An IRRRL can lower your rate with little paperwork, and VA cash-out can go up to 100% of your home\'s value.</p></div>';

  function card(href, cta, t, d, go) {
    return '<a class="c" href="' + href + '" data-tru-cta="vah-' + cta + '"><span class="t">' + t + '</span><span class="d">' + d + '</span><span class="go">' + go + ' &rarr;</span></a>';
  }
  var MORE = '<h2>VA options by situation</h2>' +
    '<p class="sub">Pick the one that sounds like you. One application compares them across 30+ lenders.</p>' +
    '<div class="vah-g">' +
    card('/apply-now', 'buy', 'Buying with 0% down', 'No down payment and no PMI on a primary home, 1 to 4 units, as long as you live in one of them.', 'Start your VA approval') +
    card('/va-refinance', 'irrrl', 'Lower my VA rate (IRRRL)', 'The VA streamline refinance: usually no appraisal and no income paperwork, and the funding fee is just 0.5%.', 'See VA refinance options') +
    card('/va-refinance', 'cashout', 'VA cash-out refinance', 'Turn equity into cash, or move a conventional or FHA loan into a VA loan to drop mortgage insurance.', 'See VA cash-out') +
    card('/bad-credit-mortgage', 'credit', 'Credit score under 620', 'VA programs reach scores in the 500s, and some need no score at all.', 'Low-score VA options') +
    card('/renovation-loans', 'build', 'Build or renovate', 'VA renovation loans roll repairs into the loan, and a one-time-close VA construction loan builds new with 0% down.', 'See renovation and construction') +
    card('/book-a-call', 'jumbo', 'Big loan amount (VA jumbo)', 'With full entitlement there is no VA loan limit. Our lenders go up to $4 million, still with 0% down.', 'Ask about VA jumbo') +
    '</div>';

  var FAQ = [
    ['What credit score do I need for a VA loan?', 'The VA sets no minimum. Many lenders require 620, but some go to 580 or 500, and a few approve VA loans with no credit score. Comparing 30+ lenders lets us find the ones that fit your score.'],
    ['Is there a limit on how much I can borrow with a VA loan?', 'Not if you have full entitlement. Since 2020 there is no VA loan limit for borrowers with full entitlement, and our lenders go up to $4 million with 0% down. If part of your entitlement is tied up in another VA loan, county limits apply to the rest.'],
    ['Can I use my VA loan benefit more than once?', 'Yes. Your entitlement is restored when a VA loan is paid off, and if you still have remaining entitlement you may be able to have two VA loans at the same time.'],
    ['Who does not have to pay the VA funding fee?', 'Veterans who receive VA disability compensation, active-duty members who received a Purple Heart, and surviving spouses who receive Dependency and Indemnity Compensation are exempt. Everyone else can roll the fee into the loan.']
  ];

  function track(e) {
    var a = e.target.closest && e.target.closest('a[data-tru-cta^="vah-"]');
    if (!a) return;
    try { if (window.posthog && posthog.capture) posthog.capture('veterans_hub_click', { cta: a.getAttribute('data-tru-cta') }); } catch (x) {}
  }

  function addFaq() {
    var h = [].filter.call(document.querySelectorAll('h2'), function (x) { return /VA Loan Questions/i.test(x.textContent); })[0];
    var box = h && h.nextElementSibling && (h.nextElementSibling.querySelector('details') || {}).parentNode;
    if (box && !box.querySelector('[data-vah]')) {
      FAQ.forEach(function (q) {
        var d = document.createElement('details'); d.setAttribute('data-vah', '1');
        d.innerHTML = '<summary>' + q[0] + '</summary><div>' + q[1] + '</div>';
        box.appendChild(d);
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
  }

  function build() {
    if (document.getElementById('vah-ans')) return;
    var h1 = document.querySelector('h1');
    if (!h1) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var a = document.createElement('div'); a.id = 'vah-ans'; a.className = 'vah tru-fb tru-open'; a.innerHTML = ANS;
    var m = document.createElement('div'); m.id = 'vah-more'; m.className = 'vah tru-fb tru-open'; m.innerHTML = MORE;
    h1.parentNode.insertBefore(m, h1.nextSibling); h1.parentNode.insertBefore(a, m);
    addFaq();
    document.addEventListener('click', track, true);
  }

  var tries = 0;
  (function wait() {
    if ((document.querySelector('h1') && [].some.call(document.querySelectorAll('h2'), function (x) { return /VA Loan Questions/i.test(x.textContent); })) || tries > 40) { build(); return; }
    tries++; setTimeout(wait, 150);
  })();
})();
