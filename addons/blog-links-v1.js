/* blog-links-v1 (Dec 23, 2026) - internal links from Dan's blog posts to the program pages Google already shows on
   page 2 (Search Console, 90 days: /reverse-mortgage 12,100 impressions at position 21; /fha-refinance 10,700 at 18;
   /loan-programs/usda-loans 6,700 at 15; /homeowners-insurance 3,800 at 16; /mortgage-basics/credit 1,600 at 17;
   /dscr-cash-out-refinance 1,500 at 9). About 480 posts are indexed; each one now links the FIRST plain-text mention
   of a topic in its article body to that topic's page (at most 3 links per post, never in headings, existing links,
   boxes or tables, and never to a page the post already links to). Links carry data-tru-cta="blog-inlink" for PostHog.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  'use strict';
  var P = (location.pathname || '').replace(/\/+$/, '');
  if (!/^\/blog\/./.test(P)) return;
  var RULES = [
    [/\breverse mortgages?\b/i, '/reverse-mortgage'],
    [/\bFHA cash[- ]out(?: refinanc(?:e|ing))?\b/i, '/fha-refinance'],
    [/\bFHA Streamline(?: refinanc(?:e|ing))?\b/i, '/fha-streamline-calculator'],
    [/\bUSDA (?:loans?|mortgages?|eligibility)\b/i, '/loan-programs/usda-loans'],
    [/\bhome(?:owners)? insurance\b/i, '/homeowners-insurance'],
    [/\bDSCR cash[- ]out(?: refinance)?\b/i, '/dscr-cash-out-refinance'],
    [/\bcredit scores? (?:for|to get|needed for) (?:a )?(?:mortgage|home loan)\b|\bmortgage credit scores?\b/i, '/mortgage-basics/credit'],
    [/\bdown payment assistance\b/i, '/down-payment-assistance'],
    [/\bfirst[- ]lien HELOC\b|\bWealth Builder\b/i, '/wealth-builder']
  ];
  var MAX = 3;
  var SKIP = 'a,h1,h2,h3,h4,h5,h6,aside,nav,button,table,figure,figcaption,script,style,label,select,header,footer,[id^="tru-b"],[class*="tru-bnext"],[class*="cta"],[data-tru-cta]';
  function run() {
    var root = document.querySelector('.blog-post-container .default-content') || document.querySelector('.blog-post-container');
    if (!root || root.getAttribute('data-tru-inlinks')) return !!root;
    root.setAttribute('data-tru-inlinks', '1');
    var have = {};
    [].forEach.call(root.querySelectorAll('a[href]'), function (a) {
      try { have[new URL(a.href, location.href).pathname.replace(/\/+$/, '')] = 1; } catch (e) {}
    });
    have[P] = 1;
    var todo = RULES.filter(function (r) { return !have[r[1]]; });
    var added = 0;
    var blocks = root.querySelectorAll('p, li');
    for (var i = 0; i < blocks.length && added < MAX && todo.length; i++) {
      var b = blocks[i];
      if (b.closest(SKIP) || !b.offsetParent) continue;
      var w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT, null), n;
      while ((n = w.nextNode()) && added < MAX && todo.length) {
        if (!n.nodeValue || n.nodeValue.length < 6) continue;
        var par = n.parentElement; if (par && par.closest(SKIP)) continue;
        for (var j = 0; j < todo.length; j++) {
          var m = todo[j][0].exec(n.nodeValue);
          if (!m) continue;
          var after = n.splitText(m.index); after.splitText(m[0].length);
          var a = document.createElement('a'); a.href = todo[j][1]; a.textContent = after.nodeValue;
          a.setAttribute('data-tru-cta', 'blog-inlink');
          after.parentNode.replaceChild(a, after);
          todo.splice(j, 1); added++;
          w.currentNode = a;
          break;
        }
      }
    }
    return true;
  }
  var k = 0;
  (function poll() { var ok = false; try { ok = run(); } catch (e) {} if (!ok && ++k < 20) setTimeout(poll, 400); })();
})();
