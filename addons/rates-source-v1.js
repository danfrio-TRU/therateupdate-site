/* TRU RATES SOURCE v1 (Dec 29, 2026) - /todays-rates only.
 The daily rates (data/rates.json) now come from Optimal Blue's Mortgage Market Indices (OBMMI) via FRED, not the
 Mortgage News Daily Rate Index (Dan, Dec 29, 2026: don't reproduce data from Matt Graham's sites). The page's own
 code block still carried MND's methodology, quotes and source link; this rewrites that text on load.
 OBMMI: each daily value is the average of the qualifying rate locks made that day through Optimal Blue's pricing
 engine (which the series notes say covers over a third of U.S. mortgage transactions). Citation is required.
 Text only; no features changed. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/todays-rates') return;
  var SUB = 'National average rates from the Optimal Blue Mortgage Market Indices, based on actual rate locks and updated each business day.';
  var PARAS = [
    [/^About these numbers/i, '<b>About these numbers.</b> The rates above are the Optimal Blue Mortgage Market Indices (OBMMI), published daily through FRED by the Federal Reserve Bank of St. Louis. Each value is the average of the actual rate locks made that day through Optimal Blue\u2019s pricing engine, which covers a large share of U.S. mortgage transactions. They are national averages, not a quote or an offer.'],
    [/stated assumptions/i, '<b>What drives your own rate.</b> These are averages across all qualifying locks of each loan type. Your rate depends on your credit score, down payment or equity, loan amount, property type, occupancy and the points you choose, so it can be higher or lower than the average.'],
    [/^Why no APR/i, '<b>Why no APR or fees are shown.</b> A national average has no single set of fees, so there is no honest way to show one APR. Your Loan Estimate shows your exact rate, points, fees and APR.'],
    [/^Best use of this data/i, '<b>Best use of this data.</b> Watch the change from day to day and week to week. The direction of the average tells you which way the market is moving, even though your own quote will differ.']
  ];
  var SRC = 'Source: Optimal Blue, Mortgage Market Indices (30-Year Fixed Conforming, 15-Year Fixed, FHA, VA, Jumbo and USDA), retrieved from FRED, Federal Reserve Bank of St. Louis (fred.stlouisfed.org/series/OBMMIC30YF). For demonstration purposes only.';
  function fix() {
    var done = 0;
    [].forEach.call(document.querySelectorAll('p.tru-rp-sub'), function (p) { if (/mortgage news daily/i.test(p.textContent)) { p.textContent = SUB; } done++; });
    [].forEach.call(document.querySelectorAll('p'), function (p) {
      var t = p.textContent.replace(/\s+/g, ' ').trim();
      PARAS.forEach(function (x) { if (x[0].test(t) && /MND|mortgage news daily|top tier|we do not include apr|per mnd/i.test(t)) { p.innerHTML = x[1]; done++; } });
    });
    [].forEach.call(document.querySelectorAll('p.tru-rp-nmls'), function (p) {
      [].forEach.call(p.querySelectorAll('a'), function (a) {
        if (/mortgagenewsdaily/i.test(a.href)) { a.href = 'https://fred.stlouisfed.org/series/OBMMIC30YF'; a.textContent = 'fred.stlouisfed.org/series/OBMMIC30YF'; }
      });
      var w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), n;
      while ((n = w.nextNode())) if (/Mortgage News Daily Rate Index/i.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/Source:\s*Mortgage News Daily Rate Index,?\s*/i, '').replace(/Mortgage News Daily Rate Index/i, 'Optimal Blue Mortgage Market Indices via FRED');
      if (!p.getAttribute('data-tru-src')) { var s = document.createElement('span'); s.style.display = 'block'; s.textContent = SRC; p.insertBefore(s, p.firstChild); p.setAttribute('data-tru-src', '1'); }
    });
    [].forEach.call(document.querySelectorAll('a[href*="mortgagenewsdaily"]'), function (a) { a.href = 'https://fred.stlouisfed.org/series/OBMMIC30YF'; if (/mortgagenewsdaily/i.test(a.textContent)) a.textContent = 'fred.stlouisfed.org/series/OBMMIC30YF'; });
    return done;
  }
  var n = 0, iv = setInterval(function () { n++; fix(); if (n > 20) clearInterval(iv); }, 300);
})();
