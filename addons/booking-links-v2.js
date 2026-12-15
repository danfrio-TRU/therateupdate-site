/* TRU BOOKING LINKS v2 (Dec 15, 2026) - every page. One consultation calendar for the whole site.
 Dan: every consultation goes to Alan Platt's new OnceHub booking page in the TRU OnceHub account:
   https://oncehub.com/TRUwithAlanPlatt  (booking calendar BKC-X36X1X776W, TRU navy design)
 What this does on every page:
   1. Any link to an old booking page (go.oncehub.com/* - solvitmortgagealan, solvitmortgagedan,
      solvit-reverse-mortgage-dan, therateupdate-danfrio, pbtb-* program pages - and calendly.com) now opens
      the new page in a new tab.
   2. The program "Book a free call" buttons v1 handled (4-choice bars, guides, Wealth Builder, /free-consultation)
      also go to the new page.
   3. Every rewritten link keeps marketing tags so bookings can still be sorted by program and page:
      ?utm_source=therateupdate&utm_medium=website&utm_campaign=<program or general>&utm_content=<page-path>
   4. The old ScheduleOnce calendar embedded in page content (e.g. /book-a-call) is replaced by the new
      OnceHub inline calendar (cdn.oncehub.com/cal/embed.js), so visitors book without leaving the site.
   Links to /book-a-call stay on the site (that page now shows the new calendar).
 Replaces addons/booking-links-v1.js. Undo: point the loader back at tru-site-v105.js.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truBookLinks2) return; window.__truBookLinks2 = true;
  var NEW = 'https://oncehub.com/TRUwithAlanPlatt';
  var CAL = 'BKC-X36X1X776W';
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var MAP = {
    '/wealth-builder': 'wealth-builder', '/free-consultation': 'wealth-builder',
    '/reverse-mortgage': 'reverse-mortgage', '/reverse-mortgage-illinois': 'reverse-mortgage', '/reverse-mortgage-calculator': 'reverse-mortgage',
    '/investors': 'investor-loans', '/dscr-loans': 'investor-loans', '/dscr-5-8-units': 'investor-loans', '/dscr-cash-out-refinance': 'investor-loans',
    '/bank-statement-loans': 'investor-loans', '/no-income-documentation-mortgage': 'investor-loans', '/investment-property-loans': 'investor-loans',
    '/distressed-property-resources-for-agents-investors': 'investor-loans', '/investor-playbook': 'investor-loans', '/dscr-calculator': 'investor-loans',
    '/home-buyers': 'home-buyers', '/first-time-home-buyer': 'home-buyers', '/get-pre-approved': 'home-buyers',
    '/how-to-get-preapproved-for-a-mortgage': 'home-buyers', '/down-payment-assistance': 'home-buyers', '/loan-programs': 'home-buyers',
    '/loan-programs/fha-loans': 'home-buyers', '/loan-programs/va-loans': 'home-buyers', '/loan-programs/usda-loans': 'home-buyers',
    '/loan-programs/jumbo-loans': 'home-buyers', '/loan-programs/conventional-loans': 'home-buyers',
    '/loan-programs/fixed-rate-mortgage': 'home-buyers', '/loan-programs/adjustable-rate-mortgage': 'home-buyers',
    '/renovation-loans': 'home-buyers', '/buy-before-you-sell': 'home-buyers', '/home-purchase': 'home-buyers',
    '/credit-score-to-buy-a-house': 'home-buyers', '/rent-vs-buy-a-home': 'home-buyers', '/diy-mortgage': 'home-buyers',
    '/down-payment-strategies': 'home-buyers', '/no-closing-cost-mortgage': 'home-buyers', '/how-much-house-can-i-afford': 'home-buyers',
    '/homeowners': 'refinance-heloc', '/5-day-heloc': 'refinance-heloc', '/refinance-rates': 'refinance-heloc', '/homeowner-options': 'refinance-heloc',
    '/fha-refinance': 'refinance-heloc', '/va-refinance': 'refinance-heloc', '/home-refinance': 'refinance-heloc', '/mortgage-basics/refinance': 'refinance-heloc',
    '/homeowners-insurance': 'refinance-heloc', '/fha-streamline-calculator': 'refinance-heloc'
  };
  var OLDPROG = { 'pbtb-wealth-builder': 'wealth-builder', 'pbtb-reverse-mortgage': 'reverse-mortgage', 'pbtb-investor-loans': 'investor-loans',
    'pbtb-home-buyers': 'home-buyers', 'pbtb-refinance-heloc': 'refinance-heloc', 'solvit-reverse-mortgage-dan': 'reverse-mortgage' };
  var pageCamp = MAP[P] || (P === '/book-a-call' ? 'book-a-call' : 'general');
  var content = encodeURIComponent(P.slice(1) || 'home');
  function urlFor(camp) {
    return NEW + '?utm_source=therateupdate&utm_medium=website&utm_campaign=' + (camp || pageCamp) + '&utm_content=' + content;
  }
  var OLD = /^https?:\/\/(go\.oncehub\.com|(www\.)?calendly\.com)\//i;
  var OLD_NEWACCT = /^https?:\/\/(www\.)?oncehub\.com\/(?!TRUwithAlanPlatt)/i;
  var SEL = 'a[data-tru-cta^="prog-book"],a[data-tru-cta^="hub-"][data-tru-cta*="-book-"],a[data-tru-cta="wb-run-review"],a[data-tru-cta="wb-run-call"],a[data-tru-cta^="fc-book"],a[data-wb3="book"]';
  function setA(a, camp) {
    var u = urlFor(camp);
    if (a.getAttribute('href') === u) return 0;
    a.setAttribute('href', u); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener');
    a.setAttribute('data-bl', camp || pageCamp);
    return 1;
  }
  function fixLinks() {
    [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var h = a.getAttribute('href') || '';
      if (OLD.test(h) || OLD_NEWACCT.test(h)) {
        var slug = (h.split('?')[0].split('/').pop() || '').toLowerCase();
        setA(a, OLDPROG[slug] || pageCamp);
      }
    });
    if (MAP[P]) {
      [].forEach.call(document.querySelectorAll(SEL), function (a) { setA(a, MAP[P]); });
    }
  }
  var embedded = false;
  function fixEmbed() {
    if (embedded) return;
    var old = document.querySelector('[id^="SOIDIV_"]') ||
      (function () { var f = document.querySelector('iframe[src*="go.oncehub.com"],iframe[id^="SOI_"]'); return f ? (f.closest('[id^="SOIDIV_"]') || f) : null; })();
    if (!old) return;
    embedded = true;
    var box = document.createElement('div');
    box.setAttribute('data-oh-booking-calendar-id', CAL);
    box.setAttribute('data-tru-booking', 'v2');
    box.style.cssText = 'min-width:320px;width:100%;height:760px;';
    old.parentNode.insertBefore(box, old);
    old.parentNode.removeChild(old);
    [].forEach.call(document.querySelectorAll('iframe[id^="SOI_"],iframe[src*="go.oncehub.com"]'), function (f) { if (f.parentNode) f.parentNode.removeChild(f); });
    if (!document.querySelector('script[src*="cdn.oncehub.com/cal/embed.js"]')) {
      var s = document.createElement('script'); s.src = 'https://cdn.oncehub.com/cal/embed.js'; s.async = true;
      document.body.appendChild(s);
    }
  }
  function run() { try { fixLinks(); } catch (e) {} try { fixEmbed(); } catch (e) {} }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  var t = 0; (function poll() { run(); if (++t < 50) setTimeout(poll, 300); })();
  try {
    var mo = new MutationObserver(function () { run(); });
    mo.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(function () { mo.disconnect(); }, 20000);
  } catch (e) {}
})();
