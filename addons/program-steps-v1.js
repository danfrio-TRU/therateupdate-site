/* TRU PROGRAM STEPS v1 (Dec 12, 2026) - program pages (FHA, VA, DSCR, refinance, reverse, etc.). Step 4 of the
 site simplification: the same 4 choices as the audience guides - Learn, Run the numbers, Talk to Dan, Apply.
 A Dec 12 check found no Apply or Book button on the first screen of these pages.
 - A compact 4-choice bar goes right under each page's H1 and intro line, and a full bar sits above the footer.
 - Learn jumps to the page's own video when it has one, otherwise opens the audience guide (Start Here).
 - Run the numbers goes to the calculator that fits the page (buyer power calc, FHA streamline, reverse, DSCR...).
 - /5-day-heloc already has buttons in its header, so it gets the bottom bar only.
 Not touched: /wealth-builder, /rate-watch, /apply-now, /book-a-call, /loan-estimate-review and
 /compare-loan-estimates (IT-built), the 3 guides (hub-steps-v1) and the calculators.
 Clicks tagged data-tru-cta prog-<choice>-<top|bottom>. Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  var BUYC = ['https://tru-home-buyer.lovable.app/', 'Home Buyer Power Calculator', 1];
  var WB = ['/wealth-builder#wb3-run', 'Wealth Builder payoff estimate', 0];
  var DSCR = ['https://dscrfinder.lovable.app/', 'DSCR Investor Loan Finder', 1];
  var A = { buy: '/home-buyers', own: '/homeowners', inv: '/investors' };
  var M = {
    '/first-time-home-buyer': 'buy', '/get-pre-approved': 'buy', '/how-to-get-preapproved-for-a-mortgage': 'buy',
    '/down-payment-assistance': 'buy', '/loan-programs': 'buy', '/loan-programs/fha-loans': 'buy',
    '/loan-programs/va-loans': 'buy', '/loan-programs/usda-loans': 'buy', '/loan-programs/jumbo-loans': 'buy',
    '/loan-programs/conventional-loans': 'buy', '/loan-programs/fixed-rate-mortgage': 'buy',
    '/loan-programs/adjustable-rate-mortgage': 'buy', '/renovation-loans': 'buy', '/buy-before-you-sell': 'buy',
    '/home-purchase': 'buy', '/credit-score-to-buy-a-house': 'buy', '/rent-vs-buy-a-home': 'buy', '/diy-mortgage': 'buy',
    '/down-payment-strategies': 'buy', '/no-closing-cost-mortgage': 'buy',
    '/5-day-heloc': 'own', '/refinance-rates': 'own', '/homeowner-options': 'own', '/fha-refinance': 'own',
    '/va-refinance': 'own', '/reverse-mortgage': 'own', '/reverse-mortgage-illinois': 'own', '/home-refinance': 'own',
    '/mortgage-basics/refinance': 'own', '/refinance': 'own', '/homeowners-insurance': 'own',
    '/dscr-loans': 'inv', '/dscr-5-8-units': 'inv', '/dscr-cash-out-refinance': 'inv', '/bank-statement-loans': 'inv',
    '/no-income-documentation-mortgage': 'inv', '/investment-property-loans': 'inv',
    '/distressed-property-resources-for-agents-investors': 'inv', '/investor-playbook': 'inv'
  };
  var RUN = {
    '/fha-refinance': ['/fha-streamline-calculator', 'FHA Streamline Calculator', 0],
    '/reverse-mortgage': ['/reverse-mortgage-calculator', 'Reverse Mortgage Calculator', 0],
    '/reverse-mortgage-illinois': ['/reverse-mortgage-calculator', 'Reverse Mortgage Calculator', 0],
    '/refinance-rates': ['/todays-rates', 'Today’s rates', 0],
    '/dscr-5-8-units': ['https://tru-dscr-5-8-units.lovable.app/', '5-8 Unit DSCR Program Match', 1],
    '/rent-vs-buy-a-home': ['/rent-vs-buy-calculator', 'Rent vs. Buy Calculator', 0]
  };
  var aud = M[P]; if (!aud || window.__truProgStepsV1) return; window.__truProgStepsV1 = true;
  var run = RUN[P] || (aud === 'buy' ? BUYC : aud === 'inv' ? DSCR : WB);
  var noTop = P === '/5-day-heloc';

  var css = [
    '.tru-p4,div.tru-p4{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:14px 0 20px;max-width:900px}',
    '.tru-p4 a{display:flex;flex-direction:column;gap:2px;padding:11px 12px;border-radius:10px;text-decoration:none!important;border:1.5px solid #d8e0ea;background:#fff;color:#0f2a4a!important;text-align:left;line-height:1.25}',
    '.tru-p4 a:hover{border-color:#0f2a4a}',
    '.tru-p4 a i{font-style:normal;font-size:11px;font-weight:800;letter-spacing:.08em;color:#b07d14}',
    '.tru-p4 a b{font-size:16px;font-weight:800}',
    '.tru-p4 a span{font-size:12.5px;color:#4a5a70}',
    '.tru-p4 a.bk{background:#0f2a4a;border-color:#0f2a4a;color:#fff!important}.tru-p4 a.bk i{color:#e0b445}.tru-p4 a.bk span{color:#cfdbea}',
    '.tru-p4 a.ap{background:#13804a;border-color:#13804a;color:#fff!important}.tru-p4 a.ap i{color:#f3d28d}.tru-p4 a.ap span{color:#dff1e6}',
    '#tru-p4-end{display:block!important;background:#f4f7fb;border-top:1px solid #e2e7ee;padding:26px 16px 30px}',
    '#tru-p4-end .in{max-width:1100px;margin:0 auto}',
    '#tru-p4-end h2{margin:0 0 4px!important;font-size:24px!important;font-weight:800;color:#0f2a4a;text-align:center}',
    '#tru-p4-end p{margin:0 0 6px;text-align:center;color:#4a5a70}',
    '#tru-p4-end .tru-p4{max-width:none;margin:12px 0 0;grid-template-columns:repeat(4,minmax(0,1fr))}',
    '@media(max-width:760px){#tru-p4-end .tru-p4{grid-template-columns:repeat(2,minmax(0,1fr))}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'tru-program-steps-v1'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function videoEl() { return document.querySelector('.tcv-wrap, .tru-vid, iframe[src*="youtube"], iframe[src*="vimeo"]'); }
  function bar(where) {
    var v = videoEl();
    var learnHref = v ? '#tru-learn' : A[aud];
    var learnSub = v ? 'Watch Dan explain it' : 'Start Here guide and videos';
    var ext = run[2] ? ' target="_blank" rel="noopener"' : '';
    var d = document.createElement('div'); d.className = 'tru-p4'; d.setAttribute('role', 'navigation'); d.setAttribute('aria-label', 'Your next step');
    d.innerHTML =
      '<a href="' + learnHref + '" data-tru-cta="prog-learn-' + where + '"><i>1 · LEARN</i><b>Watch &amp; learn</b><span>' + learnSub + '</span></a>' +
      '<a href="' + run[0] + '"' + ext + ' data-tru-cta="prog-run-' + where + '"><i>2 · RUN THE NUMBERS</i><b>Run my numbers</b><span>' + run[1] + '</span></a>' +
      '<a class="bk" href="/book-a-call" data-tru-cta="prog-book-' + where + '"><i>3 · TALK TO DAN</i><b>Book a free call</b><span>No cost, no obligation</span></a>' +
      '<a class="ap" href="/apply-now" data-tru-cta="prog-apply-' + where + '"><i>4 · APPLY</i><b>Apply now</b><span>One application, 30+ lenders</span></a>';
    return d;
  }
  function markLearn() {
    var v = videoEl(); if (!v || document.getElementById('tru-learn')) return;
    var m = document.createElement('span'); m.id = 'tru-learn'; m.style.cssText = 'display:block;position:relative;top:-90px';
    v.parentNode.insertBefore(m, v);
    [].forEach.call(document.querySelectorAll('.tru-p4 a[data-tru-cta^="prog-learn"]'), function (a) {
      a.setAttribute('href', '#tru-learn'); var sp = a.querySelector('span'); if (sp) sp.textContent = 'Watch Dan explain it';
    });
  }
  function visH1() { return [].slice.call(document.querySelectorAll('h1')).filter(function (h) { return h.offsetParent !== null; })[0]; }
  function top() {
    if (noTop) return true;
    var h1 = visH1(); if (!h1) return false;
    var b = document.querySelector('.tru-p4[data-w="top"]');
    if (b && b.offsetParent !== null && b.isConnected) return true;
    var after = h1, n = h1.nextElementSibling;
    if (n && n.tagName === 'P' && n.textContent.trim().length > 20) after = n;
    if (!b) { b = bar('top'); b.setAttribute('data-w', 'top'); }
    after.parentNode.insertBefore(b, after.nextSibling);
    return b.offsetParent !== null;
  }
  function bottom() {
    var f = document.querySelector('footer'); if (!f) return false;
    var ex = document.getElementById('tru-p4-end');
    if (ex && ex.isConnected && ex.offsetParent !== null) return true;
    if (ex) ex.remove();
    var s = document.createElement('div'); s.id = 'tru-p4-end'; s.setAttribute('role', 'region'); s.setAttribute('aria-label', 'Your next step');
    s.innerHTML = '<div class="in"><h2>Your Next Step</h2><p>Learn it, run your numbers, talk it through with Dan, or apply once to 30+ lenders.</p></div>';
    s.firstChild.appendChild(bar('bottom'));
    f.parentNode.insertBefore(s, f);
    return true;
  }
  var n = 0;
  (function poll() {
    // keep checking for ~8s: some pages rebuild their top or bottom after load
    try { top(); } catch (e) {}
    try { bottom(); } catch (e) {}
    if (n >= 10) { try { markLearn(); } catch (e) {} }
    if (++n < 40) setTimeout(poll, 200);
  })();
})();
