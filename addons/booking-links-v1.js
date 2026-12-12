/* TRU BOOKING LINKS v1 (Dec 12, 2026) - every page. Program-specific booking links + marketing tags.
 Dan: one booking link per program so we know what the person wants; Alan Platt takes all of them for now (more
 specialists get their own OnceHub seats later). Alan's OnceHub booking pages (duplicated Dec 12):
   pbtb-wealth-builder | pbtb-reverse-mortgage | pbtb-investor-loans | pbtb-home-buyers | pbtb-refinance-heloc
 The "Book a free call" buttons in the 4-choice bars (program pages, the 3 guides), the Wealth Builder estimate and
 /free-consultation now go to the matching program link, tagged for marketing:
   ?utm_source=therateupdate&utm_medium=website&utm_campaign=<program>&utm_content=<page-path>
 OnceHub keeps these tracking parameters with each booking, so bookings can be sorted by program and page later.
 Pages not tied to one program keep /book-a-call. Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truBookLinks) return; window.__truBookLinks = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var B = 'https://go.oncehub.com/';
  var PROG = {
    wb: ['pbtb-wealth-builder', 'wealth-builder', 'Free Wealth Builder consultation'],
    rev: ['pbtb-reverse-mortgage', 'reverse-mortgage', 'Free reverse mortgage consultation'],
    inv: ['pbtb-investor-loans', 'investor-loans', 'Free investor loan consultation'],
    buy: ['pbtb-home-buyers', 'home-buyers', 'Free home buyer consultation'],
    own: ['pbtb-refinance-heloc', 'refinance-heloc', 'Free refinance & HELOC consultation']
  };
  var MAP = {
    '/wealth-builder': 'wb', '/free-consultation': 'wb',
    '/reverse-mortgage': 'rev', '/reverse-mortgage-illinois': 'rev', '/reverse-mortgage-calculator': 'rev',
    '/investors': 'inv', '/dscr-loans': 'inv', '/dscr-5-8-units': 'inv', '/dscr-cash-out-refinance': 'inv',
    '/bank-statement-loans': 'inv', '/no-income-documentation-mortgage': 'inv', '/investment-property-loans': 'inv',
    '/distressed-property-resources-for-agents-investors': 'inv', '/investor-playbook': 'inv',
    '/home-buyers': 'buy', '/first-time-home-buyer': 'buy', '/get-pre-approved': 'buy',
    '/how-to-get-preapproved-for-a-mortgage': 'buy', '/down-payment-assistance': 'buy', '/loan-programs': 'buy',
    '/loan-programs/fha-loans': 'buy', '/loan-programs/va-loans': 'buy', '/loan-programs/usda-loans': 'buy',
    '/loan-programs/jumbo-loans': 'buy', '/loan-programs/conventional-loans': 'buy',
    '/loan-programs/fixed-rate-mortgage': 'buy', '/loan-programs/adjustable-rate-mortgage': 'buy',
    '/renovation-loans': 'buy', '/buy-before-you-sell': 'buy', '/home-purchase': 'buy',
    '/credit-score-to-buy-a-house': 'buy', '/rent-vs-buy-a-home': 'buy', '/diy-mortgage': 'buy',
    '/down-payment-strategies': 'buy', '/no-closing-cost-mortgage': 'buy',
    '/homeowners': 'own', '/5-day-heloc': 'own', '/refinance-rates': 'own', '/homeowner-options': 'own',
    '/fha-refinance': 'own', '/va-refinance': 'own', '/home-refinance': 'own', '/mortgage-basics/refinance': 'own',
    '/homeowners-insurance': 'own', '/fha-streamline-calculator': 'own'
  };
  var k = MAP[P]; if (!k) return;
  var pr = PROG[k];
  var url = B + pr[0] + '?utm_source=therateupdate&utm_medium=website&utm_campaign=' + pr[1] + '&utm_content=' + encodeURIComponent(P.slice(1) || 'home');
  var SEL = 'a[data-tru-cta^="prog-book"],a[data-tru-cta^="hub-"][data-tru-cta*="-book-"],a[data-tru-cta="wb-run-review"],a[data-tru-cta="wb-run-call"],a[data-tru-cta^="fc-book"],a[data-wb3="book"]';
  function fix() {
    var n = 0;
    [].forEach.call(document.querySelectorAll(SEL), function (a) {
      if (a.getAttribute('data-bl')) return;
      a.setAttribute('href', url); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener');
      a.setAttribute('data-bl', pr[1]);
      var sp = a.querySelector('span');
      var cta = a.getAttribute('data-tru-cta') || '';
      if (sp && /^(prog-book|hub-)/.test(cta)) sp.textContent = pr[2];
      n++;
    });
    return n;
  }
  var t = 0; (function poll() { try { fix(); } catch (e) {} if (++t < 40) setTimeout(poll, 300); })();
})();
