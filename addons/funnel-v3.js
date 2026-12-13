/* TRU FUNNEL v3 (Dec 13, 2026; v3 = phone bottom bar on every blog post, booking matched to the post's topic box (buyers / homeowners / investors, else the general book-a-call page); v2 v2 = investor funnel walk: /investors deal doors above the videos, /dscr-5-8-units heading above the banner image, homepage investor card links the DSCR calculator instead of the primary-home no-doc program, phone bar on the Airbnb DSCR post) - Dan: "a first-time buyer comes to the site... easy to understand and to click the options...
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
  var INV = ['/investors', '/dscr-loans', '/dscr-calculator', '/dscr-cash-out-refinance', '/dscr-5-8-units', '/investment-property-loans', '/bank-statement-loans', '/no-income-documentation-mortgage', '/blog/can-you-get-a-dscr-loan-on-an-airbnb-or-short-term-rental', '/blog/dscr-calculator-how-much-rent-does-your-investment-property-need-to-qualify'];
  var aud = BUY.indexOf(P) > -1 ? 'buy' : OWN.indexOf(P) > -1 ? 'own' : INV.indexOf(P) > -1 ? 'inv' : '';
  if (P === '/') { homeInv(); return; }
  var BLOG = /^\/blog\/./.test(P);
  if (!aud && !BLOG) return;
  var BOOKS = { buy: ['pbtb-home-buyers', 'home-buyers'], own: ['pbtb-refinance-heloc', 'refinance-heloc'], inv: ['pbtb-investor-loans', 'investor-loans'] };
  function bookFor(a) {
    var B = BOOKS[a]; if (!B) return '/book-a-call';
    return 'https://go.oncehub.com/' + B[0] + '?utm_source=therateupdate&utm_medium=website&utm_campaign=' + B[1] + '&utm_content=funnel-bar-' + P.slice(1).replace(/\//g, '-');
  }
  function blogAud() {
    var bn = document.getElementById('tru-bnext'), t = bn ? bn.getAttribute('data-topic') : '';
    if (/homebuyer|home-buyer|first-time|buy-in-|down-payment|pre-?approv|afford/.test(P)) return 'buy';
    return { buy: 'buy', inv: 'inv', own: 'own', heloc: 'own', le: 'own' }[t] || '';
  }
  var bookUrl = bookFor(aud);

  var css = (BLOG && !aud ? '' : 'body .section-banner-inner{display:none!important}') +
    '#tru-fbar{display:none}' +
    '@media(max-width:767px){#tru-fbar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:9998;gap:8px;padding:9px 10px calc(9px + env(safe-area-inset-bottom));background:#103860;box-shadow:0 -6px 18px rgba(0,0,0,.18);transform:translateY(110%);transition:transform .25s}' +
    '#tru-fbar.on{transform:none}' +
    '#tru-fbar a{flex:1;text-align:center;padding:12px 8px;border-radius:10px;font:800 15px/1.1 Roboto,-apple-system,Arial,sans-serif;text-decoration:none!important}' +
    '#tru-fbar .b{background:#fff;color:#103860!important}#tru-fbar .a{background:#D4A24A;color:#103860!important}' +
    'body.tru-fbar-pad{padding-bottom:70px!important}}';
  var st = document.createElement('style'); st.id = 'tru-funnel-css'; st.textContent = css; (document.head || document.documentElement).appendChild(st);

  function homeInv() {
    var n2 = 0;
    (function go() {
      var a = [].slice.call(document.querySelectorAll('a[href="/no-income-documentation-mortgage"]')).filter(function (x) {
        var c = x.closest('li') || x.parentElement; return c && c.parentElement && /I invest in real estate/.test((c.parentElement.closest('div') || {}).textContent || '');
      })[0];
      if (!a) { if (++n2 < 25) setTimeout(go, 400); return; }
      a.setAttribute('href', '/dscr-calculator'); a.textContent = 'Check if my rental qualifies (DSCR calculator)'; a.setAttribute('data-tru-cta', 'home-door-inv-dscr-calc');
    })();
  }

  function invOrder() {
    if (P === '/dscr-5-8-units') {
      var h = document.querySelector('section.hero'), img = h && h.previousElementSibling;
      if (!h) return false;
      if (img && img.tagName === 'IMG' && !img.getAttribute('data-tru-fn')) {
        img.setAttribute('data-tru-fn', '1'); img.style.cssText += ';max-height:420px;width:100%;object-fit:cover;margin:18px 0';
        h.parentNode.insertBefore(img, h.nextSibling);
      }
      return true;
    }
    if (P !== '/investors') return true;
    var h1 = document.querySelector('h1'); if (!h1) return false;
    var hub = h1.parentElement, doors = document.getElementById('tru-ip-doors'), vids = document.getElementById('tru-calc-videos'), nav = hub.querySelector(':scope > nav.tru-s4'), stepsH = hub.querySelector(':scope > .tru-s4-h'), lead = hub.querySelector(':scope > p.lead');
    if (hub.getAttribute('data-tru-fn')) return true;
    if (!doors || !vids || !nav) return false;
    var after = lead || h1;
    after.parentNode.insertBefore(doors, after.nextSibling);
    if (stepsH) hub.insertBefore(stepsH, doors.nextSibling);
    hub.insertBefore(nav, (stepsH || doors).nextSibling);
    if (vids.parentNode === hub) hub.insertBefore(vids, nav.nextSibling);
    hub.setAttribute('data-tru-fn', '1');
    return true;
  }

  function hubOrder() {
    if (P !== '/home-buyers') return invOrder();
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
    if (BLOG) { if (!document.getElementById('tru-bnext') && n < 12) return; bookUrl = bookFor(blogAud()); }
    var b = document.createElement('div'); b.id = 'tru-fbar';
    b.innerHTML = '<a class="b" href="' + bookUrl + '"' + (/^https/.test(bookUrl) ? ' target="_blank" rel="noopener"' : '') + ' data-tru-cta="funnel-bar-book">Book a free call</a><a class="a" href="/apply-now" data-tru-cta="funnel-bar-apply">Apply now</a>';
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
    ++n; if ((!ok || !document.getElementById('tru-fbar')) && n < 30) setTimeout(poll, 400);
  })();
})();
