/* TRU EQUITY HUB v2 (Dec 30, 2026; v2 fixes three things seen on the live page with v1: the refi pair is built after
 the hub, so it is now hidden by a page rule; the "For Homeowners" intro is found by its text; the old "Six options"
 body (a paragraph and a card grid that are not yet folded when the hub builds) is hidden down to the next H2;
 and the Wealth Builder documentary card (#tru-wbc) is moved right under the "Which one fits you?" cards.)
 v1 (Dec 30, 2026) - /homeowner-options becomes the "Use My Home Equity" hub (hub 4 of the
 8 situation hubs in Dan's site plan). Copy approved by Dan Dec 30, 2026 (doc "Home Equity Hub Page Draft").
 - Title, meta description, og:title and H1 now lead with home equity options (the page keeps its
   "Cash-Out Refinance vs HELOC" calculator, table and FAQ, so those searches still land here).
 - Under the H1: subline, 30-second answer and four "Which one fits you?" cards that jump to their section.
   The old two-card refi pair (#tru-refi-pair) and the "For Homeowners" intro are hidden (the cards replace them).
   The top block sits as the first child of #tru-homeowner, because the dense-mode header script hides the other
   siblings of #tru-homeowner on this page. Both new blocks carry "tru-fb tru-open" so fold-v5 leaves their
   headings open (it skips headings inside .tru-fb).
 - The folded "Six options" section is replaced by six open product sections in Dan's homeowner order:
   Wealth Builder, rate-and-term, cash-out, second-lien HELOC (+ 5-Day HELOC / HELOC Express), home equity loan,
   special situations. Then a four-way comparison table, three on-site tools and a call-to-action block.
 - Apply buttons: Wealth Builder / HELOC / home equity loan use /apply-now (app-ctas routes this page to Chris);
   refinance sections use /loan-officer/dan-frio/apply-now (app-ctas opens Dan's application).
 - Five new questions are added to the existing "Home Equity Questions" FAQ and to its FAQPage schema.
 - No lender names, no quoted rates. data-tru-cta eqh-*; PostHog event equity_hub_click {cta}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/homeowner-options') return;
  if (window.__truEqh2) return; window.__truEqh2 = 1;

  var TITLE = 'Home Equity Options: HELOC, Cash-Out & Wealth Builder';
  var DESC = 'Compare every way to use your home equity: first-lien HELOC, second-lien HELOC, home equity loan and cash-out refinance. One application, 30+ lenders.';
  var H1 = 'Use Your Home Equity Without Giving Up Your Low Rate';
  var APPLY = '/apply-now', APPLY_DAN = '/loan-officer/dan-frio/apply-now';

  function meta() {
    document.title = TITLE + ' | The Rate Update';
    var pairs = [['name', 'description', DESC], ['property', 'og:title', TITLE], ['property', 'og:description', DESC], ['name', 'twitter:title', TITLE]];
    pairs.forEach(function (p) {
      var m = document.querySelector('meta[' + p[0] + '="' + p[1] + '"]');
      if (!m) { m = document.createElement('meta'); m.setAttribute(p[0], p[1]); document.head.appendChild(m); }
      m.setAttribute('content', p[2]);
    });
  }

  var CSS = '' +
    '.eqh{font-family:inherit;color:#33475b}' +
    '.eqh h2{color:#103860;font-size:26px;line-height:1.25;margin:34px 0 12px;font-weight:700}' +
    '.eqh h3{color:#103860;font-size:21px;line-height:1.3;margin:0 0 10px;font-weight:700}' +
    '.eqh p{font-size:16.5px;line-height:1.6;margin:0 0 12px}' +
    '.eqh-sub{font-size:18px!important;color:#103860;font-weight:600;margin:-6px 0 16px!important}' +
    '.eqh-ans{background:#f4f8fc;border-left:5px solid #D4A24A;border-radius:10px;padding:16px 18px;margin:0 0 18px}' +
    '.eqh-ans b.k{display:block;font-size:12px;letter-spacing:.08em;color:#D4A24A;margin-bottom:6px}' +
    '.eqh-ch{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0 0 22px}' +
    '.eqh-ch a{display:block;background:#fff;border:1px solid #cfe0f2;border-radius:12px;padding:14px 16px;text-decoration:none!important;color:#33475b;box-shadow:0 2px 6px rgba(16,56,96,.06);transition:border-color .15s,transform .15s}' +
    '.eqh-ch a:hover{border-color:#D4A24A;transform:translateY(-1px)}' +
    '.eqh-ch .t{display:block;color:#103860;font-weight:700;font-size:17px;margin-bottom:4px}' +
    '.eqh-ch .d{display:block;font-size:14.5px;line-height:1.45}' +
    '.eqh-ch .g{display:inline-block;margin-top:8px;color:#103860;font-weight:700;font-size:14px;border-bottom:2px solid #D4A24A}' +
    '.eqh-sec{background:#fff;border:1px solid #cfe0f2;border-radius:14px;padding:20px 20px 16px;margin:0 0 16px;scroll-margin-top:110px}' +
    '.eqh-sec .n{display:inline-block;background:#103860;color:#fff;border-radius:50%;width:28px;height:28px;line-height:28px;text-align:center;font-size:14px;font-weight:700;margin-right:8px;vertical-align:2px}' +
    '.eqh-sec ul{margin:0 0 12px 20px;padding:0}.eqh-sec li{font-size:16px;line-height:1.55;margin:0 0 4px}' +
    '.eqh-note{background:#fff8ea;border-radius:8px;padding:10px 12px;font-size:15px!important}' +
    '.eqh-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}' +
    '.eqh-btns a{display:inline-block;padding:11px 18px;border-radius:8px;font-weight:700;font-size:15px;text-decoration:none!important}' +
    '.eqh-btns a.b1{background:#D4A24A;color:#103860!important}.eqh-btns a.b2{background:#103860;color:#fff!important}' +
    '.eqh-btns a.b3{background:#fff;color:#103860!important;border:2px solid #103860}' +
    '.eqh-wb{border:2px solid #D4A24A;box-shadow:0 4px 14px rgba(212,162,74,.18)}' +
    '.eqh-wb .tag{display:inline-block;background:#D4A24A;color:#103860;font-size:12px;font-weight:700;letter-spacing:.06em;border-radius:20px;padding:3px 10px;margin-bottom:8px}' +
    '.eqh-tw{overflow-x:auto;margin:0 0 18px;border:1px solid #cfe0f2;border-radius:12px}' +
    '.eqh-t{width:100%;border-collapse:collapse;min-width:640px;font-size:14.5px}' +
    '.eqh-t th,.eqh-t td{padding:10px 12px;border-bottom:1px solid #e3ecf6;text-align:left;vertical-align:top}' +
    '.eqh-t thead th{background:#103860;color:#fff;font-weight:700}.eqh-t thead th.wb{background:#D4A24A;color:#103860}' +
    '.eqh-t tbody th{color:#103860;font-weight:700;background:#f4f8fc;white-space:nowrap}' +
    '.eqh-tools{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:0 0 18px}' +
    '.eqh-tools a{display:block;background:#103860;color:#fff!important;border-radius:12px;padding:14px;text-decoration:none!important}' +
    '.eqh-tools .t{display:block;font-weight:700;font-size:16px;margin-bottom:4px;color:#fff}.eqh-tools .d{display:block;font-size:14px;line-height:1.4;color:#cfe0f2}' +
    '.eqh-tools .g{display:block;margin-top:8px;color:#D4A24A;font-weight:700;font-size:14px}' +
    '.eqh-cta{background:#103860;color:#fff;border-radius:14px;padding:22px 20px;margin:0 0 24px}' +
    '.eqh-cta p{color:#fff;font-size:17px}.eqh-cta h2{color:#fff;margin-top:0}' +
    '.eqh-hide,#tru-refi-pair.eqh-hide,#tru-homeowner .eqh-hide,html body #tru-refi-pair{display:none!important}' +
    '@media(max-width:640px){.eqh-ch,.eqh-tools{grid-template-columns:1fr}.eqh h2{font-size:22px}.eqh-sec{padding:16px 14px 12px}}';

  function hide(el) { if (el) { el.classList.add('eqh-hide'); el.style.setProperty('display', 'none', 'important'); } }

  function btn(cls, href, cta, text) {
    return '<a class="' + cls + '" href="' + href + '" data-tru-cta="eqh-' + cta + '">' + text + '</a>';
  }

  var TOP = '' +
    '<p class="eqh-sub">One application. One credit pull. 30+ lenders compete to find the right way to put your equity to work.</p>' +
    '<div class="eqh-ans"><b class="k">THE 30-SECOND ANSWER</b>' +
    '<p style="margin:0">You can tap your equity four ways: a first-lien HELOC (the Wealth Builder), a second-lien HELOC, a fixed home equity loan, or a cash-out refinance. If your current rate is low, a second lien usually keeps it. If your rate is high or you carry other debt, the Wealth Builder or a refinance can lower what you pay overall. Most homeowners need around 640 to 700 credit and at least 10% to 20% equity left after the new loan.</p></div>' +
    '<h2 style="margin-top:6px">Which one fits you?</h2>' +
    '<div class="eqh-ch">' +
    '<a href="#eqh-wb" data-tru-cta="eqh-card-wb"><span class="t">Wealth Builder (first-lien HELOC)</span><span class="d">You want to pay off your home in under 10 years and your paycheck lands in one account.</span><span class="g">See How It Works &darr;</span></a>' +
    '<a href="#eqh-heloc" data-tru-cta="eqh-card-heloc"><span class="t">Keep my rate, add a line</span><span class="d">Your first mortgage rate is low and you want cash for a project, debts or a safety net.</span><span class="g">Compare HELOCs &darr;</span></a>' +
    '<a href="#eqh-hel" data-tru-cta="eqh-card-hel"><span class="t">One fixed payment</span><span class="d">You want a lump sum with a set rate and payment, not a revolving line.</span><span class="g">Home Equity Loan &darr;</span></a>' +
    '<a href="#eqh-refi" data-tru-cta="eqh-card-refi"><span class="t">Refinance everything</span><span class="d">Your rate is higher than today\'s, or you want to roll debts into one new mortgage.</span><span class="g">Refinance Options &darr;</span></a>' +
    '</div>';

  var SECTIONS = '' +
    '<h2>Every way to use your home equity</h2>' +
    '<div class="eqh-sec eqh-wb" id="eqh-wb"><span class="tag">#1 FOR PAYING OFF YOUR HOME</span>' +
    '<h3><span class="n">1</span>The Wealth Builder: a first-lien HELOC that pays down your home faster</h3>' +
    '<p>The Wealth Builder replaces your mortgage with one line of credit. Your paycheck goes into the line, which lowers the balance and the interest right away; bills come out as you need them. Pay off credit cards and car loans inside the line, then send the money you free up to the balance. Many homeowners can be debt-free in under 10 years.</p>' +
    '<ul><li>Credit around 700 or higher</li><li>Borrow up to 80% to 90% of your home\'s value</li><li>Sweep feature links your accounts so every spare dollar works against the balance</li><li>The rate is variable, tied to the prime rate</li></ul>' +
    '<p class="eqh-note">Illinois homeowners: the Wealth Builder is not offered in every state. Ask about our second-lien HELOC, HELOC Express and 5-Day HELOC instead.</p>' +
    '<div class="eqh-btns">' + btn('b1', '/wealth-builder', 'wb-run', 'Run My Wealth Builder Numbers') + btn('b3', '/book-a-call', 'wb-book', 'Book a Free Call') + '</div></div>' +

    '<div class="eqh-sec" id="eqh-refi"><h3><span class="n">2</span>Rate-and-term refinance: lower your rate or lock it in</h3>' +
    '<p>Refinance into a lower rate, swap an adjustable rate for a fixed one, shorten your term, or drop mortgage insurance. No cash comes out. It makes sense when your savings pay back the closing costs within a few years.</p>' +
    '<ul><li>Conventional, FHA, VA and USDA streamline options</li><li>Credit from about 580 (FHA) or 620 (conventional)</li><li>Not ready yet? Set a free Rate Watch alert and we\'ll tell you when your target rate is available</li></ul>' +
    '<div class="eqh-btns">' + btn('b2', '/mortgage-basics/refinance', 'refi-breakeven', 'Run the Break-Even Math') + btn('b3', '/rate-watch', 'refi-ratewatch', 'Set My Rate Alert') + '</div></div>' +

    '<div class="eqh-sec" id="eqh-cashout"><h3><span class="n">3</span>Cash-out refinance: one new mortgage with cash back</h3>' +
    '<p>A cash-out refinance replaces your mortgage with a larger one and pays you the difference. It works best when today\'s rate is close to or below your current rate, or when you want to roll high-interest debt into one payment.</p>' +
    '<ul><li>Conventional and FHA: up to 80% of your home\'s value</li><li>VA: up to 90%, and up to 100% with some programs</li><li>Investment properties: available through DSCR and bank statement programs</li></ul>' +
    '<p>Already have a Loan Estimate from another lender? Send it for a free TRU Test review.</p>' +
    '<div class="eqh-btns">' + btn('b1', APPLY_DAN, 'cashout-apply', 'Apply Now') + btn('b3', '/loan-estimate-review', 'cashout-le', 'Free Loan Estimate Review') + '</div></div>' +

    '<div class="eqh-sec" id="eqh-heloc"><h3><span class="n">4</span>Second-lien HELOC: keep your low rate and add a credit line</h3>' +
    '<p>A HELOC sits behind your current mortgage, so your low first-mortgage rate stays untouched. Draw what you need, pay interest only on what you use, and draw again as you pay it down.</p>' +
    '<ul><li>Credit from about 640 to 680, depending on the program</li><li>Combined borrowing up to 85% to 90% of your home\'s value</li><li>Lines commonly up to $500,000; larger lines for strong credit and high-value homes</li><li>Self-employed? Bank statement HELOCs qualify you on deposits instead of tax returns</li></ul>' +
    '<p><b>Faster options:</b> The 5-Day HELOC handles the whole application online and can fund in about five days. HELOC Express offers a quick close for straightforward files.</p>' +
    '<div class="eqh-btns">' + btn('b1', 'https://heloc.therateupdate.com/find-my-options', 'heloc-find', 'Compare HELOCs') + btn('b2', '/5-day-heloc', 'heloc-5day', '5-Day HELOC') + btn('b3', APPLY, 'heloc-apply', 'Apply Now') + '</div></div>' +

    '<div class="eqh-sec" id="eqh-hel"><h3><span class="n">5</span>Home equity loan: a lump sum with a fixed payment</h3>' +
    '<p>A home equity loan is a fixed-rate second mortgage. You get the full amount at closing and repay it with the same payment every month. It suits a one-time cost such as a roof, an addition or paying off a specific debt.</p>' +
    '<ul><li>Credit from about 640 to 680</li><li>Combined borrowing up to about 85% to 90% of your home\'s value</li><li>Fixed rate and a set payoff date</li></ul>' +
    '<div class="eqh-btns">' + btn('b1', APPLY, 'hel-apply', 'Apply Now') + btn('b3', '/book-a-call', 'hel-book', 'Book a Free Call') + '</div></div>' +

    '<div class="eqh-sec" id="eqh-special"><h3><span class="n">6</span>Special situations</h3>' +
    '<ul><li><b>Age 62 or older:</b> a HELOC for seniors or a reverse mortgage can give you access to equity with no required monthly payment on the reverse side. See our <a href="/reverse-mortgage" data-tru-cta="eqh-sp-rm">reverse mortgage guide</a> and <a href="/reverse-mortgage-calculator" data-tru-cta="eqh-sp-rmc">calculator</a>.</li>' +
    '<li><b>Planning a renovation:</b> compare a HELOC with <a href="/renovation-loans" data-tru-cta="eqh-sp-reno">renovation loans</a> that lend on the home\'s after-repair value.</li>' +
    '<li><b>High property taxes eating into your budget:</b> see <a href="/property-tax-savings" data-tru-cta="eqh-sp-ptax">Lower My Property Tax</a>.</li></ul></div>' +

    '<h2>Compare your options side by side</h2>' +
    '<div class="eqh-tw"><table class="eqh-t"><thead><tr><th></th><th class="wb">Wealth Builder</th><th>Second-lien HELOC</th><th>Home equity loan</th><th>Cash-out refinance</th></tr></thead><tbody>' +
    '<tr><th>Keeps your current mortgage</th><td>No, replaces it</td><td>Yes</td><td>Yes</td><td>No, replaces it</td></tr>' +
    '<tr><th>How you get the money</th><td>Revolving line</td><td>Revolving line</td><td>Lump sum</td><td>Lump sum</td></tr>' +
    '<tr><th>Rate type</th><td>Variable (prime-based)</td><td>Variable</td><td>Fixed</td><td>Fixed or adjustable</td></tr>' +
    '<tr><th>Typical credit</th><td>Around 700+</td><td>About 640 to 680+</td><td>About 640 to 680+</td><td>About 580 to 620+</td></tr>' +
    '<tr><th>Borrow up to</th><td>80% to 90% of value</td><td>85% to 90% combined</td><td>About 85% to 90% combined</td><td>80% (VA up to 90% to 100%)</td></tr>' +
    '<tr><th>Best for</th><td>Paying off your home faster</td><td>Keeping a low first rate</td><td>One-time costs, fixed payment</td><td>A rate you can improve, or debt consolidation</td></tr>' +
    '</tbody></table></div>' +

    '<h2>Run your numbers</h2>' +
    '<div class="eqh-tools">' +
    '<a href="/wealth-builder" data-tru-cta="eqh-tool-wb"><span class="t">Wealth Builder calculator</span><span class="d">See your payoff date and interest saved.</span><span class="g">Run it &rarr;</span></a>' +
    '<a href="https://heloc.therateupdate.com/find-my-options" data-tru-cta="eqh-tool-heloc"><span class="t">HELOC finder</span><span class="d">See which HELOCs you may qualify for.</span><span class="g">Find my options &rarr;</span></a>' +
    '<a href="/mortgage-basics/refinance" data-tru-cta="eqh-tool-refi"><span class="t">Refinance break-even</span><span class="d">Find the month your refinance pays for itself.</span><span class="g">Run it &rarr;</span></a>' +
    '</div>' +

    '<div class="eqh-cta"><h2>Not sure which one fits?</h2>' +
    '<p>Tell us what you want the money for. We\'ll compare 30+ lenders and show you the best option side by side, with one application and one credit pull.</p>' +
    '<div class="eqh-btns">' + btn('b1', APPLY, 'cta-apply', 'Apply Now') + btn('b3', '/book-a-call', 'cta-book', 'Book a Free Call') + btn('b3', 'tel:+18447755626', 'cta-call', 'Call 844-775-LOAN') + '</div></div>';

  var FAQ = [
    ['What is the best way to use my home equity?', 'It depends on your current rate and what the money is for. If your first mortgage rate is low, a second-lien HELOC or home equity loan keeps it. If your rate is high or you carry other debt, a Wealth Builder or cash-out refinance can lower your total cost.'],
    ['What is a first-lien HELOC?', 'It is a HELOC that replaces your mortgage instead of sitting behind it. Your income goes into the line to cut the balance daily, which is how the Wealth Builder pays homes off faster.'],
    ['What credit score do I need to use my home equity?', 'Most HELOCs and home equity loans start around 640 to 680. The Wealth Builder looks for about 700. FHA cash-out refinancing can go lower.'],
    ['Will a HELOC raise my mortgage rate?', 'No. A second-lien HELOC is a separate loan, so your first mortgage rate and payment stay the same.'],
    ['Can I get a HELOC if I am self-employed?', 'Yes. Bank statement HELOCs qualify you on 12 to 24 months of deposits instead of tax returns.']
  ];

  function track(e) {
    var a = e.target.closest && e.target.closest('a[data-tru-cta^="eqh-"]');
    if (!a) return;
    try { if (window.posthog && posthog.capture) posthog.capture('equity_hub_click', { cta: a.getAttribute('data-tru-cta') }); } catch (x) {}
  }

  function addFaq() {
    var hs = document.querySelectorAll('#tru-ho h2');
    var h = null; for (var i = 0; i < hs.length; i++) if (/Home Equity Questions/i.test(hs[i].textContent)) h = hs[i];
    var box = h && h.nextElementSibling && (h.nextElementSibling.querySelector('details') || {}).parentNode;
    if (box && !box.querySelector('[data-eqh]')) {
      FAQ.forEach(function (q) {
        var d = document.createElement('details'); d.setAttribute('data-eqh', '1');
        d.innerHTML = '<summary>' + q[0] + '</summary><div>' + q[1] + '</div>';
        box.appendChild(d);
      });
    }
    var s = [].filter.call(document.querySelectorAll('script[type="application/ld+json"]'), function (x) { return /FAQPage/.test(x.textContent); })[0];
    try {
      var j = s ? JSON.parse(s.textContent) : { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [] };
      var have = {}; (j.mainEntity || []).forEach(function (q) { have[q.name] = 1; });
      FAQ.forEach(function (q) { if (!have[q[0]]) j.mainEntity.push({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } }); });
      if (!s) { s = document.createElement('script'); s.type = 'application/ld+json'; document.head.appendChild(s); }
      s.textContent = JSON.stringify(j);
    } catch (x) {}
  }

  function build() {
    var h1 = document.querySelector('h1');
    if (!h1 || document.getElementById('eqh-top')) return;
    meta();
    var st = document.createElement('style'); st.id = 'tru-eqh-css'; st.textContent = CSS; document.head.appendChild(st);
    h1.textContent = H1;

    // Inside #tru-homeowner: the site's "dense" header script hides every other sibling of that block on this page.
    var top = document.createElement('div'); top.id = 'eqh-top'; top.className = 'eqh tru-fb tru-open'; top.innerHTML = TOP;
    var hoTop = document.getElementById('tru-homeowner');
    if (hoTop) hoTop.insertBefore(top, hoTop.firstChild); else h1.parentNode.insertBefore(top, h1.nextSibling);

    var pair = document.getElementById('tru-refi-pair'); hide(pair);

    var ho = document.getElementById('tru-homeowner');
    var secs = document.createElement('div'); secs.id = 'eqh-main'; secs.className = 'eqh tru-fb tru-open'; secs.innerHTML = SECTIONS;
    var six = null;
    if (ho) {
      var hh = ho.querySelectorAll('h2'); for (var i = 0; i < hh.length; i++) if (/Six options/i.test(hh[i].textContent)) six = hh[i];
      [].forEach.call(ho.children, function (c) { if (c.id !== 'eqh-top' && c.id !== 'eqh-main' && /not being told/i.test(c.textContent) && !c.querySelector('#tru-ho')) hide(c); });
    }
    if (six) {
            six.parentNode.insertBefore(secs, six);
      hide(six);
      for (var nx = six.nextElementSibling; nx && nx.tagName !== 'H2' && !nx.querySelector('h2') && nx.id !== 'tru-ho'; nx = nx.nextElementSibling) hide(nx);
    } else if (ho) {
      ho.parentNode.insertBefore(secs, ho);
    } else {
      top.parentNode.insertBefore(secs, top.nextSibling);
    }
    addFaq();
    var wt = 0;
    (function moveWbc() {
      var w = document.getElementById('tru-wbc');
      if (w && top.parentNode && w.previousElementSibling !== top) { top.parentNode.insertBefore(w, top.nextSibling); return; }
      if (!w && wt++ < 40) setTimeout(moveWbc, 150);
    })();
    document.addEventListener('click', track, true);
    if (location.hash && /^#eqh-/.test(location.hash)) { var t = document.querySelector(location.hash); if (t) setTimeout(function () { t.scrollIntoView(); }, 300); }
  }

  var tries = 0;
  (function wait() {
    if ((document.getElementById('tru-homeowner') && document.querySelector('#tru-ho h2')) || tries > 40) { build(); return; }
    tries++; setTimeout(wait, 150);
  })();
})();
