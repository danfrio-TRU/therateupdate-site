/* TRU CALCULATOR PAGES v1 (Dec 12, 2026) - native, on-site calculators (Dan: clients never leave the site).
 /mortgage-payment-calculator  - full payment: P&I, taxes, insurance, PMI / FHA MIP / VA fee / USDA fee, HOA;
                                 total interest, income needed at 36% DTI, extra-payment savings. Replaces tru-payment-calculator.lovable.app.
 /dscr-calculator              - investor DSCR: rent / PITIA, rent needed for 1.00 and 1.25, max loan the rent supports,
                                 1-4 vs 5-8 units, interest-only option. Replaces dscrfinder.lovable.app.
 Rates prefill from the site's own /todays-rates (ROWS script). LenderHomePage page body hidden; header/menu/footer stay.
 CTAs: get pre-approved / Talk to our team (Alan's program OnceHub pages, UTM tagged) / apply. Estimates only.
 PostHog: calculator_used {tool}. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  var MODE = P === '/mortgage-payment-calculator' ? 'pay' : P === '/dscr-calculator' ? 'dscr' : '';
  if (!MODE || window.__truCP) return; window.__truCP = true;
  var UTM = '?utm_source=therateupdate&utm_medium=website&utm_content=' + P.slice(1);
  var BOOK = MODE === 'pay' ? 'https://go.oncehub.com/pbtb-home-buyers' + UTM + '&utm_campaign=home-buyers'
                            : 'https://go.oncehub.com/pbtb-investor-loans' + UTM + '&utm_campaign=investor-loans';
  var RATES = { conv: 7.0, conv15: 6.5, fha: 6.75, va: 6.75, usda: 6.75 }, RATE_DATE = '', rateTouched = false;

  var css = [
    'a.tru5-strip,.section-banner-inner{display:none!important}body{padding-top:0!important}',
    'body.tru-cp-on section.is-section,body.tru-cp-on #tru-p4-end{display:none!important}',
    '#tru-cp{font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;color:#13233a;background:#fff}',
    '#tru-cp *{box-sizing:border-box}',
    '#tru-cp .w{max-width:1120px;margin:0 auto;padding:0 18px}',
    '#tru-cp .sec{padding:40px 0}',
    '#tru-cp .alt{background:#f4f7fb}',
    '#tru-cp .eye{display:block;text-align:center;font-size:13px;font-weight:800;letter-spacing:.1em;color:#13804a;margin:0 0 8px}',
    '#tru-cp h1{font-size:44px!important;line-height:1.12!important;font-weight:900!important;color:#103860!important;margin:6px 0 12px!important;text-align:center}',
    '#tru-cp .lead{text-align:center;font-size:18px;color:#4a5a70;max-width:780px;margin:0 auto 26px;line-height:1.5}',
    '#tru-cp h2{font-size:30px!important;font-weight:900!important;color:#103860!important;margin:0 0 10px!important;line-height:1.2!important}',
    '#tru-cp h3{font-size:19px!important;font-weight:800!important;color:#103860!important;margin:18px 0 6px!important}',
    '#tru-cp p,#tru-cp li{font-size:16.5px;line-height:1.6;color:#2b3b52}',
    '#tru-cp a{color:#103860;font-weight:700}',
    '#tru-cp .calc{display:grid;grid-template-columns:1fr 1fr;gap:22px;align-items:start}',
    '#tru-cp .card{background:#fff;border:1px solid #dde3ea;border-radius:16px;padding:22px;box-shadow:0 8px 26px rgba(16,56,96,.08)}',
    '#tru-cp .card.res{background:#103860;color:#fff;border:0;position:sticky;top:12px}',
    '#tru-cp .step{font-size:12px;font-weight:900;letter-spacing:.1em;color:#D4A24A;margin:0 0 6px}',
    '#tru-cp .card h3{margin-top:0!important}',
    '#tru-cp label{display:block;font-size:14px;font-weight:700;color:#2b3b52;margin:14px 0 6px}',
    '#tru-cp label small{font-weight:500;color:#6a778a}',
    '#tru-cp input[type=text]{width:100%;font-size:19px;font-weight:700;padding:12px 14px;border:2px solid #D4A24A;border-radius:10px;color:#103860;background:#fffdf7;outline:none}',
    '#tru-cp input[type=text]:focus{border-color:#103860;background:#fff}',
    '#tru-cp .seg{display:flex;flex-wrap:wrap;gap:8px}',
    '#tru-cp .seg button{flex:1 1 auto;min-width:72px;padding:10px 10px;border:2px solid #cfd8e3;background:#fff;color:#103860;border-radius:10px;font-weight:800;font-size:14px;cursor:pointer;line-height:1.2}',
    '#tru-cp .seg button small{display:block;font-weight:600;font-size:11.5px;color:#6a778a}',
    '#tru-cp .seg button.on{border-color:#103860;background:#103860;color:#fff}',
    '#tru-cp .seg button.on small{color:#cfdbea}',
    '#tru-cp .row2{display:grid;grid-template-columns:1fr 1fr;gap:12px}',
    '#tru-cp details.adv{margin-top:14px;border-top:1px solid #e6ebf1;padding-top:10px}',
    '#tru-cp details.adv summary{cursor:pointer;font-weight:800;color:#103860;font-size:14px}',
    '#tru-cp .note{font-size:12.5px;color:#6a778a;margin-top:6px;line-height:1.45}',
    '#tru-cp .res .empty{font-size:17px;color:#cfdbea;padding:28px 6px;text-align:center}',
    '#tru-cp .big{display:flex;gap:12px;margin:4px 0 14px}',
    '#tru-cp .big>div{flex:1;background:rgba(255,255,255,.07);border-radius:12px;padding:12px}',
    '#tru-cp .big .k{font-size:12px;font-weight:800;letter-spacing:.08em;color:#D4A24A;text-transform:uppercase}',
    '#tru-cp .big .v{font-size:32px;font-weight:900;color:#fff;line-height:1.15}',
    '#tru-cp .big .s{font-size:13px;color:#cfdbea}',
    '#tru-cp .big>div.main{background:#D4A24A}',
    '#tru-cp .big>div.main .k{color:#103860}',
    '#tru-cp .big>div.main .v{color:#0b1f3a}',
    '#tru-cp .big>div.main .s{color:#103860}',
    '#tru-cp .bar{display:flex;height:14px;border-radius:7px;overflow:hidden;margin:10px 0 8px;background:rgba(255,255,255,.15)}',
    '#tru-cp .bar span{display:block;height:100%}',
    '#tru-cp table.br{width:100%;border-collapse:collapse;font-size:15px}',
    '#tru-cp table.br td{padding:6px 0;border-bottom:1px solid rgba(255,255,255,.12);color:#fff}',
    '#tru-cp table.br td:last-child{text-align:right;font-weight:800}',
    '#tru-cp table.br tr.t td{border:0;font-size:17px;color:#D4A24A;padding-top:9px}',
    '#tru-cp .dot{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:7px;vertical-align:0}',
    '#tru-cp .cash{margin-top:14px;background:rgba(255,255,255,.07);border-radius:12px;padding:12px;font-size:14.5px;color:#e6edf6;line-height:1.5}',
    '#tru-cp .cash b{color:#fff}',
    '#tru-cp .warn{margin-top:10px;background:#fff4dc;color:#6b4a00;border-radius:10px;padding:10px 12px;font-size:14px;line-height:1.45}',
    '#tru-cp .warn a{color:#6b4a00}',
    '#tru-cp .ratenote{font-size:12.5px;color:#cfdbea;margin-top:10px;line-height:1.45}',
    '#tru-cp .ctas{display:grid;gap:9px;margin-top:16px}',
    '#tru-cp .ctas a{display:block;text-align:center;border-radius:999px;padding:13px 16px;font-weight:900;font-size:16px;text-decoration:none!important}',
    '#tru-cp .ctas .c1{background:#13804a;color:#fff!important}',
    '#tru-cp .ctas .c2{background:#fff;color:#103860!important}',
    '#tru-cp .ctas .c3{background:transparent;color:#fff!important;border:2px solid rgba(255,255,255,.45)}',
    '#tru-cp table.sal{width:100%;border-collapse:collapse;margin:12px 0 6px;font-size:16px;background:#fff;border-radius:12px;overflow:hidden}',
    '#tru-cp table.sal th{background:#103860;color:#fff;text-align:left;padding:10px 12px;font-size:14px}',
    '#tru-cp table.sal td{padding:10px 12px;border-bottom:1px solid #e6ebf1}',
    '#tru-cp table.sal td b{color:#103860}',
    '#tru-cp .tips{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin-top:12px}',
    '#tru-cp .tip{background:#fff;border:1px solid #dde3ea;border-radius:14px;padding:16px}',
    '#tru-cp .tip h3{margin-top:0!important}',
    '#tru-cp details.fq{background:#fff;border:1px solid #dde3ea;border-radius:12px;padding:12px 16px;margin:10px 0}',
    '#tru-cp details.fq summary{cursor:pointer;font-weight:800;color:#103860;font-size:17px}',
    '#tru-cp .disc{font-size:12.5px;color:#6a778a;line-height:1.55;margin-top:18px}',
    '@media(max-width:860px){#tru-cp .calc{grid-template-columns:1fr}#tru-cp .card.res{position:static}#tru-cp h1{font-size:32px!important}#tru-cp h2{font-size:25px!important}#tru-cp .tips{grid-template-columns:1fr}#tru-cp .big .v{font-size:26px}}'
  ].join('');

  var extra = [
    '#tru-cp .seg.tight button{min-width:56px}',
    '#tru-cp .tier{margin:4px 0 14px;border-radius:12px;padding:12px 14px;font-size:15px;line-height:1.45}',
    '#tru-cp .tier b{font-size:17px}',
    '#tru-cp .t-ok{background:#e8f5ee;color:#0f5a34}','#tru-cp .t-mid{background:#fff4dc;color:#6b4a00}','#tru-cp .t-low{background:#fde8e4;color:#8a2a17}',
    '#tru-cp .chk{display:flex;align-items:center;gap:8px;margin-top:12px;font-size:14px;font-weight:700;color:#2b3b52}',
    '#tru-cp .chk input{width:18px;height:18px}'
  ].join('');

  function money(n) { return (n < 0 ? '-$' : '$') + Math.round(Math.abs(n)).toLocaleString('en-US'); }
  function num(el) { var v = String(el.value || '').replace(/[^0-9.]/g, ''); return v ? parseFloat(v) : 0; }
  function pct(el) { var v = parseFloat(String(el.value || '').replace(/[^0-9.]/g, '')); return isNaN(v) ? 0 : v; }
  function pmtFactor(rate, years) { var r = rate / 100 / 12, n = years * 12; return r ? r / (1 - Math.pow(1 + r, -n)) : 1 / n; }
  function pmiRate(credit, ltv) {
    if (ltv <= 0.80) return 0;
    var base = { 740: 0.0035, 700: 0.0055, 660: 0.0085, 620: 0.0115, 580: 0.0115 }[credit] || 0.0085;
    return base * (ltv <= 0.85 ? 0.5 : ltv <= 0.90 ? 0.75 : 1);
  }
  function fmtMoneyInput(e) { var t = e.target, raw = String(t.value).replace(/[^0-9]/g, ''); t.value = raw ? '$' + parseInt(raw, 10).toLocaleString('en-US') : ''; }

  var root, st = { loan: 'conv', credit: 740, term: 30, units: '1-4', io: false };
  function el(id) { return root.querySelector('#cp-' + id); }
  var tracked = false;
  function track() { if (tracked) return; tracked = true; try { if (window.posthog && posthog.capture) posthog.capture('calculator_used', { tool: MODE === 'pay' ? 'payment' : 'dscr' }); } catch (e) {} }

  function setRate() {
    if (rateTouched) return;
    var v = MODE === 'dscr' ? RATES.conv + 1.0 : (st.term === 15 ? RATES.conv15 : RATES[st.loan] || RATES.conv);
    el('rate').value = v.toFixed(2);
  }
  function loadRates(done) {
    fetch('/todays-rates', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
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
      setRate(); done();
    }).catch(function () { setRate(); done(); });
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
  function ctas(primary) {
    return '<div class="ctas">' + primary +
      '<a class="c2" href="' + BOOK + '" target="_blank" rel="noopener" data-tru-cta="' + MODE + '-calc-book" data-bl="' + (MODE === 'pay' ? 'home-buyers' : 'investor-loans') + '">Talk to our team about these numbers</a>' +
      '<a class="c3" href="/apply-now" data-tru-cta="' + MODE + '-calc-apply">Apply once, compare 30+ lenders</a></div>';
  }
  function rateNote(label) {
    return '<div class="ratenote">Rate used: ' + parseFloat(el('rate').value || 0).toFixed(2) + '%' + (rateTouched ? ' (your entry)' : ' (' + label + (RATE_DATE ? ', based on the national average updated ' + RATE_DATE : '') + ')') +
      '. Your rate depends on credit, down payment, property and lender. <a style="color:#D4A24A" href="/todays-rates" data-tru-cta="' + MODE + '-calc-rates">Today\'s rates</a></div>';
  }

  /* ---------------- PAYMENT ---------------- */
  function renderPay() {
    var out = el('out'), price = num(el('price')), down = num(el('down'));
    var rate = parseFloat(String(el('rate').value).replace(/[^0-9.]/g, '')) || RATES.conv, term = st.term;
    var tax = pct(el('tax')), ins = num(el('ins')), hoa = num(el('hoa')), extraPay = num(el('extra'));
    if (!price) { out.innerHTML = '<p class="step">YOUR PAYMENT</p><div class="empty">Enter a home price to see your full monthly payment.</div>'; el('dpct').textContent = ''; return; }
    var minDown = { conv: 0.03, fha: 0.035, va: 0, usda: 0 }[st.loan];
    el('dpct').textContent = '(' + (down / price * 100).toFixed(1) + '% down)';
    var base = Math.max(price - down, 0), ltv = base / price, u = 0, mi = 0;
    if (st.loan === 'fha') { u = 0.0175; mi = ltv > 0.95 ? 0.0055 : 0.005; }
    else if (st.loan === 'va') { var dp = down / price; u = dp >= 0.10 ? 0.0125 : dp >= 0.05 ? 0.015 : 0.0215; }
    else if (st.loan === 'usda') { u = 0.01; mi = 0.0035; }
    else mi = pmiRate(st.credit, ltv);
    var L = base * (1 + u), f = pmtFactor(rate, term), n = term * 12;
    var pay = { pi: L * f, tax: price * tax / 100 / 12, ins: ins / 12, mi: L * mi / 12, hoa: hoa };
    pay.total = pay.pi + pay.tax + pay.ins + pay.mi + pay.hoa;
    var totalInt = pay.pi * n - L;
    // extra payment amortization
    var saveHtml = '';
    if (extraPay > 0) {
      var bal = L, r = rate / 100 / 12, m = 0, intPaid = 0;
      while (bal > 0.5 && m < n) { var i = bal * r; intPaid += i; bal = bal + i - pay.pi - extraPay; m++; }
      var yrs = Math.floor(m / 12), mos = m % 12;
      saveHtml = '<div class="cash">Paying <b>' + money(extraPay) + ' extra</b> a month pays the loan off in <b>' + yrs + ' years' + (mos ? ' ' + mos + ' months' : '') + '</b> instead of ' + term + ' and saves about <b>' + money(totalInt - intPaid) + '</b> in interest. Want to go further? <a style="color:#D4A24A" href="/wealth-builder" data-tru-cta="pay-calc-wb">See the TRU Wealth Builder</a>.</div>';
    }
    var incomeNeed = (pay.total) / 0.36 * 12;
    var parts = [['P&amp;I', pay.pi, '#D4A24A'], ['Taxes', pay.tax, '#7fb3e6'], ['Insurance', pay.ins, '#a8c7a0'], [st.loan === 'fha' ? 'FHA MIP' : st.loan === 'usda' ? 'USDA fee' : 'Mortgage ins.', pay.mi, '#e99c8a'], ['HOA', pay.hoa, '#c7b6e8']];
    var bar = parts.filter(function (x) { return x[1] > 0.5; }).map(function (x) { return '<span style="width:' + (x[1] / pay.total * 100).toFixed(1) + '%;background:' + x[2] + '"></span>'; }).join('');
    var rows = parts.filter(function (x) { return x[1] > 0.5 || x[0] === 'P&amp;I'; }).map(function (x) { return '<tr><td><span class="dot" style="background:' + x[2] + '"></span>' + x[0] + '</td><td>' + money(x[1]) + '</td></tr>'; }).join('');
    var warn = '';
    if (down < minDown * price) warn += '<div class="warn">' + { conv: 'Conventional', fha: 'FHA' }[st.loan] + ' usually needs at least ' + (minDown * 100) + '% down (' + money(minDown * price) + '). <a href="/down-payment-assistance" data-tru-cta="pay-calc-dpa">Down payment assistance</a> can help.</div>';
    if (st.loan === 'conv' && st.credit < 620) warn += '<div class="warn">Conventional loans usually need a 620+ credit score. FHA is built for scores from 580.</div>';
    out.innerHTML = '<p class="step">YOUR PAYMENT</p>' +
      '<div class="big"><div class="main"><div class="k">Total monthly payment</div><div class="v">' + money(pay.total) + '</div><div class="s">' + st.term + '-year, ' + { conv: 'Conventional', fha: 'FHA', va: 'VA', usda: 'USDA' }[st.loan] + '</div></div>' +
      '<div><div class="k">Income needed</div><div class="v">' + money(incomeNeed) + '</div><div class="s">per year at 36%, no other debts</div></div></div>' +
      '<div class="bar">' + bar + '</div><table class="br">' + rows + '<tr class="t"><td>Total monthly payment</td><td>' + money(pay.total) + '</td></tr></table>' +
      '<div class="cash">Loan amount <b>' + money(L) + '</b>' + (u ? ' (includes the ' + (st.loan === 'va' ? 'VA funding fee' : st.loan === 'fha' ? 'FHA upfront premium' : 'USDA guarantee fee') + ')' : '') + '. Total interest over ' + term + ' years: <b>' + money(totalInt) + '</b>.<br>Estimated cash to close: <b>' + money(down + price * 0.03) + '</b> (down payment + about 3% closing costs).</div>' +
      saveHtml + warn + rateNote(st.term === 15 ? '15-year fixed' : { conv: 'Conventional', fha: 'FHA', va: 'VA', usda: 'USDA' }[st.loan] + ' 30-year') +
      ctas('<a class="c1" href="/how-much-house-can-i-afford" data-tru-cta="pay-calc-afford">See how much house you can afford</a>');
    track();
  }

  /* ---------------- DSCR ---------------- */
  function renderDscr() {
    var out = el('out'), V = num(el('price')), dp = pct(el('dpct')) / 100, R = num(el('rent'));
    var rate = parseFloat(String(el('rate').value).replace(/[^0-9.]/g, '')) || (RATES.conv + 1);
    var taxY = num(el('taxy')), insY = num(el('insy')), hoa = num(el('hoa'));
    if (!V || !R) { out.innerHTML = '<p class="step">YOUR DSCR</p><div class="empty">Enter the price and the monthly rent to see if the property qualifies on its rent.</div>'; return; }
    var L = V * (1 - dp), f = pmtFactor(rate, 30), r = rate / 100 / 12;
    var pi = st.io ? L * r : L * f, fixed = taxY / 12 + insY / 12 + hoa, pitia = pi + fixed, dscr = R / pitia;
    var maxL100 = Math.max(0, (R - fixed) / (st.io ? r : f)), maxL125 = Math.max(0, (R / 1.25 - fixed) / (st.io ? r : f));
    var tier = dscr >= 1.25 ? ['t-ok', 'Strong', 'At 1.25 or higher, the rent covers the payment with room to spare. Most DSCR programs and the best pricing tiers.']
             : dscr >= 1.0 ? ['t-ok', 'Qualifies with many programs', 'The rent covers the full payment. Many DSCR programs approve at 1.00 and up.']
             : dscr >= 0.75 ? ['t-mid', 'Below 1.00', 'Some programs allow a DSCR under 1.00, usually with more down or a higher rate. More down or interest-only can also lift the ratio.']
             : ['t-low', 'Unlikely on rent alone', 'Try a lower price, more down or interest-only, or talk to us about bank statement and other investor options.'];
    var warn = '';
    var minDp = st.units === '5-8' ? 0.25 : 0.20;
    if (dp < minDp) warn += '<div class="warn">Most DSCR programs need about ' + (minDp * 100) + '% down' + (st.units === '5-8' ? ' or more on 5-8 unit buildings' : '') + '. Some allow less with strong credit.</div>';
    if (st.units === '5-8') warn += '<div class="warn">5-8 units: most lenders stop at 4 units. We place 5-8 unit and mixed-use DSCR loans without a commercial loan. <a href="/dscr-5-8-units" data-tru-cta="dscr-calc-58">5-8 unit guidelines</a>.</div>';
    out.innerHTML = '<p class="step">YOUR DSCR</p>' +
      '<div class="big"><div class="main"><div class="k">DSCR</div><div class="v">' + dscr.toFixed(2) + '</div><div class="s">rent / full payment</div></div>' +
      '<div><div class="k">Full payment (PITIA)</div><div class="v">' + money(pitia) + '</div><div class="s">' + (st.io ? 'interest-only' : '30-year fixed') + '</div></div></div>' +
      '<div class="tier ' + tier[0] + '"><b>' + tier[1] + '.</b> ' + tier[2] + '</div>' +
      '<table class="br"><tr><td>Principal &amp; interest' + (st.io ? ' (interest-only)' : '') + '</td><td>' + money(pi) + '</td></tr><tr><td>Taxes</td><td>' + money(taxY / 12) + '</td></tr><tr><td>Insurance</td><td>' + money(insY / 12) + '</td></tr>' + (hoa ? '<tr><td>HOA</td><td>' + money(hoa) + '</td></tr>' : '') +
      '<tr class="t"><td>Total payment</td><td>' + money(pitia) + '</td></tr></table>' +
      '<div class="cash">Loan amount <b>' + money(L) + '</b> (' + Math.round((1 - dp) * 100) + '% LTV). Down payment <b>' + money(V * dp) + '</b>.<br>' +
      'Rent needed for a 1.00 DSCR: <b>' + money(pitia) + '/mo</b>. For 1.25: <b>' + money(pitia * 1.25) + '/mo</b>.<br>' +
      'Largest loan this rent supports: <b>' + money(maxL100) + '</b> at 1.00, <b>' + money(maxL125) + '</b> at 1.25.</div>' +
      warn + rateNote('estimate: 30-year fixed average + 1.00%') +
      ctas('<a class="c1" href="/dscr-loans" data-tru-cta="dscr-calc-learn">See DSCR loan options, 1-8 units</a>');
    track();
  }
  function render() { MODE === 'pay' ? renderPay() : renderDscr(); }

  var FAQ = MODE === 'pay' ? [
    ['What is included in a mortgage payment?', 'Principal and interest, property taxes, homeowners insurance, mortgage insurance when you put less than 20% down (or FHA MIP or the USDA annual fee) and HOA dues. Lenders call this PITI. This calculator shows each piece.'],
    ['How much does PMI cost?', 'On conventional loans it depends on your credit score and down payment, often a few tenths of a percent of the loan per year. It comes off once you reach 20% equity. FHA mortgage insurance works differently and usually lasts longer.'],
    ['How much do extra payments save?', 'Every extra dollar goes to principal, so you pay less interest and finish sooner. Enter an amount in the calculator to see the payoff date and interest saved.'],
    ['What income do I need for this payment?', 'Lenders compare all your monthly debts to your gross income. At a 36% guideline with no other debts, the calculator shows the yearly income that payment needs. Car loans, student loans and card payments raise that number.']
  ] : [
    ['What is a DSCR loan?', 'A debt service coverage ratio loan qualifies an investment property on its rent instead of your tax returns. Lenders divide the monthly rent by the full payment: principal, interest, taxes, insurance and HOA (PITIA).'],
    ['What DSCR do I need?', 'Many programs want 1.00 or higher, meaning the rent covers the payment. 1.25 and up usually gets the best pricing. Some programs allow less than 1.00 with more down or a higher rate.'],
    ['How much down do I need for a DSCR loan?', 'Usually about 20% to 25% on 1-4 units, and often 25% or more on 5-8 unit buildings. Cash-out refinances have their own limits.'],
    ['Can I get a DSCR loan on 5 to 8 units?', 'Yes. Most lenders stop at 4 units, but we place 5-8 unit and mixed-use DSCR loans without a commercial loan.']
  ];

  function build() {
    var footer = document.querySelector('footer'); if (!footer || !document.body) return false;
    if (document.getElementById('tru-cp')) return true;
    var s = document.createElement('style'); s.textContent = css + extra; document.head.appendChild(s);
    document.body.classList.add('tru-cp-on');
    var w = document.createElement('div'); w.id = 'tru-cp';
    var form, intro, seo;
    if (MODE === 'pay') {
      intro = '<span class="eye">FREE CALCULATOR &middot; NO SIGN-UP &middot; NO CREDIT PULL</span><h1>Mortgage Payment Calculator</h1>' +
        '<p class="lead">See your full monthly payment, not just principal and interest: taxes, insurance, mortgage insurance and HOA, plus total interest and what extra payments save. Uses today\'s average mortgage rates.</p>';
      form = '<p class="step">STEP 1 &middot; ENTER THE HOME</p>' +
        '<label for="cp-price">Home price</label><input type="text" id="cp-price" inputmode="numeric" placeholder="e.g. $350,000" autocomplete="off">' +
        '<label for="cp-down">Down payment <small id="cp-dpct"></small></label><input type="text" id="cp-down" inputmode="numeric" placeholder="e.g. $17,500" autocomplete="off">' +
        '<label>Loan type</label><div class="seg" id="cp-loan"><button type="button" class="on" data-v="conv">Conventional<small>3% down</small></button><button type="button" data-v="fha">FHA<small>3.5% down</small></button><button type="button" data-v="va">VA<small>0% down</small></button><button type="button" data-v="usda">USDA<small>0% down</small></button></div>' +
        '<label>Credit score</label><div class="seg" id="cp-credit"><button type="button" class="on" data-v="740">740+</button><button type="button" data-v="700">700-739</button><button type="button" data-v="660">660-699</button><button type="button" data-v="620">620-659</button><button type="button" data-v="580">580-619</button></div>' +
        '<div class="row2"><div><label for="cp-rate">Interest rate %</label><input type="text" id="cp-rate" inputmode="decimal" value="7.00"></div><div><label>Term</label><div class="seg" id="cp-term"><button type="button" class="on" data-v="30">30 yr</button><button type="button" data-v="15">15 yr</button></div></div></div>' +
        '<details class="adv"><summary>Taxes, insurance, HOA and extra payments</summary>' +
        '<div class="row2"><div><label for="cp-tax">Property tax % per year</label><input type="text" id="cp-tax" inputmode="decimal" value="2.0"></div><div><label for="cp-ins">Home insurance per year</label><input type="text" id="cp-ins" inputmode="numeric" value="$1,800"></div></div>' +
        '<div class="row2"><div><label for="cp-hoa">HOA per month</label><input type="text" id="cp-hoa" inputmode="numeric" value="$0"></div><div><label for="cp-extra">Extra payment per month</label><input type="text" id="cp-extra" inputmode="numeric" placeholder="e.g. $200"></div></div>' +
        '<p class="note">Property taxes vary a lot by county. Check the tax bill on the listing.</p></details>';
      seo = '<h2>How your mortgage payment is calculated</h2><p>Your payment has five parts. <b>Principal and interest</b> come from the loan amount, rate and term. <b>Property taxes</b> and <b>homeowners insurance</b> are usually paid through escrow with your payment. <b>Mortgage insurance</b> applies when you put less than 20% down on a conventional loan, and FHA and USDA loans have their own premiums. <b>HOA dues</b> apply in condos and many newer neighborhoods.</p>' +
        '<p>A calculator that shows principal and interest only can understate your real payment by hundreds of dollars a month. This one includes everything a lender counts.</p>' +
        '<h3>Related calculators</h3><ul><li><a href="/how-much-house-can-i-afford">How much house can I afford?</a></li><li><a href="/wealth-builder">TRU Wealth Builder: pay off your home sooner</a></li><li><a href="/fha-streamline-calculator">FHA Streamline Calculator</a></li><li><a href="/mortgage-calculators">All free calculators</a></li></ul>';
    } else {
      intro = '<span class="eye">FREE INVESTOR CALCULATOR &middot; 1-8 UNITS &middot; NO CREDIT PULL</span><h1>DSCR Calculator: Will Your Rental Qualify?</h1>' +
        '<p class="lead">A DSCR loan qualifies the property on its rent, not your tax returns. Enter the price and rent to see the debt service coverage ratio, the rent you need and the largest loan the rent supports.</p>';
      form = '<p class="step">STEP 1 &middot; ENTER THE PROPERTY</p>' +
        '<label>Units</label><div class="seg tight" id="cp-units"><button type="button" class="on" data-v="1-4">1-4 units</button><button type="button" data-v="5-8">5-8 units</button></div>' +
        '<label for="cp-price">Purchase price or value</label><input type="text" id="cp-price" inputmode="numeric" placeholder="e.g. $450,000" autocomplete="off">' +
        '<label for="cp-rent">Total monthly rent <small>(all units, market or lease rent)</small></label><input type="text" id="cp-rent" inputmode="numeric" placeholder="e.g. $4,200" autocomplete="off">' +
        '<div class="row2"><div><label for="cp-dpct">Down payment %</label><input type="text" id="cp-dpct" inputmode="decimal" value="25"></div><div><label for="cp-rate">Interest rate %</label><input type="text" id="cp-rate" inputmode="decimal" value="8.00"></div></div>' +
        '<label class="chk"><input type="checkbox" id="cp-io"> Interest-only payment</label>' +
        '<details class="adv" open><summary>Taxes, insurance and HOA</summary>' +
        '<div class="row2"><div><label for="cp-taxy">Property taxes per year</label><input type="text" id="cp-taxy" inputmode="numeric" placeholder="e.g. $9,000"></div><div><label for="cp-insy">Insurance per year</label><input type="text" id="cp-insy" inputmode="numeric" placeholder="e.g. $2,400"></div></div>' +
        '<label for="cp-hoa">HOA per month</label><input type="text" id="cp-hoa" inputmode="numeric" value="$0">' +
        '<p class="note">Left blank, taxes are estimated at 2% of the price and insurance at 0.5% a year. Use the real numbers from the listing for a better answer.</p></details>';
      seo = '<h2>How DSCR is calculated</h2><p><b>DSCR = monthly rent / monthly PITIA.</b> PITIA is principal, interest, taxes, insurance and association dues. A DSCR of 1.00 means the rent exactly covers the payment. 1.25 means the rent is 25% more than the payment.</p>' +
        '<p>Lenders use the lease rent, or a market rent from the appraisal when the unit is vacant or being bought. No tax returns, W-2s or pay stubs are needed, which is why DSCR loans fit self-employed investors and investors with several properties.</p>' +
        '<h3>Ways to raise your DSCR</h3><ul><li>Put more down so the loan and payment are smaller</li><li>Choose an interest-only option where available</li><li>Shop insurance, which is part of the payment</li><li>Buy at a price the rent supports: see the "largest loan" number above</li></ul>' +
        '<h3>Related</h3><ul><li><a href="/dscr-loans">DSCR loans, 1-8 units</a></li><li><a href="/dscr-5-8-units">5-8 unit DSCR guidelines</a></li><li><a href="/bank-statement-loans">Bank statement loans</a></li><li><a href="/investors">Investor guide</a></li></ul>';
    }
    w.innerHTML = '<div class="sec"><div class="w">' + intro + '<div class="calc"><div class="card">' + form + '</div><div class="card res" id="cp-out"></div></div></div></div>' +
      '<div class="sec alt"><div class="w">' + seo + '</div></div>' +
      '<div class="sec"><div class="w"><h2>Questions</h2>' + FAQ.map(function (q) { return '<details class="fq"><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') +
      '<p class="disc">This calculator gives estimates only. It is not a loan approval, a commitment to lend or a rate quote. Rates, mortgage insurance, fees, down payment and DSCR requirements vary by lender, program, credit, property and location. Not all borrowers will qualify. Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781. Mortgage products are originated by PBT Bancorp, NMLS #257781. Equal Housing Lender.</p></div></div>';
    footer.parentNode.insertBefore(w, footer);
    root = w;

    if (MODE === 'pay') {
      ['price', 'down', 'ins', 'hoa', 'extra'].forEach(function (k) { el(k).addEventListener('input', function (e) { fmtMoneyInput(e); render(); }); });
      el('tax').addEventListener('input', render);
      seg('loan', 'loan'); seg('credit', 'credit', function (v) { return parseInt(v, 10); }); seg('term', 'term', function (v) { return parseInt(v, 10); });
    } else {
      ['price', 'rent', 'taxy', 'insy', 'hoa'].forEach(function (k) { el(k).addEventListener('input', function (e) { fmtMoneyInput(e); autoDefaults(); render(); }); });
      el('dpct').addEventListener('input', render);
      el('io').addEventListener('change', function () { st.io = el('io').checked; render(); });
      seg('units', 'units');
    }
    el('rate').addEventListener('input', function () { rateTouched = true; render(); });
    try {
      var ld = document.createElement('script'); ld.type = 'application/ld+json';
      ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(function (q) { return { '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } }; }) });
      document.head.appendChild(ld);
    } catch (e) {}
    render(); loadRates(render);
    return true;
  }
  // DSCR: estimate taxes (2%) and insurance (0.5%) from the price until the visitor types their own
  var autoT = true, autoI = true;
  function autoDefaults() {
    if (MODE !== 'dscr') return;
    var V = num(el('price'));
    if (document.activeElement === el('taxy')) autoT = false;
    if (document.activeElement === el('insy')) autoI = false;
    if (autoT && V) el('taxy').value = money(V * 0.02);
    if (autoI && V) el('insy').value = money(V * 0.005);
  }
  var n = 0; (function poll() { if (build() || ++n > 80) return; setTimeout(poll, 100); })();
})();
