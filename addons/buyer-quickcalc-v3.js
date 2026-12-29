/* TRU BUYER QUICK CALC v3 (Dec 29, 2026; v3: on /down-payment-assistance the explainer video (.tcv-wrap) is inserted right under the H1 after the card, so the card re-pins itself directly under the H1 for 8 seconds. v2: always under the H1 on /down-payment-assistance - its video loads after v1's position check, so v1 landed below it) - /first-time-home-buyer and /down-payment-assistance only.
 Why: PostHog Dec 3-29 (bots and internal traffic removed) - these are Google landing pages #2 and #3, and real
 visitors left after a median 11s / 9s having scrolled 9-11%. The site's calculators hold people 46-109s
 (/how-much-house-can-i-afford, /rent-vs-buy-a-home). So a compact "How much house can I afford?" card now sits
 in the first screen, right under the page's 4-choice bar, or right under the H1 when the bar sits more than 250px
 below it (the DPA page), with its answer and next steps.
 - Inputs: household income, monthly debts, down payment, loan type (FHA / Conventional / VA).
 - Result: comfortable price (36% debt-to-income) and stretch price (43%), est. monthly payment incl. taxes
   (2.0%/yr), insurance ($1,800/yr), mortgage insurance / FHA MIP / VA funding fee. Same math as afford-calc-v2.
 - Rate: national average from the site's /todays-rates table (fallback 7.4 conv / 7.0 FHA-VA), labeled as
   illustration only.
 - Next steps: Start My Pre-Approval (/apply-now; app-ctas routes buyers), Book a free call (/book-a-call),
   Full breakdown (/how-much-house-can-i-afford). data-tru-cta qc-*; PostHog event quickcalc_used {page, loan}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/first-time-home-buyer' && P !== '/down-payment-assistance') return;
  if (document.getElementById('tru-qc')) return;

  var RATES = { conv: 7.4, fha: 7.0, va: 7.0 }, RATE_DATE = '';
  var LOANS = { fha: { name: 'FHA', min: 0.035 }, conv: { name: 'Conventional', min: 0.03 }, va: { name: 'VA', min: 0 } };

  function pmtFactor(rate, years) { var r = rate / 100 / 12, n = years * 12; return r ? r / (1 - Math.pow(1 + r, -n)) : 1 / n; }
  function pmi(ltv) { if (ltv <= 0.80) return 0; var b = 0.0055; return b * (ltv <= 0.85 ? 0.5 : ltv <= 0.90 ? 0.75 : 1); }
  function solve(o, dti) {
    var budget = o.income / 12 * dti - o.debts, fixed = 1800 / 12, t = 0.02 / 12;
    if (budget <= fixed + 50) return null;
    var f = pmtFactor(o.rate, 30), D = o.down, L = LOANS[o.loan], price = 300000, res = null;
    for (var i = 0; i < 8; i++) {
      var ltv = price > 0 ? Math.max(price - D, 0) / price : 1, u = 0, mi = 0;
      if (o.loan === 'fha') { u = 0.0175; mi = ltv > 0.95 ? 0.0055 : 0.005; }
      else if (o.loan === 'va') { var dp = price > 0 ? D / price : 0; u = dp >= 0.10 ? 0.0125 : dp >= 0.05 ? 0.015 : 0.0215; }
      else { mi = pmi(ltv); }
      var k = (1 + u) * (f + mi / 12), p = (budget - (-k * D + fixed)) / (k + t);
      if (p < D) p = Math.min(D, (budget - fixed) / t);
      var cap = L.min > 0 ? D / L.min : Infinity, capped = false;
      if (p > cap) { p = cap; capped = true; }
      price = Math.max(p, 0);
      var loanAmt = Math.max(price - D, 0) * (1 + u);
      var pay = loanAmt * f + price * t + fixed + loanAmt * mi / 12;
      res = { price: price, pay: pay, capped: capped };
    }
    return res;
  }
  function num(v) { return parseFloat(String(v || '').replace(/[^0-9.]/g, '')) || 0; }
  function money(v) { return '$' + Math.round(v).toLocaleString('en-US'); }
  function round5k(v) { return Math.floor(v / 5000) * 5000; }

  var css = [
    '#tru-qc{display:block!important;max-width:980px;margin:14px auto 22px;background:#103860;border-radius:16px;padding:20px 22px;color:#fff;box-shadow:0 8px 24px rgba(16,56,96,.18);font-family:inherit}',
    '#tru-qc .hd{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin:0 0 12px}',
    '#tru-qc .hd b{font-size:22px;font-weight:900;color:#fff;line-height:1.2}',
    '#tru-qc .hd span{font-size:13px;color:#D4A24A;font-weight:700;letter-spacing:.04em;text-transform:uppercase}',
    '#tru-qc .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}',
    '#tru-qc label{display:block;font-size:12px;font-weight:700;color:#cfe0f2;margin:0 0 4px}',
    '#tru-qc input,#tru-qc select{width:100%;box-sizing:border-box;height:44px;border-radius:10px;border:2px solid #D4A24A;padding:0 10px;font-size:16px;font-weight:700;color:#103860;background:#fff}',
    '#tru-qc .res{display:none;margin-top:14px;background:#fff;color:#103860;border-radius:12px;padding:14px 16px}',
    '#tru-qc .res.on{display:block}',
    '#tru-qc .big{font-size:30px;font-weight:900;line-height:1.1;color:#103860}',
    '#tru-qc .sub{font-size:14px;color:#33475b;margin-top:4px}',
    '#tru-qc .btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}',
    '#tru-qc .btns a{flex:1 1 180px;text-align:center;text-decoration:none;font-weight:800;font-size:15px;border-radius:10px;padding:12px 10px;min-height:44px;box-sizing:border-box}',
    '#tru-qc .b1{background:#D4A24A;color:#103860}',
    '#tru-qc .b2{background:#103860;color:#fff}',
    '#tru-qc .b3{background:#fff;color:#103860;border:2px solid #103860}',
    '#tru-qc .fine{font-size:11px;color:#cfe0f2;margin-top:10px;line-height:1.4}',
    '#tru-qc .res .fine{color:#5b6b7b}',
    '@media (max-width:767px){#tru-qc{margin:10px 8px 18px;padding:16px 14px}#tru-qc .grid{grid-template-columns:1fr 1fr}#tru-qc .hd b{font-size:19px}#tru-qc .big{font-size:26px}}'
  ].join('');

  function build() {
    if (document.getElementById('tru-qc')) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var w = document.createElement('section');
    w.id = 'tru-qc';
    w.setAttribute('aria-label', 'How much house can I afford calculator');
    w.innerHTML =
      '<div class="hd"><b>How much house can I afford?</b><span>Free &middot; 30 seconds &middot; no credit pull</span></div>' +
      '<div class="grid">' +
      '<div><label for="qc-inc">Household income / year</label><input id="qc-inc" inputmode="numeric" placeholder="$90,000"></div>' +
      '<div><label for="qc-debt">Monthly debts (car, cards, loans)</label><input id="qc-debt" inputmode="numeric" placeholder="$400"></div>' +
      '<div><label for="qc-down">Down payment saved</label><input id="qc-down" inputmode="numeric" placeholder="$15,000"></div>' +
      '<div><label for="qc-loan">Loan type</label><select id="qc-loan"><option value="fha">FHA (3.5% down)</option><option value="conv">Conventional (3% down)</option><option value="va">VA (0% down)</option></select></div>' +
      '</div>' +
      '<div class="res" id="qc-res" aria-live="polite"></div>' +
      '<div class="fine">Down payment assistance can add to what you have saved. Estimates for illustration only, not a loan offer.</div>';
    var anchor = document.querySelector('div.tru-p4');
    var h1 = document.querySelector('h1');
    // Under the 4-choice bar when it sits right under the title (first-time buyer page); when something tall sits
    // between the title and the bar (the DPA page's video), go right under the title so it is in the first screen.
    var gap = (anchor && h1) ? anchor.getBoundingClientRect().top - h1.getBoundingClientRect().bottom : 0;
    if (anchor && anchor.parentNode && gap < 250 && P !== '/down-payment-assistance') anchor.parentNode.insertBefore(w, anchor.nextSibling);
    else if (h1 && h1.parentNode) h1.parentNode.insertBefore(w, h1.nextSibling);
    else return;
    if (P === '/down-payment-assistance' && h1) {
      var pins = 0, pin = setInterval(function () {
        pins++;
        var after = h1.nextElementSibling;
        while (after && after !== w && after.offsetHeight === 0) after = after.nextElementSibling;
        if (after !== w) { var ref = h1.nextElementSibling; while (ref && ref !== w && ref.offsetHeight === 0) ref = ref.nextElementSibling; h1.parentNode.insertBefore(w, ref); }
        if (pins > 32) clearInterval(pin);
      }, 250);
    }

    var tracked = false;
    function render() {
      var inc = num(document.getElementById('qc-inc').value), debts = num(document.getElementById('qc-debt').value),
        down = num(document.getElementById('qc-down').value), loan = document.getElementById('qc-loan').value,
        box = document.getElementById('qc-res');
      if (inc < 10000) { box.className = 'res'; return; }
      var o = { income: inc, debts: debts, down: down, loan: loan, rate: RATES[loan] };
      var c = solve(o, 0.36), s = solve(o, 0.43);
      if (!c || c.price < 20000) {
        box.innerHTML = '<div class="sub">With these numbers the monthly budget is tight. A free call can show you programs and steps that change the math.</div>' + btns();
        box.className = 'res on'; return;
      }
      box.innerHTML =
        '<div class="sub">You could comfortably buy around</div>' +
        '<div class="big">' + money(round5k(c.price)) + (s && s.price > c.price + 5000 ? ' <span style="font-size:16px;font-weight:700;color:#33475b">(stretch ' + money(round5k(s.price)) + ')</span>' : '') + '</div>' +
        '<div class="sub">About ' + money(c.pay) + '/month with taxes, insurance and mortgage insurance' +
        (c.capped ? '. Your down payment is what limits the price: down payment assistance could raise it.' : '.') + '</div>' +
        btns() +
        '<div class="fine">Rate used: ' + RATES[loan].toFixed(2) + '% ' + LOANS[loan].name + ' 30-year national average' + (RATE_DATE ? ' (' + RATE_DATE + ')' : '') +
        ', for illustration only. Comfortable = 36% of gross income for all monthly debts including the house; stretch = 43%. Your TRU rate depends on your details: apply or book a call to get it.</div>';
      box.className = 'res on';
      if (!tracked) { tracked = true; try { if (window.posthog && posthog.capture) posthog.capture('quickcalc_used', { page: P, loan: loan }); } catch (e) {} }
    }
    function btns() {
      return '<div class="btns">' +
        '<a class="b1" href="/apply-now" data-tru-cta="qc-apply">Start My Pre-Approval</a>' +
        '<a class="b2" href="/book-a-call" data-tru-cta="qc-book">Book a free call</a>' +
        '<a class="b3" href="/how-much-house-can-i-afford" data-tru-cta="qc-full">See my full breakdown</a></div>';
    }
    ['qc-inc', 'qc-debt', 'qc-down'].forEach(function (id) {
      var el = document.getElementById(id);
      el.addEventListener('input', render);
      el.addEventListener('blur', function () { var v = num(el.value); if (v) el.value = '$' + Math.round(v).toLocaleString('en-US'); });
    });
    document.getElementById('qc-loan').addEventListener('change', render);

    fetch('/todays-rates', { credentials: 'same-origin' }).then(function (r) { return r.text(); }).then(function (h) {
      var ra = h.match(/var\s+ROWS\s*=\s*"([^"]+)"/), aa = h.match(/var\s+ASOF\s*=\s*"([^"]+)"/);
      if (aa) RATE_DATE = aa[1];
      if (ra) ra[1].split('|').forEach(function (row) {
        var c = row.split('~'), name = (c[0] || '').trim(), v = parseFloat(c[1]);
        if (!(v > 2 && v < 15)) return;
        if (/^30 Yr\.? Fixed/i.test(name)) RATES.conv = v;
        else if (/^30 Yr\.? FHA/i.test(name)) RATES.fha = v;
        else if (/^30 Yr\.? VA/i.test(name)) RATES.va = v;
      });
      render();
    }).catch(function () {});
  }

  var tries = 0;
  (function wait() {
    if (document.querySelector('div.tru-p4') || tries > 25) { build(); return; }
    tries++; setTimeout(wait, 120);
  })();
})();
