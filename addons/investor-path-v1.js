/* TRU INVESTOR PATH v1 (Dec 13, 2026) - same pattern as the buyer and homeowner paths: an investor lands, sees "What's your deal?",
   picks one, and every tool stays on therateupdate.com.
   1) /investors  "What's your deal?" panel under the hero: qualify on rent (DSCR) | run my DSCR | Airbnb/short-term rental |
      cash out a rental (BRRRR) | 5-8 units | self-employed / no income docs
   2) Investors menu rebuilt in that order; adds the native DSCR calculator, /investment-property-loans (was in no menu) and the
      Investment Property HELOC (/heloc#invest)
   3) /no-income-documentation-mortgage  "3 ways to qualify without tax returns" section (CDFI no-doc primary home, bank statement,
      DSCR) above its FAQ, aimed at "no income verification mortgage" searches (Search Console, Dec 2026)
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truIP) return; window.__truIP = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var STR = '/blog/can-you-get-a-dscr-loan-on-an-airbnb-or-short-term-rental';

  var css = [
    '.tru-ip{font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;color:#13233a}',
    '.tru-ip *{box-sizing:border-box}',
    '.tru-ip .eye{font-size:12px;font-weight:900;letter-spacing:.12em;color:#13804a;margin:0 0 6px}',
    '.tru-ip h2{font-size:27px!important;font-weight:900!important;color:#103860!important;margin:0 0 10px!important;line-height:1.2!important}',
    '.tru-ip p,.tru-ip li{font-size:16.5px;line-height:1.6;color:#2b3b52}',
    '.tru-ip a{color:#103860;font-weight:700}',
    '.tru-ip .doors{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:6px 0 10px}',
    '.tru-ip .door{display:block;background:#fff;border:1px solid #dde3ea;border-radius:14px;padding:16px 15px;text-decoration:none!important;box-shadow:0 6px 18px rgba(16,56,96,.07);transition:transform .15s}',
    '.tru-ip .door:hover{transform:translateY(-2px)}',
    '.tru-ip .door .n{display:block;font-size:11.5px;font-weight:900;letter-spacing:.1em;color:#13804a;margin-bottom:6px}',
    '.tru-ip .door b{display:block;font-size:18px;color:#103860;line-height:1.25;margin-bottom:6px}',
    '.tru-ip .door span.d{display:block;font-size:14px;color:#4a5a70;line-height:1.45;font-weight:500}',
    '.tru-ip .door span.go{display:block;margin-top:10px;font-size:14px;font-weight:800;color:#103860}',
    '.tru-ip .door.star{background:#103860;border:0}',
    '.tru-ip .door.star .n{color:#D4A24A}.tru-ip .door.star b{color:#fff}.tru-ip .door.star span.d{color:#cfd9e6}.tru-ip .door.star span.go{color:#D4A24A}',
    '.tru-ip .small{font-size:14.5px;color:#4a5a70;text-align:center;margin:8px 0 0}',
    '.tru-ip .tw{overflow-x:auto;margin:10px 0 6px;border:1px solid #dde3ea;border-radius:12px}',
    '.tru-ip table{width:100%;border-collapse:collapse;font-size:15px;background:#fff}',
    '.tru-ip th{background:#103860;color:#fff;text-align:left;padding:10px 12px;font-size:13px;letter-spacing:.04em}',
    '.tru-ip td{padding:10px 12px;border-bottom:1px solid #eef1f5;vertical-align:top}',
    '.tru-ip tr:last-child td{border-bottom:0}.tru-ip td:first-child{font-weight:700;color:#103860}',
    '@media(max-width:900px){.tru-ip .doors{grid-template-columns:1fr 1fr}}',
    '@media(max-width:600px){.tru-ip .doors{grid-template-columns:1fr}.tru-ip h2{font-size:23px!important}}'
  ].join('');
  function addCss() { if (document.getElementById('tru-ip-css')) return; var s = document.createElement('style'); s.id = 'tru-ip-css'; s.textContent = css; document.head.appendChild(s); }

  function hubDoors() {
    if (P !== '/investors' || document.getElementById('tru-ip-doors')) return;
    var h1 = document.querySelector('h1'); if (!h1) return;
    addCss();
    var d = document.createElement('div'); d.id = 'tru-ip-doors'; d.className = 'tru-ip'; d.style.cssText = 'max-width:1040px;margin:14px auto 22px;padding:0 6px';
    d.innerHTML = '<p class="eye" style="text-align:center">WHAT IS YOUR DEAL?</p><div class="doors">' +
      '<a class="door star" href="/dscr-loans" data-tru-cta="inv-door-dscr"><span class="n">MOST POPULAR</span><b>Qualify on the rent, not my tax returns</b><span class="d">DSCR loans on 1 to 8 unit rentals. No personal income or tax returns.</span><span class="go">See DSCR loans &rarr;</span></a>' +
      '<a class="door" href="/dscr-calculator" data-tru-cta="inv-door-calc"><span class="n">RUN THE NUMBERS</span><b>Will my rental qualify?</b><span class="d">Rent, price and down payment in; your DSCR, the rent you need and the max loan out.</span><span class="go">Open the DSCR calculator &rarr;</span></a>' +
      '<a class="door" href="' + STR + '" data-tru-cta="inv-door-str"><span class="n">AIRBNB &amp; VRBO</span><b>Finance a short-term rental</b><span class="d">How DSCR lenders count Airbnb income, and what to have ready.</span><span class="go">Short-term rental DSCR &rarr;</span></a>' +
      '<a class="door" href="/dscr-cash-out-refinance" data-tru-cta="inv-door-co"><span class="n">BRRRR</span><b>Pull cash out of a rental</b><span class="d">DSCR cash-out refinance: seasoning, LTV and how fast you can do it.</span><span class="go">DSCR cash-out &rarr;</span></a>' +
      '<a class="door" href="/dscr-5-8-units" data-tru-cta="inv-door-58"><span class="n">5 TO 8 UNITS</span><b>Buy a 5 to 8 unit building</b><span class="d">Residential-style DSCR financing where most lenders stop at 4 units.</span><span class="go">5-8 unit guidelines &rarr;</span></a>' +
      '<a class="door" href="/bank-statement-loans" data-tru-cta="inv-door-bs"><span class="n">SELF-EMPLOYED</span><b>Qualify without tax returns</b><span class="d">Bank statement loans, plus a no income documentation option for a primary home.</span><span class="go">Bank statement loans &rarr;</span></a></div>' +
      '<p class="small">Also: <a href="/investment-property-loans">all investment property loans</a> &middot; <a href="/heloc#invest">tap equity in a rental with a HELOC</a> &middot; <a href="/no-income-documentation-mortgage">no income verification mortgage</a></p>';
    var after = h1.nextElementSibling && /\blead\b/.test(h1.nextElementSibling.className || '') ? h1.nextElementSibling : h1;
    after.parentNode.insertBefore(d, after.nextSibling);
  }

  var MENU = [['Start Here: Investor Guide', '/investors'], ['DSCR Loans, 1-8 Units', '/dscr-loans'], ['DSCR Calculator', '/dscr-calculator'], ['Short-Term Rental (Airbnb) DSCR', STR], ['DSCR Cash-Out Refinance', '/dscr-cash-out-refinance'], ['5-8 Unit DSCR Loans', '/dscr-5-8-units'], ['Investment Property Loans', '/investment-property-loans'], ['Investment Property HELOC', '/heloc#invest'], ['Bank Statement Loans', '/bank-statement-loans'], ['No Income Verification Mortgage', '/no-income-documentation-mortgage'], ['Distressed Property Resources', '/distressed-property-resources-for-agents-investors']];
  function menu() {
    var li = [].slice.call(document.querySelectorAll('#navbar-top .navbar-nav > li')).filter(function (l) { var a = l.querySelector('a'); return a && /^\s*Investors\s*$/i.test(a.textContent); })[0];
    if (!li || li.getAttribute('data-tru-ip')) return;
    var dd = li.querySelector('.dropdown-menu'); if (!dd) return;
    var tpl = dd.querySelector('a'); if (!tpl) return;
    var cls = tpl.className, wrapTag = tpl.parentNode !== dd ? tpl.parentNode.tagName.toLowerCase() : '', wrapCls = wrapTag ? tpl.parentNode.className : '';
    dd.innerHTML = MENU.map(function (m) { var a = '<a class="' + cls + '" href="' + m[1] + '">' + m[0] + '</a>'; return wrapTag ? '<' + wrapTag + ' class="' + wrapCls + '">' + a + '</' + wrapTag + '>' : a; }).join('');
    li.setAttribute('data-tru-ip', '1');
  }

  var NOINC = '<p class="eye">NO TAX RETURNS? THREE WAYS TO QUALIFY</p>' +
    '<h2>No Income Verification Mortgage: Which Path Fits You?</h2>' +
    '<p>"No income verification" means different things depending on the home you are buying and how you earn. These are the three ways we qualify borrowers without tax returns or pay stubs. One application lets us match you to the right one across 30+ lenders.</p>' +
    '<div class="tw"><table><thead><tr><th>Program</th><th>How you qualify</th><th>Property</th></tr></thead><tbody>' +
    '<tr><td>No income documentation (CDFI)</td><td>Income is not documented or calculated, and there is no debt-to-income ratio. Underwriting looks at credit, assets and the property.</td><td>Primary home</td></tr>' +
    '<tr><td><a href="/bank-statement-loans">Bank statement loan</a></td><td>Income is figured from 12 or 24 months of business or personal bank deposits instead of tax returns. Built for the self-employed.</td><td>Primary, second home or investment</td></tr>' +
    '<tr><td><a href="/dscr-loans">DSCR loan</a></td><td>No personal income at all: the property qualifies if its rent covers the payment. <a href="/dscr-calculator">Run the DSCR calculator</a>.</td><td>Investment property, 1 to 8 units</td></tr>' +
    '</tbody></table></div>' +
    '<p>Not sure which one you are? <a href="/investors">Start with the investor guide</a> or book a free call and we will tell you in one conversation.</p>';

  function noIncome() {
    if (P !== '/no-income-documentation-mortgage' || document.getElementById('tru-ip-noinc')) return;
    var h = [].slice.call(document.querySelectorAll('h2')).filter(function (x) { return /No Income Verification Mortgage Questions/i.test(x.textContent); })[0];
    if (!h) return;
    addCss();
    var s = document.createElement('section'); s.id = 'tru-ip-noinc'; s.className = 'tru-ip';
    s.innerHTML = '<div class="tru-fb tru-open" style="max-width:900px;margin:28px auto;padding:0 6px">' + NOINC + '</div>';
    var sec = h.closest('section'); var target = sec && sec.querySelector('h2') === h ? sec : h;
    target.parentNode.insertBefore(s, target);
  }

  var n = 0;
  (function poll() {
    try { menu(); } catch (e) {}
    try { hubDoors(); } catch (e) {}
    try { noIncome(); } catch (e) {}
    if (++n < 35) setTimeout(poll, 400);
  })();
})();
