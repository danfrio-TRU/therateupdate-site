/* TRU APPLICATION CTAS v2 (Dec 22, 2026; v2 = the profile pages' own /loan-officer/<name>/apply-now buttons, which all
 opened Dan's application, open that loan officer's link) - every page. Dan: different application CTAs "based on where they are on the
 website": the visitor's topic picks the title, the button wording and whose ARIVE application link opens.
   ftb  first-time buyer   -> Alan   |  buy  buying a home        -> Alan
   refi refinance          -> Dan    |  vb   velocity banking     -> Chris
   heloc home equity       -> Chris  |  inv  investors / DSCR     -> Dan
   rev  reverse mortgage   -> Dan    |  everything else           -> /apply-now (Dan), unchanged
 1) The strip above the header shows the topic title and button.
 2) "Apply now" buttons (header, step tiles, calculators, phone bar) take the topic's wording.
 3) Links stay /apply-now in the page so the "Before you apply" panel (ux-fixes-dec13-v1) keeps working; the loan
    officer's link is put in at click time, and handed to that panel's "Start my application" button.
 Loan officer profile pages open that loan officer's own link. Not touched: /apply-now, /diy-mortgage and /5-day-heloc
 (own application paths), the homepage banner, and any link that is not /apply-now.
 PostHog: app_cta_click { topic, lo, label, from, page }. Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | Alan Platt NMLS #968792 | Chris Morrow NMLS #2871828 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truAppCtas) return; window.__truAppCtas = true;
  var P = location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (P === '/apply-now' || P === '/diy-mortgage' || P === '/5-day-heloc') return;
  var BASE = 'https://257781.my1003app.com/', LO = { dan: '246527', alan: '968792', chris: '2871828' };
  // tag + rest = title, btn = full button, s = short button for the header and phone bar
  var T = {
    ftb: { lo: 'alan', tag: 'First-Time Home Buyer?', rest: 'Start Your Mortgage Pre-Approval', btn: 'Start My Pre-Approval' },
    buy: { lo: 'alan', tag: 'Ready to Buy?', rest: 'Get Pre-Approved Before You Shop', btn: 'Get Pre-Approved' },
    refi: { lo: 'dan', tag: 'Thinking About Refinancing?', rest: 'Compare 30+ Lenders', btn: 'Start My Refinance' },
    vb: { lo: 'chris', tag: 'Velocity Banking', rest: 'Starts Here', btn: 'Start My Velocity Banking Application', s: 'Start Velocity Banking' },
    heloc: { lo: 'chris', tag: 'Put Your Home Equity to Work:', rest: 'Compare Your HELOC Options', btn: 'Start My HELOC Application', s: 'Start My HELOC' },
    inv: { lo: 'dan', tag: 'Qualify on Rental Income:', rest: 'DSCR Loans for Investors', btn: 'Start My Investor Loan' },
    rev: { lo: 'dan', tag: 'Is a Reverse Mortgage Right for You?', rest: '', btn: 'Start My Reverse Mortgage', s: 'Start Reverse Mortgage' }
  };
  var PAGES = {
    ftb: ['/first-time-home-buyer', '/get-pre-approved', '/how-to-get-preapproved-for-a-mortgage', '/pre-qualify', '/down-payment-assistance', '/down-payment-strategies', '/down-payment-gift-and-bank-statements', '/credit-score-to-buy-a-house', '/mortgage-basics/credit', '/home-buying-journey', '/how-much-house-can-i-afford', '/rent-vs-buy', '/rent-vs-buy-a-home', '/rent-vs-buy-calculator', '/loan-programs/fha-loans', '/loan-programs/usda-loans'],
    buy: ['/home-buyers', '/home-purchase', '/loan-programs', '/loan-programs/conventional-loans', '/loan-programs/va-loans', '/loan-programs/jumbo-loans', '/loan-programs/fixed-rate-mortgage', '/loan-programs/adjustable-rate-mortgage', '/buy-before-you-sell', '/renovation-loans', '/changing-jobs-while-buying-a-house', '/how-lenders-calculate-income-for-a-mortgage', '/mortgage-payment-calculator', '/payment-calculator', '/loan-process', '/find-homes-before-they-are-listed'],
    refi: ['/homeowners', '/refinance', '/home-refinance', '/refinance-rates', '/cash-out-refinance', '/mortgage-basics/refinance', '/fha-refinance', '/va-refinance', '/fha-streamline-calculator'],
    vb: ['/wealth-builder'],
    heloc: ['/heloc', '/homeowner-options'],
    inv: ['/investors', '/dscr-loans', '/dscr-calculator', '/dscr-5-8-units', '/dscr-cash-out-refinance', '/investment-property-loans', '/investor-playbook', '/distressed-property-resources-for-agents-investors'],
    rev: ['/reverse-mortgage', '/reverse-mortgage-illinois', '/reverse-mortgage-calculator']
  };
  // /bank-statement-loans and /no-income-documentation-mortgage stay general: the DSCR title is not true for them
  var BLOG = /^\/blog\/./.test(P), topic = '';
  for (var k in PAGES) if (PAGES[k].indexOf(P) > -1) topic = k;
  function blogTopic() {
    var r = [[/velocity|wealth-builder|first-lien/, 'vb'], [/reverse-mortgage/, 'rev'], [/heloc|home-equity/, 'heloc'], [/dscr|investor|investment-propert|rental|airbnb/, 'inv'],
      [/refinanc|streamline/, 'refi'], [/first-time|down-payment|pre-?approv|afford/, 'ftb'], [/home-?buyer|buy(ing)?-a-h/, 'buy']];
    for (var i = 0; i < r.length; i++) if (r[i][0].test(P)) return r[i][1];
    var b = document.getElementById('tru-bnext');
    return { buy: 'buy', inv: 'inv', own: 'refi', heloc: 'heloc' }[b ? b.getAttribute('data-topic') : ''] || '';
  }
  var m = P.match(/^(?:\/loan-officer)?\/(dan-frio|alan-platt|chris-morrow)$/), who = m ? { 'dan-frio': 'dan', 'alan-platt': 'alan', 'chris-morrow': 'chris' }[m[1]] : '';
  function cfg() { if (BLOG && !topic) topic = blogTopic(); return T[topic]; }
  function lo() { var c = cfg(); return who || (c ? c.lo : 'dan'); }
  var SLUG = { 'dan-frio': 'dan', 'alan-platt': 'alan', 'chris-morrow': 'chris' };
  var OWN = /^(?:https?:\/\/(?:www\.)?therateupdate\.com)?\/loan-officer\/([a-z-]+)\/apply-now\/?(?:\?.*)?$/;
  function own(a) { var x = (a.href || '').match(OWN); /* resolved: one button's href is relative */ return x && SLUG[x[1]] || ''; }
  function url(w) { return BASE + LO[w || lo()] + '/register?lang=en'; }

  var APPLY = /^(https?:\/\/(www\.)?therateupdate\.com)?\/apply-now\/?(\?.*)?$/;
  function isApply(a) { return a && APPLY.test(a.getAttribute('href') || ''); }
  function seen() { try { return sessionStorage.getItem('tru_apply_prep') === '1'; } catch (e) { return false; } }
  function log(a, w) {
    try { if (window.posthog && posthog.capture) posthog.capture('app_cta_click', { topic: topic || 'general', lo: w || lo(), label: a.textContent.replace(/\s+/g, ' ').trim().slice(0, 60), from: a.getAttribute('data-tru-cta') || '', page: P }); } catch (e) {}
  }
  function swap(a, w) { var o = a.getAttribute('href'); a.setAttribute('href', url(w)); setTimeout(function () { a.setAttribute('href', o); }, 1200); }
  function onClick(e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    var w = a && own(a);
    if (w) { if (e.type === 'auxclick' && e.button !== 1) return; if (e.type !== 'contextmenu') log(a, w); swap(a, w); return; }
    if (!isApply(a) || a.closest('#tru-prep')) return;
    if (e.type === 'contextmenu') { swap(a); return; }
    if (e.type === 'auxclick' && e.button !== 1) return;
    log(a);
    if (seen() || e.type === 'auxclick' || e.ctrlKey || e.metaKey || e.shiftKey) { swap(a); return; }
    // first apply click of the visit: the panel opens, then its button gets this page's link
    setTimeout(function () {
      var ov = document.getElementById('tru-prep-ov'); if (!ov) return;
      ov.setAttribute('data-href', url());
      var go = ov.querySelector('.go'); if (go) go.setAttribute('href', url());
    }, 0);
  }
  ['click', 'auxclick', 'contextmenu'].forEach(function (t) { window.addEventListener(t, onClick, true); });

  var WORDS = /^\s*(apply now|start my application|start my refinance application|apply once, compare 30\+ lenders)(\s*(→|:.*)?)\s*$/i;
  function label(a, txt) {
    if (a.getAttribute('data-tru-app')) return;
    var w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) if (WORDS.test(t.nodeValue)) { t.nodeValue = txt; a.setAttribute('data-tru-app', topic); if (a.getAttribute('aria-label')) a.setAttribute('aria-label', txt); return; }
  }
  function paint() {
    var c = cfg(); if (!c) return;
    [].forEach.call(document.querySelectorAll('a[href*="apply-now"]'), function (a) {
      if (!isApply(a) || a.closest('#tru-prep')) return;
      label(a, a.closest('#tru-fbar') || a.getAttribute('data-tru-cta') === 'hdr-apply' || a.closest('header') ? (c.s || c.btn) : c.btn);
    });
    var s = document.querySelector('a.tru5-strip');
    if (s && s.getAttribute('data-tru-app') !== topic) {
      s.innerHTML = '<b>' + c.tag + '</b>' + (c.rest ? ' ' + c.rest : '') + ' <u>' + (c.s || c.btn) + ' →</u>';
      s.setAttribute('href', '/apply-now'); s.removeAttribute('target');
      s.setAttribute('data-tru-cta', 'strip-apply-' + topic); s.setAttribute('data-tru-app', topic);
    }
    var h = document.querySelector('#tru-p4-end h2');
    if (h && !h.getAttribute('data-tru-app')) { h.textContent = c.tag + (c.rest ? ' ' + c.rest : ''); h.setAttribute('data-tru-app', topic); }
  }
  // phones: the strip is one short row, so the title wraps on the left and the button keeps its size
  var st = document.createElement('style'); st.id = 'tru-app-ctas-css';
  st.textContent = '@media(max-width:767px){body a.tru5-strip[data-tru-app]{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;padding-left:12px!important;padding-right:12px!important;box-sizing:border-box!important;white-space:normal!important}' +
    'body a.tru5-strip[data-tru-app] b{background:none!important;color:#fff!important;padding:0!important;margin:0!important;font-size:14px!important;line-height:1.15!important;white-space:normal!important;text-align:left!important;flex:1 1 auto!important}' +
    'body a.tru5-strip[data-tru-app] u{flex:0 0 auto!important;font-size:13px!important;padding:6px 11px!important;margin:0!important;white-space:nowrap!important}}';
  (document.head || document.documentElement).appendChild(st);

  var n = 0;
  (function poll() { try { paint(); } catch (e) {} if (++n < 40) setTimeout(poll, n < 10 ? 250 : 500); })();
})();
