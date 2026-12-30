/* TRU SELF-EMPLOYED HUB v1 (Dec 30, 2026) - /bank-statement-loans is hub 2 of Dan's 8 situation hubs ("Self-employed
 borrowers"). The page keeps its bank statement title, H1, calculator and FAQ (it ranks for bank statement searches);
 v1 adds what the hub plan calls for so every self-employed borrower finds their way to qualify:
 - A 30-second answer above the "Do I qualify" box (#tru-dq).
 - "Other ways self-employed borrowers qualify" cards under it: 1099, CPA-prepared P&L, written verification of
   employment, asset depletion, no income documentation (primary home), and full doc with tax returns.
 - 4 questions added to the visible FAQ and the FAQPage schema.
 Both blocks carry "tru-fb tru-open" so fold-v5 leaves them open. No lender names, no quoted rates.
 data-tru-cta seh-*; PostHog event selfemployed_hub_click {cta}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/bank-statement-loans') return;
  if (window.__truSeh) return; window.__truSeh = 1;

  var CSS = '' +
    '.seh{color:#33475b;font-family:inherit}' +
    '.seh h2{color:#103860;font-size:24px;line-height:1.3;margin:26px 0 6px;font-weight:700}' +
    '.seh .sub{font-size:16px;margin:0 0 14px}' +
    '.seh-ans{background:#f4f8fc;border-left:5px solid #D4A24A;border-radius:10px;padding:16px 18px;margin:8px 0 18px}' +
    '.seh-ans b.k{display:block;font-size:12px;letter-spacing:.08em;color:#D4A24A;margin-bottom:6px}' +
    '.seh-ans p{margin:0;font-size:16.5px;line-height:1.6}' +
    '.seh-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:0 0 22px}' +
    '.seh-g .c{display:block;background:#fff;border:1px solid #cfe0f2;border-radius:12px;padding:14px 16px;color:#33475b;box-shadow:0 2px 6px rgba(16,56,96,.06);text-decoration:none!important}' +
    '.seh-g a.c:hover{border-color:#D4A24A}' +
    '.seh-g .t{display:block;color:#103860;font-weight:700;font-size:16.5px;margin-bottom:4px}' +
    '.seh-g .d{display:block;font-size:14.5px;line-height:1.45}' +
    '.seh-g .go{display:inline-block;margin-top:8px;color:#103860;font-weight:700;font-size:14px;border-bottom:2px solid #D4A24A}' +
    '@media(max-width:760px){.seh-g{grid-template-columns:1fr}.seh h2{font-size:21px}}';

  var ANS = '<div class="seh-ans"><b class="k">THE 30-SECOND ANSWER</b><p>Self-employed borrowers can qualify without tax returns. A bank statement loan uses 12 or 24 months of deposits; other programs use 1099s, a CPA-prepared profit and loss statement, or your savings and investments. Most need about two years self-employed, credit from about 620 to 660, and 10% or more down, on a primary home, second home or investment property.</p></div>';

  function card(href, cta, t, d, go) {
    return '<a class="c" href="' + href + '" data-tru-cta="seh-' + cta + '"><span class="t">' + t + '</span><span class="d">' + d + '</span><span class="go">' + go + ' &rarr;</span></a>';
  }
  var MORE = '<h2>Other ways self-employed borrowers qualify</h2>' +
    '<p class="sub">Not a bank statement fit? One of these may be. We compare them all with one application.</p>' +
    '<div class="seh-g">' +
    card('/book-a-call', '1099', '1099 income', 'Independent contractors and gig workers qualify on 1 or 2 years of 1099s instead of tax returns.', 'Ask about 1099 loans') +
    card('/book-a-call', 'pl', 'CPA-prepared P&amp;L', 'A profit and loss statement from your CPA or tax preparer stands in for tax returns, often with a few months of statements.', 'Ask about P&amp;L loans') +
    card('/book-a-call', 'wvoe', 'Written verification of employment', 'If you own part of a business that pays you, a signed employment verification form can replace pay stubs and W-2s.', 'Ask about WVOE') +
    card('/book-a-call', 'asset', 'Asset depletion', 'Retired, between ventures, or asset-rich? Savings and investment accounts are turned into monthly qualifying income.', 'Ask about asset depletion') +
    card('/no-income-documentation-mortgage', 'nodoc', 'No income documentation (primary home)', 'A program that qualifies you with no tax returns, pay stubs or debt-to-income ratio for the home you live in.', 'See the no-doc program') +
    card('/loan-programs/conventional-loans', 'fulldoc', 'Full doc with tax returns', 'Strong, steady returns? Conventional and FHA loans with 1 or 2 years of returns usually carry the lowest rates.', 'See conventional loans') +
    '</div>';

  var FAQ = [
    ['What is the easiest mortgage to get if I am self-employed?', 'If your tax returns show strong income, a conventional or FHA loan is usually easiest and cheapest. If write-offs lower your taxable income, a bank statement, 1099 or CPA-prepared P&L loan qualifies you on what you actually earn.'],
    ['Can I get a mortgage with a 1099 instead of tax returns?', 'Yes. 1099 programs use 1 or 2 years of 1099 forms to set your income, with a standard expense factor, so you do not need full tax returns.'],
    ['Can I qualify for a mortgage on my savings instead of income?', 'Yes. Asset depletion programs divide your eligible savings and investments over a set number of months to create qualifying income. It suits retirees and borrowers with large balances but irregular income.'],
    ['How long do I need to be self-employed to get a mortgage?', 'Most programs want about two years of self-employment. Some accept one year when you worked in the same line of work before going on your own.']
  ];

  function track(e) {
    var a = e.target.closest && e.target.closest('a[data-tru-cta^="seh-"]');
    if (!a) return;
    try { if (window.posthog && posthog.capture) posthog.capture('selfemployed_hub_click', { cta: a.getAttribute('data-tru-cta') }); } catch (x) {}
  }

  function addFaq() {
    var h = [].filter.call(document.querySelectorAll('h2'), function (x) { return /Bank Statement Loan Questions/i.test(x.textContent); })[0];
    var box = h && h.nextElementSibling && (h.nextElementSibling.querySelector('details') || {}).parentNode;
    if (box && !box.querySelector('[data-seh]')) {
      FAQ.forEach(function (q) {
        var d = document.createElement('details'); d.setAttribute('data-seh', '1');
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
    if (document.getElementById('seh-ans')) return;
    var dq = document.getElementById('tru-dq'), h1 = document.querySelector('h1');
    if (!dq && !h1) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var a = document.createElement('div'); a.id = 'seh-ans'; a.className = 'seh tru-fb tru-open'; a.innerHTML = ANS;
    var m = document.createElement('div'); m.id = 'seh-more'; m.className = 'seh tru-fb tru-open'; m.innerHTML = MORE;
    if (dq) { dq.parentNode.insertBefore(a, dq); dq.parentNode.insertBefore(m, dq.nextSibling); }
    else { h1.parentNode.insertBefore(m, h1.nextSibling); h1.parentNode.insertBefore(a, m); }
    addFaq();
    document.addEventListener('click', track, true);
  }

  var tries = 0;
  (function wait() {
    if ((document.getElementById('tru-dq') && [].some.call(document.querySelectorAll('h2'), function (x) { return /Bank Statement Loan Questions/i.test(x.textContent); })) || tries > 40) { build(); return; }
    tries++; setTimeout(wait, 150);
  })();
})();
