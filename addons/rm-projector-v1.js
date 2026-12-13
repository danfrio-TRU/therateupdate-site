/* TRU REVERSE MORTGAGE BALANCE PROJECTOR v1 (Dec 13, 2026) - native, on-site version of tru-reverse-balance.lovable.app
   (Dan: clients never leave the site). Inserted on /reverse-mortgage-calculator right under the HECM estimator (#tru-rm-calc),
   as section #tru-rm-proj. Same math as the app: balance compounds monthly at (rate + MIP)/12 plus the monthly servicing fee;
   lump sum + rolled-in costs at closing; yearly draws added at the start of each draw year; balance shown capped at the
   home's value (HECMs are non-recourse). Estimates only. PostHog: calculator_used {tool:'rm-projector'}.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/reverse-mortgage-calculator' || window.__truRMP) return; window.__truRMP = true;
  var BOOK = 'https://go.oncehub.com/pbtb-reverse-mortgage?utm_source=therateupdate&utm_medium=website&utm_campaign=reverse-mortgage&utm_content=balance-projector';

  var F = [
    ['hv', 'Current home value', '$', 650000, 100000, 3000000, 5000, 'What your home would likely sell for today.'],
    ['ap', 'Yearly home appreciation', '%', 3, 0, 6, 0.1, 'Long-run U.S. average is roughly 3% to 4% a year.'],
    ['uc', 'Upfront loan costs (rolled in)', '$', 15000, 0, 40000, 500, 'FHA insurance, origination and closing costs added to the loan.'],
    ['ls', 'Lump sum at closing', '$', 50000, 0, 500000, 5000, 'Cash you take on day one (or the mortgage you pay off).'],
    ['yd', 'Yearly draw amount', '$', 40000, 0, 100000, 1000, 'Money you take from the line of credit each year.'],
    ['ds', 'Draws start in year', 'yr', 10, 0, 30, 1, 'Years from now the first yearly draw happens.'],
    ['dn', 'Number of years you draw', 'yrs', 3, 0, 20, 1, 'How many years in a row you take the yearly draw.'],
    ['rt', 'Interest rate', '%', 7, 3, 12, 0.05, 'Adjustable HECM rates move with the market.'],
    ['mi', 'Mortgage insurance (MIP)', '%', 0.5, 0, 1.5, 0.05, 'HECM yearly MIP is 0.50% of the balance.'],
    ['sf', 'Monthly servicing fee', '$', 0, 0, 35, 1, 'Many lenders charge $0; the cap is $35 a month.'],
    ['ag', 'Your age today', 'yrs', 62, 55, 90, 1, 'Youngest borrower (HECM minimum is 62).'],
    ['py', 'Years to project', 'yrs', 25, 5, 40, 1, 'How far into the future to look.']
  ];
  var V = {};
  F.forEach(function (f) { V[f[0]] = f[3]; });

  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function fmt(f, v) { return f[2] === '$' ? Math.round(v).toLocaleString('en-US') : (f[2] === '%' ? Number(v).toFixed(2) : String(Math.round(v))); }
  function track() { try { if (window.posthog && !window.__truRMPt) { window.__truRMPt = 1; posthog.capture('calculator_used', { tool: 'rm-projector' }); } } catch (e) {} }

  var css = [
    '#tru-rm-proj{margin:34px 0 30px;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;color:#13233a}',
    '#tru-rm-proj *{box-sizing:border-box}',
    '#tru-rm-proj .eye{font-size:12px;font-weight:900;letter-spacing:.12em;color:#13804a;margin:0 0 6px}',
    '#tru-rm-proj h2{font-size:28px!important;font-weight:900!important;color:#103860!important;margin:0 0 8px!important;line-height:1.2!important}',
    '#tru-rm-proj p{font-size:16px;line-height:1.6;color:#2b3b52;margin:0 0 12px}',
    '#tru-rm-proj .box{background:#f5f8fb;border:1px solid #dde3ea;border-radius:14px;padding:20px}',
    '#tru-rm-proj .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px 18px}',
    '#tru-rm-proj .fld label{display:block;font-size:13.5px;font-weight:800;color:#13233a;margin:0 0 5px}',
    '#tru-rm-proj .fld small{display:block;font-size:12px;color:#6a778a;margin-top:4px;line-height:1.35}',
    '#tru-rm-proj .in{display:flex;align-items:center;background:#fff;border:1px solid #c9d3df;border-radius:9px;padding:0 10px;height:40px}',
    '#tru-rm-proj .in span{font-size:14px;color:#6a778a;font-weight:700}',
    '#tru-rm-proj .in input{border:0;outline:0;width:100%;font-size:16px;font-weight:700;color:#103860;background:transparent;padding:0 6px;height:38px}',
    '#tru-rm-proj input[type=range]{width:100%;margin:7px 0 0;accent-color:#103860}',
    '#tru-rm-proj .more{margin:14px 0 0;font-size:14px;font-weight:800;color:#103860;cursor:pointer;background:none;border:0;padding:0}',
    '#tru-rm-proj .adv{display:none;margin-top:14px}#tru-rm-proj .adv.on{display:grid}',
    '#tru-rm-proj .plain{background:#fff;border:2px solid #D4A24A;border-radius:14px;padding:16px 18px;margin:18px 0}',
    '#tru-rm-proj .plain b{color:#103860}',
    '#tru-rm-proj .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:0 0 18px}',
    '#tru-rm-proj .st{background:#103860;color:#fff;border-radius:12px;padding:14px}',
    '#tru-rm-proj .st .k{font-size:11px;font-weight:900;letter-spacing:.1em;color:#D4A24A;margin:0 0 4px}',
    '#tru-rm-proj .st .v{font-size:24px;font-weight:900;line-height:1.1;margin:0 0 6px;color:#fff}',
    '#tru-rm-proj .st .d{font-size:12.5px;line-height:1.4;color:#cfd9e6;margin:0}',
    '#tru-rm-proj .st.g .v{color:#7fe0a8}',
    '#tru-rm-proj .chart{background:#fff;border:1px solid #dde3ea;border-radius:14px;padding:14px 14px 8px;margin:0 0 10px}',
    '#tru-rm-proj .chart svg{width:100%;height:auto;display:block}',
    '#tru-rm-proj .leg{display:flex;flex-wrap:wrap;gap:16px;font-size:13px;font-weight:700;color:#2b3b52;margin:6px 4px 4px}',
    '#tru-rm-proj .leg i{display:inline-block;width:18px;height:3px;vertical-align:middle;margin-right:6px}',
    '#tru-rm-proj details{margin:12px 0 0;background:#fff;border:1px solid #dde3ea;border-radius:12px;padding:10px 14px}',
    '#tru-rm-proj summary{font-weight:800;color:#103860;cursor:pointer;font-size:15px}',
    '#tru-rm-proj .tw{overflow-x:auto;margin-top:10px}',
    '#tru-rm-proj table{width:100%;border-collapse:collapse;font-size:14px}',
    '#tru-rm-proj th{background:#103860;color:#fff;text-align:right;padding:8px;font-size:12px;letter-spacing:.05em}',
    '#tru-rm-proj th:first-child,#tru-rm-proj td:first-child{text-align:left}',
    '#tru-rm-proj td{padding:7px 8px;border-bottom:1px solid #eef1f5;text-align:right;white-space:nowrap}',
    '#tru-rm-proj tr.hi td{background:#fff6e3}',
    '#tru-rm-proj tr.dr td:first-child{font-weight:800;color:#13804a}',
    '#tru-rm-proj .safe{background:#eaf6ef;border-left:4px solid #13804a;border-radius:10px;padding:14px 16px;margin:16px 0}',
    '#tru-rm-proj .safe b{color:#13804a}',
    '#tru-rm-proj .warn{background:#fff6e3;border-left:4px solid #D4A24A;border-radius:10px;padding:10px 14px;margin:0 0 14px;font-size:14.5px;display:none}',
    '#tru-rm-proj .ctas{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 8px}',
    '#tru-rm-proj .ctas a{display:inline-block;padding:13px 20px;border-radius:10px;font-weight:800;font-size:15.5px;text-decoration:none!important}',
    '#tru-rm-proj .c1{background:#D4A24A;color:#103860!important}',
    '#tru-rm-proj .c2{background:#103860;color:#fff!important}',
    '#tru-rm-proj .c3{background:#fff;color:#103860!important;border:2px solid #103860}',
    '#tru-rm-proj .disc{font-size:12.5px;color:#6a778a;line-height:1.5;margin-top:10px}',
    '@media(max-width:820px){#tru-rm-proj .grid{grid-template-columns:1fr 1fr}#tru-rm-proj .stats{grid-template-columns:1fr 1fr}}',
    '@media(max-width:520px){#tru-rm-proj .grid{grid-template-columns:1fr}#tru-rm-proj .st .v{font-size:20px}#tru-rm-proj h2{font-size:23px!important}#tru-rm-proj .ctas a{width:100%;text-align:center}}'
  ].join('');

  function field(f) {
    return '<div class="fld"><label for="rmp-' + f[0] + '">' + f[1] + '</label>' +
      '<div class="in">' + (f[2] === '$' ? '<span>$</span>' : '') +
      '<input id="rmp-' + f[0] + '" data-k="' + f[0] + '" inputmode="decimal" value="' + fmt(f, f[3]) + '">' +
      (f[2] !== '$' ? '<span>' + f[2] + '</span>' : '') + '</div>' +
      '<input type="range" aria-label="' + f[1] + '" data-r="' + f[0] + '" min="' + f[4] + '" max="' + f[5] + '" step="' + f[6] + '" value="' + f[3] + '">' +
      '<small>' + f[7] + '</small></div>';
  }

  function project() {
    var r = (V.rt + V.mi) / 100 / 12, bal = V.ls + V.uc, hv = V.hv, rows = [], cash = V.ls;
    rows.push({ y: 0, a: V.ag, b: bal, h: hv, dr: false });
    for (var y = 1; y <= V.py; y++) {
      var draw = (V.yd > 0 && V.dn > 0 && y >= Math.max(1, V.ds) && y < Math.max(1, V.ds) + V.dn);
      if (V.ds === 0 && y <= V.dn && V.yd > 0) draw = true;
      if (draw) { bal += V.yd; cash += V.yd; }
      for (var m = 0; m < 12; m++) bal = bal * (1 + r) + V.sf;
      hv = hv * (1 + V.ap / 100);
      rows.push({ y: y, a: V.ag + y, b: bal, h: hv, dr: draw });
    }
    return { rows: rows, cash: cash };
  }

  function chart(rows) {
    var W = 760, H = 300, L = 62, R = 14, T = 14, B = 34, max = 0;
    rows.forEach(function (x) { max = Math.max(max, x.h, x.b); });
    max = max * 1.05 || 1;
    function X(i) { return L + (W - L - R) * i / (rows.length - 1); }
    function Y(v) { return T + (H - T - B) * (1 - v / max); }
    function line(fn) { return rows.map(function (x, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(fn(x)).toFixed(1); }).join(' '); }
    var g = '';
    for (var k = 0; k <= 4; k++) {
      var v = max * k / 4, yy = Y(v);
      g += '<line x1="' + L + '" x2="' + (W - R) + '" y1="' + yy + '" y2="' + yy + '" stroke="#e6ebf1"/>' +
        '<text x="' + (L - 8) + '" y="' + (yy + 4) + '" text-anchor="end" font-size="12" fill="#6a778a">$' + Math.round(v / 1000).toLocaleString('en-US') + 'k</text>';
    }
    var step = Math.max(1, Math.round((rows.length - 1) / 6));
    for (var i = 0; i < rows.length; i += step) g += '<text x="' + X(i) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="12" fill="#6a778a">Yr ' + rows[i].y + '</text>';
    var area = line(function (x) { return x.h; }) + ' ' + rows.slice().reverse().map(function (x, j) { return 'L' + X(rows.length - 1 - j).toFixed(1) + ' ' + Y(Math.min(x.b, x.h)).toFixed(1); }).join(' ') + 'Z';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Loan balance versus home value over time">' + g +
      '<path d="' + area + '" fill="#13804a" opacity=".08"/>' +
      '<path d="' + line(function (x) { return x.h; }) + '" fill="none" stroke="#103860" stroke-width="3"/>' +
      '<path d="' + line(function (x) { return Math.min(x.b, x.h); }) + '" fill="none" stroke="#c0392b" stroke-width="3"/>' +
      '<path d="' + line(function (x) { return Math.max(0, x.h - x.b); }) + '" fill="none" stroke="#13804a" stroke-width="2.5" stroke-dasharray="6 5"/></svg>';
  }

  function render() {
    var box = document.getElementById('rmp-out'); if (!box) return;
    var p = project(), rows = p.rows, last = rows[rows.length - 1];
    var shown = Math.min(last.b, last.h), eq = Math.max(0, last.h - last.b), share = last.h ? Math.round(eq / last.h * 100) : 0;
    var drawTxt = (V.yd > 0 && V.dn > 0) ? ' and <b>' + money(V.yd) + '/year</b> for <b>' + V.dn + ' year' + (V.dn === 1 ? '' : 's') + '</b> starting in year <b>' + Math.max(1, V.ds) + '</b>' : '';
    var over = last.b > last.h;
    var html = '<div class="plain"><p style="margin:0">If you take a <b>' + money(V.ls) + '</b> lump sum today' + drawTxt +
      ', after <b>' + V.py + ' years</b> (at age <b>' + last.a + '</b>) you would owe about <b style="color:#c0392b">' + money(shown) + '</b>' +
      (over ? ' (the loan would have grown past the home\'s value, but you never owe more than the home is worth)' : '') +
      '. Your home would be worth about <b>' + money(last.h) + '</b>, leaving roughly <b style="color:#13804a">' + money(eq) + '</b> in equity' +
      (eq > 0 ? ' (about ' + share + '% of the home)' : '') + ' for you or your heirs.</p></div>' +
      '<div class="stats">' +
      '<div class="st"><p class="k">PROJECTED LOAN BALANCE</p><p class="v">' + money(shown) + '</p><p class="d">What would be owed in ' + V.py + ' years (at age ' + last.a + ').</p></div>' +
      '<div class="st"><p class="k">PROJECTED HOME VALUE</p><p class="v">' + money(last.h) + '</p><p class="d">At ' + V.ap.toFixed(1) + '% growth a year.</p></div>' +
      '<div class="st g"><p class="k">EQUITY LEFT FOR YOU OR HEIRS</p><p class="v">' + money(eq) + '</p><p class="d">Home value minus the loan balance.</p></div>' +
      '<div class="st"><p class="k">TOTAL CASH YOU RECEIVE</p><p class="v">' + money(p.cash) + '</p><p class="d">Lump sum plus every yearly draw.</p></div></div>' +
      '<div class="chart">' + chart(rows) + '<div class="leg"><span><i style="background:#103860"></i>Home value</span><span><i style="background:#c0392b"></i>Loan balance</span><span><i style="background:#13804a"></i>Your remaining equity</span></div></div>' +
      '<details><summary>Year-by-year projection</summary><p style="font-size:13.5px;margin:8px 0 0">Cream rows are years where the loan has reached 90% of the home\'s value. Green years are draw years.</p><div class="tw"><table><thead><tr><th>YEAR</th><th>AGE</th><th>LOAN BALANCE</th><th>HOME VALUE</th><th>REMAINING EQUITY</th></tr></thead><tbody>' +
      rows.map(function (x) { return '<tr class="' + (x.b >= 0.9 * x.h ? 'hi ' : '') + (x.dr ? 'dr' : '') + '"><td>Year ' + x.y + '</td><td>' + x.a + '</td><td>' + money(Math.min(x.b, x.h)) + '</td><td>' + money(x.h) + '</td><td>' + money(Math.max(0, x.h - x.b)) + '</td></tr>'; }).join('') +
      '</tbody></table></div></details>';
    box.innerHTML = html;
    var w = document.getElementById('rmp-warn');
    if (w) {
      var startCash = V.ls + V.uc;
      w.style.display = (V.ag < 62 || startCash > V.hv * 0.6) ? 'block' : 'none';
      w.innerHTML = V.ag < 62 ? 'A HECM requires the youngest borrower to be 62. Some proprietary reverse mortgages start at 55; ask our team which fits.'
        : 'That much money at closing may be more than a HECM allows at this age. Run the estimator above to see your likely limit.';
    }
  }

  function build() {
    var calc = document.getElementById('tru-rm-calc'); if (!calc || document.getElementById('tru-rm-proj')) return !!calc;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var main = F.filter(function (f) { return ['hv', 'ls', 'yd', 'ds', 'dn', 'ag'].indexOf(f[0]) > -1; });
    var adv = F.filter(function (f) { return main.indexOf(f) < 0; });
    var s = document.createElement('section'); s.id = 'tru-rm-proj';
    s.innerHTML = '<p class="eye">STEP 2 · SEE THE LONG RUN</p>' +
      '<h2>Reverse Mortgage Balance Projector: What Will You Owe Over Time?</h2>' +
      '<p>The estimator above shows what you could get today. This shows what happens next: how the loan balance grows, what your home could be worth, and how much equity is left for you or your heirs. Move the sliders or type your own numbers.</p>' +
      '<div class="box"><div class="grid">' + main.map(field).join('') + '</div>' +
      '<button type="button" class="more" aria-expanded="false">+ More assumptions (rate, insurance, costs, growth)</button>' +
      '<div class="grid adv">' + adv.map(field).join('') + '</div></div>' +
      '<div id="rmp-warn" class="warn"></div>' +
      '<div id="rmp-out"></div>' +
      '<div class="safe"><b>Good to know: you can never owe more than the home is worth.</b> FHA-insured HECM reverse mortgages are non-recourse loans. When the loan is repaid, usually when the home is sold, you or your heirs never owe more than the home sells for, even if the balance has grown larger. FHA insurance covers the difference. This projection caps the balance at the home\'s value for that reason. You still must live in the home and keep paying property taxes, homeowners insurance and upkeep.</div>' +
      '<p class="eye" style="margin-top:18px">YOUR NEXT STEP</p>' +
      '<div class="ctas"><a class="c1" href="' + BOOK + '" target="_blank" rel="noopener" data-bl="reverse-mortgage" data-tru-cta="rmp-book">Talk to our team about a reverse mortgage</a>' +
      '<a class="c2" href="tel:+18447755626" data-tru-cta="rmp-call">Call (844) 775-5626</a>' +
      '<a class="c3" href="/reverse-mortgage" data-tru-cta="rmp-learn">Learn how reverse mortgages work</a></div>' +
      '<p class="disc">Estimate only, for education. Not a loan offer or a commitment to lend. Actual rates, mortgage insurance, costs, available funds and how the balance grows depend on your age, home value, the program and the market at the time you apply; adjustable rates change over time. Home values can go down as well as up. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 | 524 Main St, Hazard, KY 41701. Equal Housing Lender.</p>';
    calc.parentNode.insertBefore(s, calc.nextSibling);

    var hvEst = calc.querySelector('input');
    if (hvEst) { var n0 = parseFloat(String(hvEst.value).replace(/[^0-9.]/g, '')); if (n0 >= 100000) V.hv = Math.min(3000000, n0); }
    var inputs = calc.querySelectorAll('input');
    if (inputs[1]) { var a0 = parseInt(inputs[1].value, 10); if (a0 >= 55 && a0 <= 90) V.ag = a0; }
    function sync(k) {
      var f = F.filter(function (x) { return x[0] === k; })[0];
      var t = s.querySelector('[data-k="' + k + '"]'), rg = s.querySelector('[data-r="' + k + '"]');
      if (t && document.activeElement !== t) t.value = fmt(f, V[k]);
      if (rg) rg.value = V[k];
    }
    F.forEach(function (f) { sync(f[0]); });

    s.addEventListener('input', function (e) {
      var k = e.target.getAttribute('data-k') || e.target.getAttribute('data-r'); if (!k) return;
      var f = F.filter(function (x) { return x[0] === k; })[0];
      var n = parseFloat(String(e.target.value).replace(/[^0-9.\-]/g, ''));
      if (isNaN(n)) return;
      V[k] = Math.max(e.target.type === 'range' ? f[4] : 0, n);
      if (f[2] !== '$' && f[2] !== '%') V[k] = Math.round(V[k]);
      sync(k); render(); track();
    });
    s.addEventListener('change', function (e) { var k = e.target.getAttribute('data-k'); if (k) { var f = F.filter(function (x) { return x[0] === k; })[0]; e.target.value = fmt(f, V[k]); } });
    calc.addEventListener('change', function () {
      var a = calc.querySelectorAll('input');
      var hv = parseFloat(String(a[0] && a[0].value).replace(/[^0-9.]/g, '')), ag = parseInt(a[1] && a[1].value, 10);
      if (hv >= 100000) { V.hv = Math.min(3000000, hv); sync('hv'); }
      if (ag >= 55 && ag <= 90) { V.ag = ag; sync('ag'); }
      render();
    });
    var mb = s.querySelector('.more');
    mb.addEventListener('click', function () { var a = s.querySelector('.adv'); var on = a.classList.toggle('on'); mb.setAttribute('aria-expanded', on); mb.textContent = (on ? '- Fewer' : '+ More') + ' assumptions (rate, insurance, costs, growth)'; });

    [].forEach.call(document.querySelectorAll('a'), function (a) {
      if (/tru-reverse-balance\.lovable\.app/.test(a.href)) {
        a.setAttribute('href', '#tru-rm-proj'); a.removeAttribute('target'); a.removeAttribute('rel');
      }
    });
    render();
    if (location.hash === '#tru-rm-proj') setTimeout(function () { s.scrollIntoView(); }, 300);
    return true;
  }

  var n = 0; (function poll() { if (build() && document.getElementById('tru-rm-proj')) return; if (++n < 40) setTimeout(poll, 300); })();
})();
