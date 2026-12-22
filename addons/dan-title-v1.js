/* TRU DAN TITLE v1 (Dec 22, 2026) - every page. Dan's public title is "Sr Mortgage Advisor" (was "Mortgage Advisor").
 The profile field in LenderHomePage is updated; this fixes the places the title is typed into page content, the header,
 the footer, image descriptions, page titles and schema. Only phrases that name Dan are touched (Alan's title is not).
 Undo: point the loader back at tru-site-v108.js.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truDanTitle) return; window.__truDanTitle = true;
  var RE = [
    [/(Dan Frio\s*(?:,|\||-|\u2013|\u00b7)\s*)Mortgage Advisor/g, '$1Sr Mortgage Advisor'],
    [/(Dan Frio is a )Mortgage Advisor/g, '$1Sr Mortgage Advisor'],
    [/(^|[^r] |[^ ])Mortgage Advisor(, PBT Bancorp\. Host of The Rate Update)/g, '$1Sr Mortgage Advisor$2'],
    [/("name"\s*:\s*"Dan Frio"\s*,\s*"jobTitle"\s*:\s*")Mortgage Advisor/g, '$1Sr Mortgage Advisor']
  ];
  function fix(s) { RE.forEach(function (r) { s = s.replace(r[0], r[1]); }); return s; }
  function run() {
    if (!document.body) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), t, v;
    while ((t = w.nextNode())) {
      if (t.nodeValue.indexOf('Mortgage Advisor') < 0) continue;
      var tag = t.parentNode && t.parentNode.nodeName;
      if (tag === 'STYLE' || (tag === 'SCRIPT' && t.parentNode.type !== 'application/ld+json')) continue;
      v = fix(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v;
    }
    [].forEach.call(document.querySelectorAll('[alt*="Mortgage Advisor"],[title*="Mortgage Advisor"],[aria-label*="Mortgage Advisor"],meta[content*="Mortgage Advisor"]'), function (e) {
      ['alt', 'title', 'aria-label', 'content'].forEach(function (a) { var o = e.getAttribute(a); if (o) { var n = fix(o); if (n !== o) e.setAttribute(a, n); } });
    });
    [].forEach.call(document.querySelectorAll('head script[type="application/ld+json"]'), function (e) { var n = fix(e.textContent); if (n !== e.textContent) e.textContent = n; });
    var d = fix(document.title); if (d !== document.title) document.title = d;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  [600, 2000, 4500].forEach(function (ms) { setTimeout(run, ms); });
})();
