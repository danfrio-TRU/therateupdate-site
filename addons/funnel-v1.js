/* TRU FUNNEL v1 (Dec 13, 2026) - Dan: "a first-time buyer comes to the site... easy to understand and to click the options...
   to ultimately complete the application or at least schedule a call." Walkthrough fixes:
   1) /home-buyers hub: heading + subtitle back together, then "First time buying?" button, then the 4 next steps
      (Learn / Run my numbers / Book a free call / Apply); the calculator videos move below the steps.
   2) Funnel pages: the decorative 180px skyline banner (.section-banner-inner) is hidden so the H1 and next steps are on the first screen.
   3) Phones: a slim bottom bar on funnel pages - "Book a free call" (Alan's OnceHub page for that audience) + "Apply now" (/apply-now),
      shown after the visitor scrolls past the first screen. PostHog: data-tru-cta funnel-bar-book / funnel-bar-apply.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truFN) return; window.__truFN = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var BUY = ['/home-buyers', '/first-time-home-buyer', '/how-much-house-can-i-afford', '/get-pre-approved', '/how-to-get-preapproved-for-a-mortgage', '/down-payment-assistance', '/down-payment-strategies', '/credit-score-to-buy-a-house', '/mortgage-basics/credit', '/loan-process', '/home-buying-journey', '/mortgage-payment-calculator', '/loan-programs/fha-loans', '/loan-programs/va-loans', '/loan-programs/conventional-loans', '/loan-programs/usda-loans', '/rent-vs-buy-a-home', '/changing-jobs-while-buying-a-house', '/down-payment-gift-and-bank-statements', '/buy-before-you-sell'];
  var OWN = ['/homeowners', '/refinance-rates', '/cash-out-refinance', '/heloc', '/homeowner-options', '/mortgage-basics/refinance', '/fha-refinance', '/va-refinance', '/5-day-heloc'];
  var INV = ['/investors', '/dscr-loans', '/dscr-calculator', '/dscr-cash-out-refinance', '/dscr-5-8-units', '/investment-property-loans', '/bank-statement-loans', '/no-income-documentation-mortgage'];
  var aud = BUY.indexOf(P) > -1 ? 'buy' : OWN.indexOf(P) > -1 ? 'own' : INV.indexOf(P) > -1 ? 'inv' : '';
  if (!aud) return;
  var BOOK = { buy: ['pbtb-home-buyers', 'home-buyers'], own: ['pbtb-refinance-heloc', 'refinance-heloc'], inv: ['pbtb-investor-loans', 'investor-loans'] }[aud];
  var bookUrl = 'https://go.oncehub.com/' + BOOK[0] + '?utm_source=therateupdate&utm_medium=website&utm_campaign=' + BOOK[1] + '&utm_content=funnel-bar-' + P.slice(1).replace(/\//g, '-');

  var css = 'body .section-banner-inner{display:none!important}' +
    '#tru-fbar{display:none}' +
    '@media(max-width:767px){#tru-fbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:9998;gap:8px;padding:9px 10px calc(9px + env(safe-area-inset-bottom));background:#103860;box-shadow:0 -6px 18px rgba(0,0,0,.18);transform:translateY(110%);transition:transform .25s}' +
    '#tru-fbar.on{transform:none}' +
    '#tru-fbar a{flex:1;text-align:center;padding:12px 8px;border-radius:10px;font:800 15px/1.1 Roboto,-apple-system,Arial,sans-serif;text-decoration:none!important}' +
    '#tru-fbar .b{background:#fff;color:#103860!important}#tru-fbar .a{background:#D4A24A;color:#103860!important}' +
    'body.tru-fbar-pad{padding-bottom:70px!important}}';
  var st = document.createElement('style'); st.id = 'tru-funnel-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  function hubOrder() {
    if (P !== '/home-buyers') return true;
    var h1 = document.querySelector('h1'); if (!h1) return false;
    var hub = h1.parentElement, lead = hub.querySelector(':scope > p.lead'), nav = hub.querySelector(':scope > nav.tru-s4');
    var vids = document.getElementById('tru-calc-videos'), pill = document.getElementById('tru-fthb-pill'), stepsH = hub.querySelector(':scope > .tru-s4-h');
    if (hub.getAttribute('data-tru-fn')) return true;
    if (!lead || !nav || !vids || !pill) return false;
    if (h1.nextElementSibling !== lead) h1.parentNode.insertBefore(lead, h1.nextSibling);
    if (pill) lead.parentNode.insertBefore(pill, lead.nextSibling);
    var after = pill || lead;
    if (stepsH) after.parentNode.insertBefore(stepsH, after.nextSibling);
    nav.parentNode.insertBefore(nav, (stepsH || after).nextSibling);
    if (vids && vids.parentNode === hub) nav.parentNode.insertBefore(vids, nav.nextSibling);
    hub.setAttribute('data-tru-fn', '1');
    return true;
  }

  function bar() {
    if (document.getElementById('tru-fbar') || !document.body) return;
    var b = document.createElement('div'); b.id = 'tru-fbar';
    b.innerHTML = '<a class="b" href="' + bookUrl + '" target="_blank" rel="noopener" data-tru-cta="funnel-bar-book">Book a free call</a><a class="a" href="/apply-now" data-tru-cta="funnel-bar-apply">Apply now</a>';
    document.body.appendChild(b); document.body.classList.add('tru-fbar-pad');
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return; tick = true;
      requestAnimationFrame(function () { tick = false; b.classList.toggle('on', (window.pageYOffset || 0) > window.innerHeight * 0.7); });
    }, { passive: true });
  }

  var n = 0;
  (function poll() {
    var ok = true;
    try { ok = hubOrder(); } catch (e) {}
    try { bar(); } catch (e) {}
    if (!ok && ++n < 30) setTimeout(poll, 400);
  })();
})();
