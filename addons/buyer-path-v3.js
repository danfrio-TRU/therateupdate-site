/* TRU BUYER PATH v3 (Dec 12, 2026; v3: payment and DSCR calculator links go to /mortgage-payment-calculator and /dscr-calculator; v2: affordability links go to /how-much-house-can-i-afford) - first-time buyer walkthrough fixes. Every page.
 1) Booking buttons that go to Alan's OnceHub calendars (a[data-bl], set by booking-links-v1) say
    "Talk to our team" / "With Our Team" instead of "Talk to Dan" / "With Dan".
 2) Buy a Home menu: adds "How Much Can I Afford?" (Home Buyer Power Calculator) and "Today's Rates"
    right after "Get Pre-Approved".
 3) Homepage buyer door: adds "How much can I afford?" under "Get pre-approved".
 4) One pre-approval page: "Get pre-approved" links that point at /home-purchase or
    /how-to-get-preapproved-for-a-mortgage now go to /get-pre-approved.
 5) "Credit score needed to buy a house" links that went to creditscoresandmore.com now use the
    on-site page /credit-score-to-buy-a-house (VantageScore check links are unchanged).
 6) /first-time-home-buyer: the Program Matcher (#tru-ftg) moves up, right after the
    "You Probably Need Less Down" block, instead of near the bottom.
*/
!function () {
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var AFF = '/how-much-house-can-i-afford';
  function T(a) { return (a.textContent || '').replace(/\s+/g, ' ').trim(); }
  function H(a) { return (a.getAttribute('href') || '').split('?')[0].replace(/^https?:\/\/(www\.)?therateupdate\.com/, ''); }

  function relabel() {
    [].forEach.call(document.querySelectorAll('a[data-bl]'), function (a) {
      var w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT), t;
      while ((t = w.nextNode())) {
        var v = t.nodeValue,
            n = v.replace(/TALK TO DAN/g, 'TALK TO OUR TEAM').replace(/Talk to Dan\b/g, 'Talk to our team')
                 .replace(/With Dan\b/g, 'With Our Team').replace(/with Dan\b/g, 'with our team');
        if (n !== v) t.nodeValue = n;
      }
    });
  }

  function menu() {
    var pre = [].filter.call(document.querySelectorAll('#navbar-top .dropdown-menu > li > a'), function (a) { return H(a) === '/get-pre-approved'; })[0];
    if (!pre) return false;
    var li = pre.parentElement, ul = li.parentElement;
    if (ul.querySelector('[data-tru-bp]')) return true;
    function mk(text, href, tag, blank) {
      var n = li.cloneNode(true), a = n.querySelector('a');
      a.textContent = text; a.setAttribute('href', href); a.setAttribute('data-tru-bp', '1'); a.setAttribute('data-tru-cta', tag);
      if (blank) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
      return n;
    }
    var a1 = mk('How Much Can I Afford?', AFF, 'nav-buy-afford', false), a2 = mk("Today's Rates", '/todays-rates', 'nav-buy-rates', false);
    ul.insertBefore(a1, li.nextSibling); ul.insertBefore(a2, a1.nextSibling);
    return true;
  }

  function door() {
    if (P !== '/' && P !== '/index') return true;
    var d = document.getElementById('tru-doors'); if (!d) return false;
    if (d.querySelector('[data-tru-cta="home-door-buy-afford"]')) return true;
    var pre = d.querySelector('a[data-tru-cta="home-door-buy-preapproved"]'); if (!pre) return false;
    var li = pre.parentElement, n = li.cloneNode(true), a = n.querySelector('a');
    a.textContent = 'How much can I afford?'; a.setAttribute('href', AFF);
    a.setAttribute('data-tru-cta', 'home-door-buy-afford');
    li.parentNode.insertBefore(n, li.nextSibling);
    return true;
  }

  function links() {
    [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var h = H(a), raw = a.getAttribute('href') || '';
      if ((h === '/home-purchase' || h === '/how-to-get-preapproved-for-a-mortgage') && /^get pre-?approved/i.test(T(a))) a.setAttribute('href', '/get-pre-approved');
      [[/^https?:\/\/(tru-home-buyer|truhomebuyerapp)\.lovable\.app/, AFF], [/^https?:\/\/tru-payment-calculator\.lovable\.app/, '/mortgage-payment-calculator'], [/^https?:\/\/dscrfinder\.lovable\.app/, '/dscr-calculator']].forEach(function (m) {
        if (m[0].test(raw) && P !== m[1]) { a.setAttribute('href', m[1]); a.removeAttribute('target'); a.removeAttribute('rel'); }
      });
      if (/command\.therateupdate\.com\/lo-toolkit/.test(raw) && /TRU Calculators/i.test(T(a))) { a.setAttribute('href', '/mortgage-calculators'); a.removeAttribute('target'); }
      if (P !== '/credit-score-to-buy-a-house' && /creditscoresandmore\.com\/credit-score-needed-to-buy/.test(raw)) {
        a.setAttribute('href', '/credit-score-to-buy-a-house'); a.removeAttribute('target'); a.removeAttribute('rel');
      }
    });
  }

  function matcher() {
    if (P !== '/first-time-home-buyer') return true;
    // Right after the first block of #tru-fthb (down payment by program + credit), before the call CTA.
    var m = document.getElementById('tru-ftg'), f = document.getElementById('tru-fthb'); if (!m || !f || !f.firstElementChild) return false;
    var first = f.firstElementChild === m ? m.nextElementSibling : f.firstElementChild;
    if (first && first.nextElementSibling !== m) f.insertBefore(m, first.nextElementSibling);
    return true;
  }
  // The page's own script moves #tru-ftg out of the H1 row on window load; put it back after that.
  window.addEventListener('load', function () { setTimeout(function () { try { matcher(); } catch (e) {} }, 60); setTimeout(function () { try { matcher(); } catch (e) {} }, 3000); });

  var n = 0;
  (function poll() {
    try { relabel(); } catch (e) {}
    try { menu(); } catch (e) {}
    try { door(); } catch (e) {}
    try { links(); } catch (e) {}
    try { matcher(); } catch (e) {}
    if (++n < 30) setTimeout(poll, 400);
  })();
}();
