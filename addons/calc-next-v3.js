/* TRU CALC NEXT STEP v3 (Dec 13, 2026; v3: Wealth Builder payoff calculator gets the box right under it - PostHog showed visitors using it but only 2 applied/booked; v2: v2: affordability calculator gets the same box - its in-results apply/book buttons hide, the 12-step video link stays) - Dan: "I run my numbers and like them... what next? I want to apply or schedule a
   one-on-one consultation. We need this CTA on every page that makes sense."
   Puts one "Like your numbers? Here's your next step" box right under each calculator that doesn't already end with
   both an apply button and a booking button: Apply now (/apply-now) + Schedule a free one-on-one (the OnceHub page
   for that audience) + the phone line. Calculators that already have both (affordability, cash-out, refinance
   break-even, Wealth Builder) are left alone. PostHog: data-tru-cta calc-next-apply-<page> / calc-next-book-<page>.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truCN) return; window.__truCN = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var CFG = {
    '/first-time-home-buyer': { sel: ['#tru-ftg'], aud: 'buy', h: 'Like what you see? Take the next step.' },
    '/mortgage-payment-calculator': { sel: ['#tru-cp'], aud: 'buy' },
    '/dscr-calculator': { sel: ['#tru-cp'], aud: 'inv', h: 'Does the rental qualify? Take the next step.' },
    '/how-much-house-can-i-afford': { sel: ['#tru-af'], aud: 'buy' },
    '/rent-vs-buy-a-home': { sel: ['#tru-rvb-tool'], aud: 'buy', h: 'Leaning toward buying? Take the next step.' },
    '/reverse-mortgage-calculator': { sel: ['#tru-rmc'], aud: 'rev' },
    '/fha-streamline-calculator': { sel: ['#tru-fsg', '#tru-fsl'], aud: 'own' },
    '/cash-out-refinance': { sel: ['#tru-hp-page'], aud: 'own' },
    '/mortgage-basics/refinance': { sel: ['#tru-rq'], aud: 'own' },
    '/wealth-builder': { sel: ['#wb3-run'], aud: 'own', h: 'Like your payoff numbers? Take the next step.' }
  };
  var c = CFG[P]; if (!c) return;
  var BOOK = { buy: ['pbtb-home-buyers', 'home-buyers'], own: ['pbtb-refinance-heloc', 'refinance-heloc'], inv: ['pbtb-investor-loans', 'investor-loans'], rev: ['pbtb-reverse-mortgage', 'reverse-mortgage'] }[c.aud];
  var slug = P.slice(1).replace(/\//g, '-');
  var book = 'https://go.oncehub.com/' + BOOK[0] + '?utm_source=therateupdate&utm_medium=website&utm_campaign=' + BOOK[1] + '&utm_content=calc-next-' + slug;
  var SUB = {
    buy: 'Get pre-approved with one application and one credit pull while we compare 30+ lenders for you. Or talk it through first, free and with no obligation.',
    own: 'One application, one credit pull, 30+ lenders compared for your refinance or home equity line. Or talk it through first, free and with no obligation.',
    inv: 'One application and we shop DSCR, bank statement and investor programs across 30+ lenders. Or talk the deal through first, free.',
    rev: 'Reverse mortgages start with a conversation. Book a free one-on-one to review your numbers, or start your application when you are ready.'
  }[c.aud];

  var css = '#tru-cnext{max-width:1040px;margin:22px auto 30px;padding:22px 24px;background:#103860;border-radius:16px;border-left:6px solid #D4A24A;color:#fff;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;box-shadow:0 10px 26px rgba(16,56,96,.18);text-align:left}' +
    '#tru-cnext *{box-sizing:border-box;font-family:inherit!important}' +
    '#tru-cnext .k{font-size:12px;font-weight:900;letter-spacing:.12em;color:#D4A24A;margin:0 0 6px}' +
    '#tru-cnext h2{font-size:26px!important;line-height:1.2!important;font-weight:900!important;color:#fff!important;margin:0 0 8px!important}' +
    '#tru-cnext h2::before,#tru-cnext h2::after{display:none!important;content:none!important}#tru-cnext h2{padding:0!important;border:0!important}' +
    '#tru-cnext p{font-size:16px;line-height:1.55;color:#d9e4f2;margin:0 0 16px}' +
    '#tru-cnext .b{display:flex;flex-wrap:wrap;gap:12px;align-items:center}' +
    '#tru-cnext .b a{display:inline-flex;flex-direction:column;justify-content:center;min-width:230px;padding:14px 20px;border-radius:12px;text-decoration:none!important;font-weight:900;font-size:17px;line-height:1.2;text-align:center}' +
    '#tru-cnext .b a small{display:block;font-weight:600;font-size:12.5px;margin-top:3px;opacity:.85}' +
    '#tru-cnext .ap{background:#D4A24A;color:#103860!important}#tru-cnext .bk{background:#fff;color:#103860!important}' +
    '#tru-cnext .ph{color:#fff!important;font-weight:700;font-size:15px;text-decoration:none!important;margin-left:4px}' +
    '#tru-cnext .f{font-size:12px;color:#aebfd6;margin:14px 0 0}' +
    '#tru-af .ctas .c1,#tru-af .ctas .c3{display:none!important}' +
    '@media(max-width:640px){#tru-cnext{padding:18px 16px;margin:18px 10px 26px}#tru-cnext h2{font-size:22px!important}#tru-cnext .b a{width:100%;min-width:0}}';

  function build() {
    var d = document.createElement('section'); d.id = 'tru-cnext'; d.setAttribute('aria-label', 'Your next step');
    d.innerHTML = '<p class="k">YOUR NEXT STEP</p><h2>' + (c.h || 'Like your numbers? Take the next step.') + '</h2><p>' + SUB + '</p>' +
      '<div class="b"><a class="ap" href="/apply-now" data-tru-cta="calc-next-apply-' + slug + '">Apply now<small>One application, one credit pull</small></a>' +
      '<a class="bk" href="' + book + '" target="_blank" rel="noopener" data-tru-cta="calc-next-book-' + slug + '">Schedule a free one-on-one<small>Talk to our team, no obligation</small></a>' +
      '<a class="ph" href="tel:+18447755626" data-tru-cta="calc-next-call-' + slug + '">or call (844) 775-5626</a></div>' +
      '<p class="f">Estimates only, not a loan approval or commitment to lend. Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781 | Equal Housing Lender</p>';
    return d;
  }
  function hasBoth(r) {
    var h = [].map.call(r.querySelectorAll('a[href]'), function (a) { return a.getAttribute('href'); });
    return h.some(function (x) { return /apply-now/.test(x); }) && h.some(function (x) { return /oncehub|book-a-call/.test(x); });
  }
  var n = 0;
  (function go() {
    if (document.getElementById('tru-cnext')) return;
    var roots = c.sel.map(function (s) { return document.querySelector(s); }).filter(Boolean);
    if (!roots.length) { if (++n < 40) setTimeout(go, 400); return; }
    // Tools that already end with apply + booking (after results) are left alone.
    if (P !== '/how-much-house-can-i-afford' && roots.some(hasBoth)) return;
    if (P === '/cash-out-refinance' || P === '/mortgage-basics/refinance') return;
    if (!document.getElementById('tru-cnext-css')) { var st = document.createElement('style'); st.id = 'tru-cnext-css'; st.textContent = css; document.head.appendChild(st); }
    var last = roots[roots.length - 1];
    if (P === '/how-much-house-can-i-afford') {
      // Put the box right under the two calculator columns, not under the whole page block.
      var a = document.getElementById('af-inc'), o = document.getElementById('af-out');
      if (!a || !o) { if (++n < 40) setTimeout(go, 400); return; }
      var g = o; while (g.parentElement && !g.parentElement.contains(a)) g = g.parentElement;
      last = g.parentElement || last;
    }
    last.parentNode.insertBefore(build(), last.nextSibling);
    if (P === '/how-much-house-can-i-afford') {
      var ren = function () { [].forEach.call(document.querySelectorAll('#tru-af p.step'), function (p) { if (/YOUR NEXT STEP/i.test(p.textContent)) p.textContent = 'WATCH FIRST'; }); };
      ren(); new MutationObserver(ren).observe(document.getElementById('af-out'), { childList: true, subtree: true });
    }
  })();
})();
