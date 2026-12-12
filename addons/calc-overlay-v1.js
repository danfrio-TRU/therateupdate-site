/* TRU CALC OVERLAY v1 (Dec 12, 2026) - keep visitors on therateupdate.com. Every page.
 Dan's rule: a client should never leave the site to use a calculator or tool.
 Any link to one of the TRU calculator apps (*.lovable.app) or a TRU Credit Scores guide
 (creditscoresandmore.com, except the VantageScore partner sign-up) now opens INSIDE the site in a
 full-screen panel: TRU header bar with the tool name and "Back to site", the tool itself, and a
 bottom bar with Book a free call / Apply now / phone. Phone back button and Esc close it.
 Ctrl/Cmd/middle-click still opens a normal new tab. PostHog event: calculator_opened {tool, page}.
*/
!function () {
  if (window.__truCalc) return; window.__truCalc = 1;
  var NAVY = '#103860', GOLD = '#D4A24A';
  var NAMES = {
    'tru-home-buyer': 'Home Buyer Power Calculator', 'truhomebuyerapp': 'Home Buyer Power Calculator',
    'tru-payment-calculator': 'Mortgage Payment Calculator', 'dscrfinder': 'DSCR Loan Calculator',
    'tru-dscr-5-8-units': '5-8 Unit DSCR Program Match', 'mortgage-velocity-lab': 'Wealth Builder Calculator',
    'tru-va': 'VA Home Loan Benefit Guide', 'tru-reverse': 'Reverse Mortgage Calculator',
    'tru-equity-compass': 'Home Equity Options', 'tru-homebuyer-journey': '12-Step Home Buying Journey'
  };
  function toolFor(href) {
    var u; try { u = new URL(href, location.href); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol)) return null;
    var h = u.hostname.replace(/^www\./, '');
    if (/\.lovable\.app$/.test(h)) {
      var key = h.replace(/\.lovable\.app$/, '');
      if (/^(solvit|id-preview)/.test(key)) return null;
      return { url: u.href, name: NAMES[key] || 'Free Calculator', key: key };
    }
    if (h === 'creditscoresandmore.com') {
      if (/vantagescore-mortgage-score-free/.test(u.pathname)) return null; // partner sign-up: keep as is
      return { url: u.href, name: 'TRU Credit Scores Guide', key: 'credit-' + (u.pathname.split('/')[1] || 'home') };
    }
    return null;
  }

  var css = document.createElement('style');
  css.textContent =
    '#tru-calc{position:fixed;inset:0;z-index:2147483000;display:none;flex-direction:column;background:#fff}' +
    '#tru-calc.on{display:flex}' +
    '#tru-calc .tc-top{flex:0 0 auto;display:flex;align-items:center;gap:12px;padding:10px 16px;background:' + NAVY + ';color:#fff;font-family:Roboto,Arial,sans-serif}' +
    '#tru-calc .tc-brand{font-weight:900;letter-spacing:.02em;font-size:15px;white-space:nowrap}' +
    '#tru-calc .tc-brand b{color:' + GOLD + '}' +
    '#tru-calc .tc-name{flex:1;min-width:0;font-size:14px;opacity:.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '#tru-calc .tc-x{background:' + GOLD + ';color:#0b1f3a;border:0;border-radius:999px;padding:8px 16px;font-weight:800;font-size:14px;cursor:pointer;white-space:nowrap}' +
    '#tru-calc iframe{flex:1 1 auto;width:100%;border:0;background:#fff}' +
    '#tru-calc .tc-bot{flex:0 0 auto;display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px;padding:10px 12px;background:#f4f6f9;border-top:1px solid #dde3ea;font-family:Roboto,Arial,sans-serif}' +
    '#tru-calc .tc-bot a{display:inline-block;padding:9px 16px;border-radius:999px;font-weight:800;font-size:14px;text-decoration:none!important}' +
    '#tru-calc .tc-b1{background:' + NAVY + ';color:#fff!important}' +
    '#tru-calc .tc-b2{background:' + GOLD + ';color:#0b1f3a!important}' +
    '#tru-calc .tc-b3{color:' + NAVY + '!important;padding:9px 6px!important}' +
    '#tru-calc .tc-note{width:100%;text-align:center;font-size:11px;color:#5a6676}' +
    '@media(max-width:600px){#tru-calc .tc-name{display:none}#tru-calc .tc-note{display:none}#tru-calc .tc-bot a{padding:8px 12px;font-size:13px}}' +
    'html.tru-calc-open,html.tru-calc-open body{overflow:hidden!important}';
  (document.head || document.documentElement).appendChild(css);

  var box, frame, nameEl, open = false;
  function build() {
    if (box) return;
    box = document.createElement('div'); box.id = 'tru-calc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
    box.innerHTML =
      '<div class="tc-top"><span class="tc-brand">THE RATE <b>UPDATE</b></span><span class="tc-name"></span>' +
      '<button type="button" class="tc-x" data-tru-cta="calc-close">&#8592; Back to site</button></div>' +
      '<iframe title="Calculator" allow="clipboard-write; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe>' +
      '<div class="tc-bot"><a class="tc-b1" href="/book-a-call" data-tru-cta="calc-book">Book a free call</a>' +
      '<a class="tc-b2" href="/apply-now" data-tru-cta="calc-apply">Apply now</a>' +
      '<a class="tc-b3" href="tel:+18447755626" data-tru-cta="calc-phone">(844) 775-5626</a>' +
      '<span class="tc-note">Estimates only, not a loan offer. Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781 | Equal Housing Lender</span></div>';
    document.body.appendChild(box);
    frame = box.querySelector('iframe'); nameEl = box.querySelector('.tc-name');
    box.querySelector('.tc-x').addEventListener('click', function () { if (open) history.back(); });
  }
  function show(t) {
    build();
    nameEl.textContent = t.name;
    frame.setAttribute('title', t.name);
    if (frame.getAttribute('src') !== t.url) frame.setAttribute('src', t.url);
    box.classList.add('on'); document.documentElement.classList.add('tru-calc-open'); open = true;
    try { history.pushState({ truCalc: 1 }, '', location.pathname + location.search + '#calculator'); } catch (e) {}
    try { if (window.posthog && posthog.capture) posthog.capture('calculator_opened', { tool: t.key, page: location.pathname }); } catch (e) {}
  }
  function hide() {
    if (!box) return;
    box.classList.remove('on'); document.documentElement.classList.remove('tru-calc-open'); open = false;
  }
  window.addEventListener('popstate', function () { if (open) hide(); });
  document.addEventListener('keydown', function (e) { if (open && e.key === 'Escape') history.back(); });
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null; if (!a) return;
    if (box && box.contains(a)) return;
    var t = toolFor(a.getAttribute('href')); if (!t) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    show(t);
  }, true);
  if (location.hash === '#calculator') { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }

  // Copy on the calculators page said each one "opens in a new tab"
  var n = 0;
  (function fixCopy() {
    try {
      var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), x;
      while ((x = w.nextNode())) if (/Each calculator opens in a new tab\./.test(x.nodeValue)) x.nodeValue = x.nodeValue.replace('Each calculator opens in a new tab.', 'Each calculator opens right here on The Rate Update.');
    } catch (e) {}
    if (++n < 15) setTimeout(fixCopy, 600);
  })();
}();
