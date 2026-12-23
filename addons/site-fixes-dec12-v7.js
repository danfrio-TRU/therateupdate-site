/* site-fixes v6 (Dec 23, 2026): /wealth-builder title now leads with "Wealth Builder Mortgage". */
/* TRU SITE FIXES DEC12 v3 (Dec 12, 2026) - every page. v2 + shorter page titles (4). Replaces v1/v2.
 From the Dec 12 site review:
 1) Dead calculator apps. Two Lovable apps the site links to now show "Project not found":
      truhomebuyerapp.lovable.app -> tru-home-buyer.lovable.app (Home Buyer qualification tool; /home-buyers,
        /no-closing-cost-mortgage, /down-payment-strategies "See what you can afford")
      dscr8units.lovable.app      -> tru-dscr-5-8-units.lovable.app (5-8 Unit & Mixed-Use Program Match;
        /investment-property-loans, /mortgage-calculators, /dscr-5-8-units link + banner image)
    Links, images and backgrounds are repointed, including ones other scripts add after load.
 2) Dan's rule: never "plunge". /blog/wait-big-tech-pays-taxes-why-2025-looks-so-different: "tax bills plunge" -> "tax bills drop".
 3) Dan's rule: AOL is not claimed (Nov 28, 2026). /in-the-news: intro, outlet pill and NewsNation card (from v1).
 4) Titles Google cuts off (over ~65 characters) shortened on 7 pages; og:title updated to match.
 Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truFixesDec12v3) return; window.__truFixesDec12v3 = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var MAP = [[/\/\/truhomebuyerapp\.lovable\.app/g, '//tru-home-buyer.lovable.app'],
             [/\/\/dscr8units\.lovable\.app/g, '//tru-dscr-5-8-units.lovable.app']];
  var TEST = /\/\/(truhomebuyerapp|dscr8units)\.lovable\.app/;
  function fixStr(s) { MAP.forEach(function (m) { s = s.replace(m[0], m[1]); }); return s; }
  function fixEl(e) {
    ['href', 'src', 'srcset', 'data-src', 'style'].forEach(function (a) {
      var v = e.getAttribute && e.getAttribute(a);
      if (v && TEST.test(v)) e.setAttribute(a, fixStr(v));
    });
  }
  function sweep(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.nodeType === 1) fixEl(root);
    [].forEach.call(root.querySelectorAll('[href*="lovable.app"],[src*="lovable.app"],[srcset*="lovable.app"],[data-src*="lovable.app"],[style*="lovable.app"]'), fixEl);
  }

  function textFix(re, rep, scope) {
    var root = scope || document.body; if (!root) return false;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t, hit = false;
    while ((t = w.nextNode())) if (re.test(t.nodeValue)) { t.nodeValue = t.nodeValue.replace(re, rep); hit = true; }
    return hit;
  }


  // v5: an older bundle script on /first-time-home-buyer and /down-payment-assistance hides every <li> that
  // contains a /loan-estimate-review link - which also hid the whole "Tools & Videos" menu tab. Restore top-level tabs.
  function navFix() {
    [].forEach.call(document.querySelectorAll('#navbar-top .navbar-nav > li, #navbar-top > ul > li'), function (li) {
      if (li.style.display === 'none' && !li.classList.contains('tru-ns-hide')) li.style.display = '';
    });
  }

  function aol() {
    var root = document.getElementById('tru-news'); if (!root) return false;
    textFix(/,\s*AOL and The Hill/, ' and The Hill', root);
    [].forEach.call(root.querySelectorAll('span, a'), function (e) {
      if (e.textContent.trim() !== 'AOL') return;
      if (e.tagName === 'A' && e.parentElement) {
        var p = e.parentElement, prev = e.previousSibling;
        if (prev && prev.nodeType === 3 && /\s+and\s+$/.test(prev.nodeValue)) prev.nodeValue = prev.nodeValue.replace(/\s+and\s+$/, '');
        p.removeChild(e);
        var texts = [].filter.call(p.childNodes, function (n) { return n.nodeType === 3 && /^,\s*$/.test(n.nodeValue); });
        if (texts.length) texts[texts.length - 1].nodeValue = ' and ';
      } else e.style.display = 'none';
    });
    return true;
  }

  var B = ' | The Rate Update';
  // v7 (Dec 23, 2026): titles rewritten from Search Console queries (28 days). The page's own LenderHomePage title
  // ends in "- The Frio Team"; these replace it with the query wording plus " | The Rate Update".
  var TITLES = {
    '/loan-programs/usda-loans': 'USDA Eligibility 2026: Address Map & Income Limits',
    '/wealth-builder': 'Wealth Builder Mortgage: First-Lien HELOC & Velocity Banking',
    '/fha-refinance': 'FHA Cash-Out Refinance 2026: 80% LTV Rules & Calculator',
    '/renovation-loans': 'HomeStyle vs FHA 203(k) Renovation Loans 2026',
    '/homeowners-insurance': 'Illinois Homeowners Insurance 2026: Average Cost & Rates',
    '/reverse-mortgage-calculator': 'Reverse Mortgage Calculator: How Much Can I Get? (HECM)',
    '/fha-streamline-calculator': 'FHA Streamline Refinance Calculator 2026 + MIP Refund',
    '/dscr-cash-out-refinance': 'DSCR Cash-Out Refinance: Max LTV, Seasoning & Rates',
    '/mortgage-basics/credit': 'Mortgage Credit Score 2026: What FHA, VA & Conventional Need'
  };
  function title() {
    var t = TITLES[P]; if (!t) return;
    t = t + B;
    if (document.title !== t) document.title = t;
    [].forEach.call(document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]'), function (m) { if (m.content !== t) m.content = t; });
  }
  var n = 0;
  (function poll() {
    try { title(); } catch (e) {}
    try { sweep(document); } catch (e) {}
    if (P === '/in-the-news') { try { aol(); } catch (e) {} }
    try { navFix(); } catch (e) {}
    try { [[/Free 15-Minute Call/, 'Free Call'], [/15-Minute Call/, 'Free Call'], [/\b([Aa]) 15-minute call/, '$1 free call'], [/15-minute call/, 'free call']].forEach(function (r) { var k = 0; while (k++ < 20 && textFix(r[0], r[1])) {} }); } catch (e) {}
    if (P === '/compare-loan-estimates') { try { [].forEach.call(document.querySelectorAll('a.tt-feat strong'), function (s) { if (s.textContent.trim() === 'AOL') s.parentNode.removeChild(s); }); } catch (e) {} }
    if (P === '/blog/wait-big-tech-pays-taxes-why-2025-looks-so-different') { try { textFix(/tax bills plunge/g, 'tax bills drop'); } catch (e) {} }
    if (++n < 30) setTimeout(poll, 400);
  })();
  try {
    var mo = new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, sweep); }); });
    var start = function () { mo.observe(document.documentElement, { childList: true, subtree: true }); setTimeout(function () { mo.disconnect(); }, 20000); };
    start();
  } catch (e) {}
})();
