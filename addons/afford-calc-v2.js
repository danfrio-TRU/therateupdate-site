/* TRU AFFORDABILITY CALCULATOR v2 (Dec 12, 2026; v2: results end with Dan's 3 next steps - start my application, watch the 12-step walkthrough on the page, schedule a free one-on-one) - /how-much-house-can-i-afford only.
 Native, on-site replacement for the Home Buyer Power Calculator app (Dan: clients never leave the site).
 - Inputs: household income, monthly debts, down payment, loan type (Conventional 3% / FHA 3.5% / VA 0% / USDA 0%),
   credit range, rate (prefilled from the site's own /todays-rates table), term, property tax %, insurance, HOA.
 - Results: comfortable price (36% debt-to-income) and stretch price (43%), full monthly payment with taxes,
   insurance, mortgage insurance / FHA MIP / USDA fee, HOA; loan amount; cash to close (down + ~3% closing costs).
 - Assumptions: Conventional PMI by credit and LTV (approximate), FHA 1.75% upfront + 0.55% yearly MIP,
   VA funding fee 2.15% / 1.5% / 1.25% by down payment (first use), USDA 1% upfront + 0.35% yearly. Estimates only.
 - SEO content: how it works, salary table computed at today's rate, what counts as debt, ways to afford more, FAQ + FAQPage schema.
 - The LenderHomePage page body is hidden; header, menu and footer stay. CTAs: get pre-approved, Talk to our team
   (Alan's home-buyer OnceHub page, UTM tagged), apply. PostHog: affordability_calculated {loan, credit}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/how-much-house-can-i-afford' || window.__truAff) return; window.__truAff = true;
  var BOOK = 'https://go.oncehub.com/pbtb-home-buyers?utm_source=therateupdate&utm_medium=website&utm_campaign=home-buyers&utm_content=how-much-house-can-i-afford';
  var RATES = { conv: 7.0, conv15: 6.5, fha: 6.75, va: 6.75, usda: 6.75 }, RATE_DATE = '', rateTouched = false;

  var css = [
    'a.tru5-strip,.section-banner-inner{display:none!important}body{padding-top:0!important}',
    'body.tru-af-on section.is-section,body.tru-af-on #tru-p4-end{display:none!important}',
    '#tru-af{font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;color:#13233a;background:#fff}',
    '#tru-af *{box-sizing:border-box}',
    '#tru-af .w{max-width:1120px;margin:0 auto;padding:0 18px}',
    '#tru-af .sec{padding:40px 0}',
    '#tru-af .alt{background:#f4f7fb}',
    '#tru-af .eye{display:block;text-align:center;font-size:13px;font-weight:800;letter-spacing:.1em;color:#13804a;margin:0 0 8px}',
    '#tru-af h1{font-size:44px!important;line-height:1.12!important;font-weight:900!important;color:#103860!important;margin:6px 0 12px!important;text-align:center}',
    '#tru-af .lead{text-align:center;font-size:18px;color:#4a5a70;max-width:780px;margin:0 auto 26px;line-height:1.5}',
    '#tru-af h2{font-size:30px!important;font-weight:900!important;color:#103860!important;margin:0 0 10px!important;line-height:1.2!important}',
    '#tru-af h3{font-size:19px!important;font-weight:800!important;color:#103860!important;margin:18px 0 6px!important}',
    '#tru-af p,#tru-af li{font-size:16.5px;line-height:1.6;color:#2b3b52}',
    '#tru-af a{color:#103860;font-weight:700}',
    '#tru-af .calc{display:grid;grid-template-columns:1fr 1fr;gap:22px;align-items:start}',
    '#tru-af .card{background:#fff;border:1px solid #dde3ea;border-radius:16px;padding:22px;box-shadow:0 8px 26px rgba(16,56,96,.08)}',
    '#tru-af .card.res{background:#103860;color:#fff;border:0;position:sticky;top:12px}',
    '#tru-af .step{font-size:12px;font-weight:900;letter-spacing:.1em;color:#D4A24A;margin:0 0 6px}',
    '#tru-af .card h3{margin-top:0!important}',
    '#tru-af label{display:block;font-size:14px;font-weight:700;color:#2b3b52;margin:14px 0 6px}',
    '#tru-af label small{font-weight:500;color:#6a778a}',
    '#tru-af input[type=text]{width:100%;font-size:19px;font-weight:700;padding:12px 14px;border:2px solid #D4A24A;border-radius:10px;color:#103860;background:#fffdf7;outline:none}',
    '#tru-af input[type=text]:focus{border-color:#103860;background:#fff}',
    '#tru-af .seg{display:flex;flex-wrap:wrap;gap:8px}',
    '#tru-af .seg button{flex:1 1 auto;min-width:72px;padding:10px 10px;border:2px solid #cfd8e3;background:#fff;color:#103860;border-radius:10px;font-weight:800;font-size:14px;cursor:pointer;line-height:1.2}',
    '#tru-af .seg button small{display:block;font-weight:600;font-size:11.5px;color:#6a778a}',
    '#tru-af .seg button.on{border-color:#103860;background:#103860;color:#fff}',
    '#tru-af .seg button.on small{color:#cfdbea}',
    '#tru-af .row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
    '#tru-af details.adv{margin-top:14px;border-top:1px solid #e6ebf1;padding-top:10px}',
    '#tru-af details.adv summary{cursor:pointer;font-weight:800;color:#103860;font-size:14px}',
    '#tru-af .note{font-size:12.5px;color:#6a778a;margin-top:6px;line-height:1.45}',
    '#tru-af .res .empty{font-size:17px;color:#cfdbea;padding:28px 6px;text-align:center}',
    '#tru-af .big{display:flex;gap:12px;margin:4px 0 14px}',
    '#tru-af .big>div{flex:1;background:rgba(255,255,255,.07);border-radius:12px;padding:12px}',
    '#tru-af .big .k{font-size:12px;font-weight:800;letter-spacing:.08em;color:#D4A24A;text-transform:uppercase}',
    '#tru-af .big .v{font-size:32px;font-weight:900;color:#fff;line-height:1.15}',
    '#tru-af .big .s{font-size:13px;color:#cfdbea}',
    '#tru-af .big>div.main{background:#D4A24A}',
    '#tru-af .big>div.main .k{color:#103860}',
    '#tru-af .big>div.main .v{color:#0b1f3a}',
    '#tru-af .big>div.main .s{color:#103860}',
    '#tru-af .bar{display:flex;height:14px;border-radius:7px;overflow:hidden;margin:10px 0 8px;background:rgba(255,255,255,.15)}',
    '#tru-af .bar span{display:block;height:100%}',
    '#tru-af table.br{width:100%;border-collapse:collapse;font-size:15px}',
    '#tru-af table.br td{padding:6px 0;border-bottom:1px solid rgba(255,255,255,.12);color:#fff}',
    '#tru-af table.br td:last-child{text-align:right;font-weight:800}',
    '#tru-af table.br tr.t td{border:0;font-size:17px;color:#D4A24A;padding-top:9px}',
    '#tru-af .dot{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:7px;vertical-align:0}',
    '#tru-af .cash{margin-top:14px;background:rgba(255,255,255,.07);border-radius:12px;padding:12px;font-size:14.5px;color:#e6edf6;line-height:1.5}',
    '#tru-af .cash b{color:#fff}',
    '#tru-af .warn{margin-top:10px;background:#fff4dc;color:#6b4a00;border-radius:10px;padding:10px 12px;font-size:14px;line-height:1.45}',
    '#tru-af .warn a{color:#6b4a00}',
    '#tru-af .ratenote{font-size:12.5px;color:#cfdbea;margin-top:10px;line-height:1.45}',
    '#tru-af .ctas{display:grid;gap:9px;margin-top:16px}',
    '#tru-af .ctas a{display:block;text-align:center;border-radius:999px;padding:13px 16px;font-weight:900;font-size:16px;text-decoration:none!important}',
    '#tru-af .ctas .c1{background:#13804a;color:#fff!important}',
    '#tru-af .ctas .c2{background:#fff;color:#103860!important}',
    '#tru-af .ctas .c3{background:transparent;color:#fff!important;border:2px solid rgba(255,255,255,.45)}',
    '#tru-af table.sal{width:100%;border-collapse:collapse;margin:12px 0 6px;font-size:16px;background:#fff;border-radius:12px;overflow:hidden}',
    '#tru-af table.sal th{background:#103860;color:#fff;text-align:left;padding:10px 12px;font-size:14px}',
    '#tru-af table.sal td{padding:10px 12px;border-bottom:1px solid #e6ebf1}',
    '#tru-af table.sal td b{color:#103860}',
    '#tru-af .tips{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:12px}',
    '#tru-af .tip{background:#fff;border:1px solid #dde3ea;border-radius:14px;padding:16px}',
    '#tru-af .tip h3{margin-top:0!important}',
    '#tru-af details.fq{background:#fff;border:1px solid #dde3ea;border-radius:12px;padding:12px 16px;margin:10px 0}',
    '#tru-af details.fq summary{cursor:pointer;font-weight:800;color:#103860;font-size:17px}',
    '#tru-af .disc{font-size:12.5px;color:#6a778a;line-height:1.55;margin-top:18px}',
    '@media(max-width:860px){#tru-af .calc{grid-template-columns:1fr}#tru-af .card.res{position:static}#tru-af h1{font-size:32px!important}#tru-af h2{font-size:25px!important}#tru-af .tips{grid-template-columns:1fr}#tru-af .big .v{font-size:26px}}'
  ].join('');

  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function num(el) { var v = String(el.value || '').replace(/[^0-9.]/g, ''); return v ? parseFloat(v) : 0; }
  function pmtFactor(rate, years) { var r = rate / 100 / 12, n = years * 12; return r ? r / (1 - Math.pow(1 + r, -n)) : 1 / n; }

  var LOANS = {
    conv: { name: 'Conventional', min: 0.03 },
    fha: { name: 'FHA', min: 0.035 },
    va: { name: 'VA', min: 0 },
    usda: { name: 'USDA', min: 0 }
  };
  function pmiRate(credit, ltv) {
    if (ltv <= 0.80) return 0;
    var base = { 740: 0.0035, 700: 0.0055, 660: 0.0085, 620: 0.0115, 580: 0.0115 }[credit] || 0.0085;
    var mult = ltv <= 0.85 ? 0.5 : ltv <= 0.90 ? 0.75 : 1;
    return base * mult;
  }
  // Returns {price, loan, pay:{pi,tax,ins,mi,hoa,total}, upfront, capByDown}
  function solve(o, dti) {
    var budget = o.income / 12 * dti - o.debts;
    var fixed = o.ins / 12 + o.hoa;
    if (budget <= fixed + 50) return null;
    var f = pmtFactor(o.rate, o.term), t = o.tax / 100 / 12, D = o.down, L = LOANS[o.loan];
    var price = 300000, res = null;
    for (var i = 0; i < 8; i++) {
      var base = Math.max(price - D, 0), ltv = price > 0 ? base / price : 1;
      var u = 0, mi = 0;
      if (o.loan === 'fha') { u = 0.0175; mi = ltv > 0.95 ? 0.0055 : 0.005; }
      else if (o.loan === 'va') { var dp = price > 0 ? D / price : 0; u = dp >= 0.10 ? 0.0125 : dp >= 0.05 ? 0.015 : 0.0215; mi = 0; }
      else if (o.loan === 'usda') { u = 0.01; mi = 0.0035; }
      else { mi = pmiRate(o.credit, ltv); }
      var k = (1 + u) * (f + mi / 12);
      var a = k + t, b = -k * D + fixed;
      var p = (budget - b) / a;
      if (p < D) p = (budget - fixed) / t > 0 ? Math.min(D, (budget - fixed) / t) : 0;
      var cap = L.min > 0 ? D / L.min : Infinity, capped = false;
      if (p > cap) { p = cap; capped = true; }
      price = Math.max(p, 0);
      var loanAmt = Math.max(price - D, 0) * (1 + u);
      var pay = { pi: loanAmt * f, tax: price * t, ins: o.ins / 12, mi: loanAmt * mi / 12, hoa: o.hoa };
      pay.total = pay.pi + pay.tax + pay.ins + pay.mi + pay.hoa;
      res = { price: price, loan: loanAmt, pay: pay, upfront: u, capByDown: capped, ltv: price ? Math.max(price - D, 0) / price : 0 };
    }
    return res;
  }

  var root, st = { loan: 'conv', credit: 740, term: 30 };
  function el(id) { return root.querySelector('#af-' + id); }
  function opts() {
    return {
      income: num(el('inc')), debts: num(el('debt')), down: num(el('down')), loan: st.loan, credit: st.credit,
      rate: parseFloat(String(el('rate').value).replace(/[^0-9.]/g, '')) || RATES.conv, term: st.term,
      tax: parseFloat(String(el('tax').value).replace(/[^0-9.]/g, '')) || 0, ins: num(el('ins')), hoa: num(el('hoa'))
    };
  }
  var tracked = false;
  function render() {
    var o = opts(), out = el('out');
    if (!o.income) { out.innerHTML = '<p class="step">YOUR TRU NUMBERS</p><div class="empty">Enter your yearly household income to see what you can afford.</div>'; return; }
    var c = solve(o, 0.36), s = solve(o, 0.43);
    if (!c || c.price < 10000) {
      out.innerHTML = '<p class="step">YOUR TRU NUMBERS</p><div class="empty">With these debts, the payment budget is too tight for a home payment right now. Paying down a monthly debt or adding a co-borrower changes this fast. <a style="color:#D4A24A" href="' + BOOK + '" target="_blank" rel="noopener" data-tru-cta="aff-book-tight">Talk to our team</a> and we will look at options.</div>';
      return;
    }
    var p = c.pay, parts = [['P&amp;I', p.pi, '#D4A24A'], ['Taxes', p.tax, '#7fb3e6'], ['Insurance', p.ins, '#a8c7a0'], [o.loan === 'fha' ? 'FHA MIP' : o.loan === 'usda' ? 'USDA fee' : 'Mortgage ins.', p.mi, '#e99c8a'], ['HOA', p.hoa, '#c7b6e8']];
    var bar = parts.filter(function (x) { return x[1] > 0.5; }).map(function (x) { return '<span style="width:' + (x[1] / p.total * 100).toFixed(1) + '%;background:' + x[2] + '"></span>'; }).join('');
    var rows = parts.filter(function (x) { return x[1] > 0.5 || x[0] === 'P&amp;I'; }).map(function (x) { return '<tr><td><span class="dot" style="background:' + x[2] + '"></span>' + x[0] + '</td><td>' + money(x[1]) + '</td></tr>'; }).join('');
    var closing = c.price * 0.03, cashNeed = o.down + closing;
    var html = '<p class="step">YOUR TRU NUMBERS</p>' +
      '<div class="big"><div class="main"><div class="k">Comfortable price</div><div class="v">' + money(c.price) + '</div><div class="s">' + money(p.total) + '/mo total</div></div>' +
      '<div><div class="k">Stretch price</div><div class="v">' + money(s ? s.price : c.price) + '</div><div class="s">' + money(s ? s.pay.total : p.total) + '/mo total</div></div></div>' +
      '<div class="bar">' + bar + '</div><table class="br">' + rows + '<tr class="t"><td>Total monthly payment</td><td>' + money(p.total) + '</td></tr></table>' +
      '<div class="cash">Loan amount <b>' + money(c.loan) + '</b>' + (c.upfront ? ' (includes the ' + (o.loan === 'va' ? 'VA funding fee' : o.loan === 'fha' ? 'FHA upfront premium' : 'USDA guarantee fee') + ')' : '') + '. Down payment <b>' + money(o.down) + '</b> (' + (c.price ? (o.down / c.price * 100).toFixed(1) : '0') + '%).<br>' +
      'Estimated cash to close: <b>' + money(cashNeed) + '</b> = down payment + about ' + money(closing) + ' in closing costs (around 3%).</div>';
    var warn = '';
    if (c.capByDown) warn += '<div class="warn"><b>Your down payment is what limits your price, not your income.</b> ' + LOANS[o.loan].name + ' needs at least ' + (LOANS[o.loan].min * 100) + '% down. <a href="/down-payment-assistance" data-tru-cta="aff-dpa">Down payment assistance</a> could raise your price.</div>';
    if (o.loan === 'conv' && o.credit < 620) warn += '<div class="warn">Conventional loans usually need a 620+ credit score. FHA is built for scores from 580. Tap FHA above to compare.</div>';
    if (o.loan === 'usda') warn += '<div class="warn">USDA loans have household income limits and the home must be in an eligible area. <a href="/loan-programs/usda-loans" data-tru-cta="aff-usda">Check USDA eligibility</a>.</div>';
    if (o.loan === 'va') warn += '<div class="warn">VA loans are for eligible veterans, service members and surviving spouses. The funding fee is waived for many veterans with a service-connected disability.</div>';
    html += warn +
      '<div class="ratenote">Rate used: ' + o.rate.toFixed(2) + '% ' + st.term + '-year' + (rateTouched ? ' (your entry)' : ' (' + (st.term === 15 ? '15-year fixed' : LOANS[o.loan].name) + ' national average' + (RATE_DATE ? ', updated ' + RATE_DATE : '') + ')') + '. Comfortable = 36% of gross income for all monthly debts including the house; stretch = 43%. Some programs allow more. <a style="color:#D4A24A" href="/todays-rates" data-tru-cta="aff-rates">Today\'s rates</a></div>' +
      '<p class="step" style="margin-top:18px">YOUR NEXT STEP</p>' +
      '<div class="ctas"><a class="c1" href="/apply-now" data-tru-cta="aff-apply">Start my application<small style="display:block;font-weight:600;font-size:12.5px;opacity:.9">One application, one credit pull, 30+ lenders</small></a>' +
      '<a class="c2" href="https://www.youtube.com/watch?v=FkMISyAC8WQ" data-tru-video="FkMISyAC8WQ" data-tru-video-title="Buying a House for the First Time: 12 Steps From Application to Keys" data-tru-cta="aff-video">&#9654; Watch the 12-step walkthrough<small style="display:block;font-weight:600;font-size:12.5px;color:#4a5a70">12 minutes with Dan, from application to keys</small></a>' +
      '<a class="c3" href="' + BOOK + '" target="_blank" rel="noopener" data-tru-cta="aff-book" data-bl="home-buyers">Schedule a free one-on-one consultation</a></div>' +
      '<p class="ratenote" style="text-align:center">Want a letter for your agent? <a style="color:#D4A24A" href="/get-pre-approved" data-tru-cta="aff-preapproved">Get pre-approved</a></p>';
    out.innerHTML = html;
    if (!tracked) { tracked = true; try { if (window.posthog && posthog.capture) posthog.capture('affordability_calculated', { loan: o.loan, credit: o.credit }); } catch (e) {} }
  }

  function salaryTable() {
    var tb = el('sal'); if (!tb) return;
    var rows = [60000, 75000, 90000, 100000, 120000, 150000].map(function (inc) {
      // 5% down conventional, 740 credit, $400/mo debts, 2% tax, $1,800 insurance, no HOA
      var guess = 300000, r;
      for (var i = 0; i < 6; i++) { r = solve({ income: inc, debts: 400, down: guess * 0.05, loan: 'conv', credit: 740, rate: RATES.conv, term: 30, tax: 2.0, ins: 1800, hoa: 0 }, 0.36); if (!r) break; guess = r.price; }
      return '<tr><td><b>' + money(inc) + '</b></td><td>' + (r ? money(r.price) : '-') + '</td><td>' + (r ? money(r.pay.total) + '/mo' : '-') + '</td></tr>';
    }).join('');
    tb.innerHTML = rows;
    var rn = el('salrate'); if (rn) rn.textContent = RATES.conv.toFixed(2) + '%' + (RATE_DATE ? ' (national average, updated ' + RATE_DATE + ')' : '');
  }

  function fmtMoneyInput(e) {
    var t = e.target, raw = String(t.value).replace(/[^0-9]/g, '');
    t.value = raw ? '$' + parseInt(raw, 10).toLocaleString('en-US') : '';
  }

  function loadRates() {
    fetch('/todays-rates', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      // The rates table is filled by a script on /todays-rates: var ASOF = "12/3/2026"; var ROWS = "30 Yr. Fixed~7.44 ~..|15 Yr. Fixed~6.99 ~..|..."
      var ra = h.match(/var\s+ROWS\s*=\s*"([^"]+)"/), aa = h.match(/var\s+ASOF\s*=\s*"([^"]+)"/);
      if (aa) RATE_DATE = aa[1];
      if (ra) ra[1].split('|').forEach(function (row) {
        var c = row.split('~'), name = (c[0] || '').trim(), v = parseFloat(c[1]);
        if (!(v > 2 && v < 15)) return;
        if (/^30 Yr\.? Fixed/i.test(name)) RATES.conv = v;
        else if (/^15 Yr\.? Fixed/i.test(name)) RATES.conv15 = v;
        else if (/^30 Yr\.? FHA/i.test(name)) { RATES.fha = v; RATES.usda = v; }
        else if (/^30 Yr\.? VA/i.test(name)) RATES.va = v;
      });
      var d = new DOMParser().parseFromString(h, 'text/html');
      [].forEach.call(d.querySelectorAll('tr'), function (tr) {
        var td = tr.querySelectorAll('td'); if (td.length < 2) return;
        var name = td[0].textContent.replace(/\s+/g, ' ').trim(), v = parseFloat(td[1].textContent.replace(/[^0-9.]/g, ''));
        if (!(v > 2 && v < 15)) return;
        if (/^30 Yr\.? Fixed/i.test(name)) RATES.conv = v;
        else if (/^15 Yr\.? Fixed/i.test(name)) RATES.conv15 = v;
        else if (/^30 Yr\.? FHA/i.test(name)) { RATES.fha = v; RATES.usda = v; }
        else if (/^30 Yr\.? VA/i.test(name)) RATES.va = v;
      });
      var m = (d.body && d.body.textContent || '').match(/last updated\s+(\d{1,2}\/\d{1,2}\/\d{4})/i); if (m) RATE_DATE = m[1];
      setRate(); salaryTable(); render();
    }).catch(function () { setRate(); salaryTable(); render(); });
  }
  function setRate() {
    if (rateTouched) return;
    var v = st.term === 15 ? RATES.conv15 : RATES[st.loan] || RATES.conv;
    el('rate').value = v.toFixed(2);
  }

  function seg(id, key, cast) {
    var box = el(id);
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      [].forEach.call(box.querySelectorAll('button'), function (x) { x.classList.toggle('on', x === b); });
      st[key] = cast ? cast(b.getAttribute('data-v')) : b.getAttribute('data-v');
      if (key === 'loan' || key === 'term') setRate();
      render();
    });
  }

  var FAQ = [
    ['How much house can I afford on a $100,000 salary?', 'With $400 a month in other debts, 5% down and today\'s average rate, a comfortable budget is shown in the salary table on this page. Your number moves with your debts, down payment, rate, taxes and insurance, so enter your own numbers in the calculator above.'],
    ['What is the 28/36 rule?', 'A common guideline: keep the house payment near 28% of gross monthly income and all monthly debts, including the house, under 36%. This calculator uses 36% for the comfortable price and 43% for the stretch price. Many loan programs allow more with strong credit or savings.'],
    ['Does this calculator check my credit?', 'No. There is no credit pull, no sign-up and nothing is saved. When you want a real number, one application and one credit pull lets us compare 30+ lenders for you.'],
    ['What is included in the monthly payment?', 'Principal and interest, property taxes, homeowners insurance, mortgage insurance (or FHA MIP or the USDA annual fee) and HOA dues if you enter them.'],
    ['How much cash do I need to buy a house?', 'Your down payment plus closing costs, which are often around 2% to 5% of the price. This calculator estimates 3%. Down payment assistance, seller credits and gifts can cover part of it.']
  ];

  function build() {
    var footer = document.querySelector('footer'); if (!footer || !document.body) return false;
    if (document.getElementById('tru-af')) return true;
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    document.body.classList.add('tru-af-on');
    var w = document.createElement('div'); w.id = 'tru-af';
    w.innerHTML =
      '<div class="sec"><div class="w">' +
      '<span class="eye">FREE CALCULATOR &middot; NO SIGN-UP &middot; NO CREDIT PULL</span>' +
      '<h1>How Much House Can I Afford?</h1>' +
      '<p class="lead">Enter your numbers to see a comfortable price, a stretch price, your full monthly payment and the cash you need to close. Built by Dan Frio, using today\'s average mortgage rates.</p>' +
      '<div class="calc"><div class="card">' +
      '<p class="step">STEP 1 &middot; ENTER YOUR NUMBERS</p>' +
      '<label for="af-inc">Yearly household income <small>(before taxes)</small></label><input type="text" id="af-inc" inputmode="numeric" placeholder="e.g. $95,000" autocomplete="off">' +
      '<label for="af-debt">Monthly debt payments <small>(car, student loans, card minimums)</small></label><input type="text" id="af-debt" inputmode="numeric" placeholder="e.g. $450" autocomplete="off">' +
      '<label for="af-down">Down payment <small>(cash you plan to put down)</small></label><input type="text" id="af-down" inputmode="numeric" placeholder="e.g. $15,000" autocomplete="off">' +
      '<label>Loan type</label><div class="seg" id="af-loan">' +
      '<button type="button" class="on" data-v="conv">Conventional<small>3% down</small></button><button type="button" data-v="fha">FHA<small>3.5% down</small></button>' +
      '<button type="button" data-v="va">VA<small>0% down</small></button><button type="button" data-v="usda">USDA<small>0% down</small></button></div>' +
      '<label>Credit score</label><div class="seg" id="af-credit">' +
      '<button type="button" class="on" data-v="740">740+</button><button type="button" data-v="700">700-739</button><button type="button" data-v="660">660-699</button><button type="button" data-v="620">620-659</button><button type="button" data-v="580">580-619</button></div>' +
      '<details class="adv"><summary>Rate, term, taxes, insurance and HOA</summary>' +
      '<div class="row2"><div><label for="af-rate">Interest rate %</label><input type="text" id="af-rate" inputmode="decimal" value="7.00"></div>' +
      '<div><label>Term</label><div class="seg" id="af-term"><button type="button" class="on" data-v="30">30 yr</button><button type="button" data-v="15">15 yr</button></div></div></div>' +
      '<div class="row2"><div><label for="af-tax">Property tax % per year</label><input type="text" id="af-tax" inputmode="decimal" value="2.0"></div>' +
      '<div><label for="af-ins">Home insurance per year</label><input type="text" id="af-ins" inputmode="numeric" value="$1,800"></div></div>' +
      '<label for="af-hoa">HOA dues per month</label><input type="text" id="af-hoa" inputmode="numeric" value="$0">' +
      '<p class="note">Property taxes vary a lot by county. Check the tax bill on any listing you like and enter its rate here.</p></details>' +
      '</div><div class="card res" id="af-out"></div></div>' +
      '</div></div>' +

      '<div class="sec alt"><div class="w">' +
      '<h2>How much house can I afford on my salary?</h2>' +
      '<p>Comfortable price by household income, using 5% down on a conventional loan, a 740 credit score, $400 a month in other debts, 2% property taxes, $1,800 a year for insurance and a 30-year fixed rate of <b id="af-salrate">today\'s average</b>.</p>' +
      '<table class="sal"><thead><tr><th>Household income</th><th>Comfortable price</th><th>Total payment</th></tr></thead><tbody id="af-sal"></tbody></table>' +
      '<p class="note">Estimates only. Your debts, down payment, credit, taxes and rate change the answer. Use the calculator above for your own numbers.</p>' +
      '</div></div>' +

      '<div class="sec"><div class="w">' +
      '<h2>How this calculator works</h2>' +
      '<p>Lenders look at your <b>debt-to-income ratio (DTI)</b>: all your monthly debt payments, including the new house payment, divided by your gross monthly income. The <b>comfortable price</b> keeps that under 36%. The <b>stretch price</b> uses 43%, a common limit, though some programs approve more with strong credit or savings.</p>' +
      '<p>The house payment includes principal and interest, property taxes, homeowners insurance, mortgage insurance and HOA dues. Mortgage insurance depends on the loan: conventional PMI drops off once you reach 20% equity, FHA charges an upfront and a yearly premium, VA has a one-time funding fee and no monthly mortgage insurance, and USDA has a small upfront and yearly fee.</p>' +
      '<h3>What counts as debt</h3><ul><li>Car loans and leases</li><li>Student loans (even if deferred, lenders count a payment)</li><li>Minimum credit card payments</li><li>Personal loans, child support and alimony</li></ul>' +
      '<p>Utilities, phone, groceries and insurance other than the home do not count toward DTI, but they do count toward your real budget.</p>' +
      '<h2 style="margin-top:26px!important">4 ways to afford more house</h2><div class="tips">' +
      '<div class="tip"><h3>Get help with the down payment</h3><p>Grants and forgivable second mortgages can cover 3.5% to 5% of the price. <a href="/down-payment-assistance">See assistance programs</a>.</p></div>' +
      '<div class="tip"><h3>Pay off a small debt</h3><p>Paying off a $300 car payment can raise your price by about $30,000 at today\'s rates.</p></div>' +
      '<div class="tip"><h3>Raise your credit score</h3><p>A higher score lowers your rate and your mortgage insurance. <a href="/credit-score-to-buy-a-house">Credit score needed to buy a house</a>.</p></div>' +
      '<div class="tip"><h3>Compare loan programs</h3><p>FHA, VA and USDA can mean less cash down. <a href="/first-time-home-buyer">First-time buyer programs</a> and <a href="/loan-programs">all loan programs</a>.</p></div>' +
      '</div></div></div>' +

      '<div class="sec alt"><div class="w"><h2>Questions about affordability</h2>' +
      FAQ.map(function (q) { return '<details class="fq"><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') +
      '<p class="disc">This calculator gives estimates only. It is not a loan approval, a commitment to lend or a rate quote. Mortgage insurance, fees and rates are approximations and vary by lender, credit, down payment, property and location. Not all borrowers will qualify. Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781. Mortgage products are originated by PBT Bancorp, NMLS #257781. Equal Housing Lender.</p>' +
      '</div></div>';
    footer.parentNode.insertBefore(w, footer);
    root = w;

    ['inc', 'debt', 'down', 'ins', 'hoa'].forEach(function (k) { var i = el(k); i.addEventListener('input', function (e) { fmtMoneyInput(e); render(); }); });
    el('rate').addEventListener('input', function () { rateTouched = true; render(); });
    el('tax').addEventListener('input', render);
    seg('loan', 'loan'); seg('credit', 'credit', function (v) { return parseInt(v, 10); }); seg('term', 'term', function (v) { return parseInt(v, 10); });
    try {
      var ld = document.createElement('script'); ld.type = 'application/ld+json';
      ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(function (q) { return { '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } }; }) });
      document.head.appendChild(ld);
    } catch (e) {}
    render(); salaryTable(); loadRates();
    return true;
  }
  var n = 0; (function poll() { if (build() || ++n > 80) return; setTimeout(poll, 100); })();
})();
