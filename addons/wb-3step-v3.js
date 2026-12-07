/* TRU WB 3STEP v3 (Dec 7, 2026; v3: calculator video stays folded inside Step 2 on every device, 44px chapter chips on phones, #hash opens folded sections, BreadcrumbList + FinancialProduct schema; v2: color-coded step buttons) — /wealth-builder only.
   PostHog showed visitors stalling ~25% down an 18,000px page (inside the long calculator) and rarely reaching Apply/Book.
   This reorganizes the existing page into 3 steps: 1 Watch, 2 Run my numbers, 3 Apply or book a call.
   Nothing is deleted: the full calculator and all learning sections (with their H2s, FAQs and schema) stay on the page,
   folded into expandable sections below the steps so Google still reads them.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/wealth-builder') return;

  var RATE = 0.0699; // demo rate shown on the homepage banner; not a quote
  var css = [
    '#tru-wblean.wb3-wait{visibility:hidden}',
    '.tru5-strip,#tru-next,#tru-cl-band,.wbl-final,#wbl-video #tru-vbnext,#tru-wbq-run,.wb3-hide{display:none!important}',
    '#wb3-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;max-width:900px;margin:22px auto 26px}',
    '#wb3-steps a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;text-decoration:none!important;padding:16px 12px;border-radius:14px;font-weight:800;font-size:17px;line-height:1.2;min-height:96px;box-sizing:border-box;box-shadow:0 6px 16px rgba(15,42,74,.18);transition:transform .15s,box-shadow .15s}',
    '#wb3-steps a:hover{transform:translateY(-2px);box-shadow:0 10px 22px rgba(15,42,74,.26)}',
    '#wb3-steps a small{font-size:13px;font-weight:600;opacity:.92}',
    '#wb3-steps a.w{background:#c8102e;color:#fff!important}',
    '#wb3-steps a.r{background:#e0b445;color:#0f2a4a!important}',
    '#wb3-steps a.n{background:#13804a;color:#fff!important}',
    '#wb3-steps a span{background:#fff;color:#0f2a4a;width:30px;height:30px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:15px}',
    '.wb3-num{background:#e0b445;color:#0f2a4a;width:26px;height:26px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:14px;flex:none}',
    '@media(max-width:600px){#wb3-steps{gap:8px}#wb3-steps a{font-size:14px;padding:12px 6px;min-height:84px}#wb3-steps a small{display:none}}',
    '.wb3-card{background:#fff;border-radius:14px;padding:26px;margin:26px 0;box-shadow:0 2px 12px rgba(15,42,74,.09);scroll-margin-top:90px}',
    '.wb3-h{display:flex;align-items:center;gap:12px;margin:0 0 16px}',
    '.wb3-h .wb3-num{width:34px;height:34px;font-size:16px;background:#0f2a4a;color:#e0b445}',
    '.wb3-h h2{margin:0!important;font-size:26px!important;font-weight:800;color:#13233a}',
    '.wb3-next{display:inline-block;margin-top:14px;background:#e0b445;color:#0f2a4a!important;font-weight:700;text-decoration:none!important;padding:14px 22px;border-radius:8px;font-size:16px}',
    '.wb3-calc{display:flex;flex-wrap:wrap;gap:22px}',
    '.wb3-in{flex:1 1 300px;display:flex;flex-direction:column;gap:14px}',
    '.wb3-in label{display:flex;flex-direction:column;gap:6px;font-weight:600;font-size:15px;color:#13233a}',
    '.wb3-in input{font:inherit;font-size:20px;font-weight:500;padding:12px 14px;border:1.5px solid #c5cfdc;border-radius:8px;width:100%;box-sizing:border-box}',
    '.wb3-out{flex:1 1 300px;background:#0f2a4a;color:#fff;border-radius:12px;padding:24px;display:flex;flex-direction:column;gap:8px;justify-content:center}',
    '.wb3-out .k{font-size:13px;font-weight:700;letter-spacing:1px;color:#e0b445}',
    '.wb3-out .y{font-size:52px;font-weight:800;line-height:1}',
    '.wb3-out .s{font-size:16px;color:#d3dceb;line-height:1.5}',
    '.wb3-fine{font-size:13px;line-height:1.5;color:#5a6b80;margin:14px 0 0}',
    '.wb3-go{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px}',
    '.wb3-go a{display:flex;flex-direction:column;gap:8px;border-radius:14px;padding:24px;text-decoration:none!important}',
    '.wb3-go a b{font-size:22px}',
    '.wb3-go a span{font-size:15px;line-height:1.5}',
    '.wb3-go a i{font-style:normal;align-self:flex-start;margin-top:6px;font-weight:700;padding:13px 20px;border-radius:8px}',
    '.wb3-more{border-top:1px solid #e2e7ee;padding:4px 0}',
    '.wb3-more:last-of-type{border-bottom:1px solid #e2e7ee}',
    '.wb3-more>summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 0}',
    '.wb3-more>summary::-webkit-details-marker{display:none}',
    '.wb3-more>summary h2,.wb3-more>summary b{margin:0!important;font-size:19px!important;font-weight:700;color:#13233a}',
    '.wb3-more>summary:after{content:"+";font-size:26px;font-weight:700;color:#b07d14}',
    '.wb3-more[open]>summary:after{content:"\\2212"}',
    '.wb3-more>.wb3-body{padding:0 0 16px}',
    '#wb3-learn>h2{font-size:24px!important;margin:34px 0 6px!important}',
    '@media(max-width:600px){.tdoc-ch button{min-height:44px!important;padding-top:8px!important;padding-bottom:8px!important}}',
    '@media(max-width:600px){.wb3-card{padding:18px}.wb3-h h2{font-size:22px!important}.wb3-out .y{font-size:42px}}'
  ].join('');
  var st = document.createElement('style'); st.id = 'wb3-css'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (html != null) e.innerHTML = html;
    return e;
  }
  function fold(title, nodes, open, asH2) {
    var d = el('details', { 'class': 'wb3-more' });
    if (open) d.open = true;
    var s = el('summary');
    if (asH2 && asH2.tagName === 'H2') s.appendChild(asH2); else s.appendChild(el('b', {}, title));
    d.appendChild(s);
    var b = el('div', { 'class': 'wb3-body' });
    nodes.forEach(function (n) { if (n) b.appendChild(n); });
    d.appendChild(b);
    return d;
  }
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }

  var tries = 0, done = false;
  function ready() {
    return document.getElementById('tru-wblean') && document.getElementById('wbl-video') &&
      document.getElementById('wb-calc') && document.getElementById('wb-faq');
  }
  function run() {
    if (done) return;
    if (!ready()) { if (++tries < 60) return setTimeout(run, 100); unhide(); return; }
    done = true;
    try { build(); } catch (e) { if (window.console) console.warn('wb3', e); }
    unhide();
  }
  function unhide() { var L = document.getElementById('tru-wblean'); if (L) L.classList.remove('wb3-wait'); }

  function build() {
    var L = document.getElementById('tru-wblean');
    var kids = [].slice.call(L.children);
    var video = document.getElementById('wbl-video');
    var h2calc = document.getElementById('wb-calc');
    var applyHref = '/apply-now', bookHref = '/book-a-call';
    var fin = L.querySelector('.wbl-final');
    if (fin) {
      [].forEach.call(fin.querySelectorAll('a[href]'), function (a) {
        var h = a.getAttribute('href');
        if (/apply/i.test(h)) applyHref = h;
        else if (/book|oncehub|calendly/i.test(h)) bookHref = h;
      });
    }

    // --- group the existing children by their section H2 ---
    var groups = {}, order = [], cur = 'top';
    groups.top = [];
    kids.forEach(function (k) {
      if (k.tagName === 'H2' && k.id) { cur = k.id; groups[cur] = []; order.push(cur); }
      groups[cur].push(k);
    });

    // --- step nav right under the intro ---
    var steps = el('nav', { id: 'wb3-steps', 'aria-label': 'Three steps' },
      '<a href="#wb3-watch" class="w" data-wb3="nav-watch"><span>1</span>Watch<small>17-min video</small></a>' +
      '<a href="#wb3-run" class="r" data-wb3="nav-run"><span>2</span>Run my numbers<small>30 seconds, no credit pull</small></a>' +
      '<a href="#wb3-next" class="n" data-wb3="nav-next"><span>3</span>Apply or book a call<small>Get your TRU Rate</small></a>');
    L.insertBefore(steps, groups.top.filter(function (k) { return k.id === 'tru-calc-videos' || k === video; })[0] || video);

    // --- STEP 1: the documentary (existing player) ---
    var s1 = el('section', { 'class': 'wb3-card', id: 'wb3-watch' });
    var lab1 = el('div', { 'class': 'wb3-h' }, '<span class="wb3-num">1</span><b style="font-size:15px;letter-spacing:1px;color:#5a6b80">STEP 1 · WATCH</b>');
    L.insertBefore(s1, video);
    s1.appendChild(lab1); s1.appendChild(video);
    s1.appendChild(el('a', { href: '#wb3-run', 'class': 'wb3-next', 'data-wb3': 'watch-next' }, 'Next: Run my numbers ↓'));

    // --- STEP 2: 3-box estimate; full calculator folded beneath ---
    var s2 = el('section', { 'class': 'wb3-card', id: 'wb3-run' },
      '<div class="wb3-h"><span class="wb3-num">2</span><h2>Run Your Numbers: Your Wealth Builder Payoff Estimate</h2></div>' +
      '<div class="wb3-calc"><div class="wb3-in">' +
      '<label>Mortgage balance<input id="wb3-b" type="number" inputmode="numeric" min="0" value="200000"></label>' +
      '<label>Monthly take-home pay<input id="wb3-p" type="number" inputmode="numeric" min="0" value="6600"></label>' +
      '<label>Monthly spending (everything except your mortgage)<input id="wb3-s" type="number" inputmode="numeric" min="0" value="4100"></label>' +
      '</div><div class="wb3-out" aria-live="polite"><div id="wb3-res"></div>' +
      '<a href="#wb3-next" class="wb3-next" style="margin-top:6px" data-wb3="run-next">Get my real TRU Rate ↓</a></div></div>' +
      '<p class="wb3-fine">Estimate for illustration only, using a ' + (RATE * 100).toFixed(2) + '% demo rate. It is not a quote or a commitment to lend. Wealth Builder rates are variable; you get your TRU Rate after you apply or book a consultation.</p>');
    var calcNodes = (groups[h2calc.id] || []).slice(1); // everything in the old calculator section except its H2
    var tcv = document.getElementById('tru-calc-videos');
    if (tcv) calcNodes.unshift(tcv);
    var full = fold('Have car loans or credit cards to roll in? Open the full calculator', calcNodes, false);
    full.id = 'wb3-full';
    s2.appendChild(full);
    h2calc.classList.add('wb3-hide');
    s1.parentNode.insertBefore(s2, s1.nextSibling);

    function calc() {
      var B = +document.getElementById('wb3-b').value || 0,
          S = (+document.getElementById('wb3-p').value || 0) - (+document.getElementById('wb3-s').value || 0),
          r = RATE / 12, out = document.getElementById('wb3-res'), n = 0;
      if (B > 0 && S > r * B) n = -Math.log(1 - r * B / S) / Math.log(1 + r);
      if (n > 0 && n / 12 <= 30) {
        out.innerHTML = '<div class="k">ESTIMATED PAYOFF</div><div class="y">' + (n / 12).toFixed(1) + ' years</div>' +
          '<div class="s">instead of 30 years on a standard mortgage, with ' + money(S) + ' a month working against your balance.</div>';
      } else {
        out.innerHTML = '<div class="y" style="font-size:26px">Your numbers need a closer look.</div>' +
          '<div class="s">What is left over each month is too small for this quick estimate. Book a call and Dan will look at your other options with you.</div>';
      }
    }
    ['wb3-b', 'wb3-p', 'wb3-s'].forEach(function (id) { document.getElementById(id).addEventListener('input', calc); });
    calc();

    // --- STEP 3: apply or book ---
    var s3 = el('section', { 'class': 'wb3-card', id: 'wb3-next' },
      '<div class="wb3-h"><span class="wb3-num">3</span><h2>Pick Your Next Step</h2></div>' +
      '<div class="wb3-go">' +
      '<a href="' + applyHref + '" data-wb3="apply" style="background:#13804a;color:#fff"><b>Apply now</b><span style="color:#e3f3ea">One application, one credit pull, 30+ lenders compared. See your actual TRU Rate.</span><i style="background:#e0b445;color:#0f2a4a">Start my application →</i></a>' +
      '<a href="' + bookHref + '" data-wb3="book" style="background:#fff;color:#13233a;border:2px solid #0f2a4a"><b>Talk it through with Dan</b><span style="color:#4a5a70">Free call. Bring your numbers and see if the Wealth Builder beats your current loan.</span><i style="background:#0f2a4a;color:#fff">Book a free call →</i></a>' +
      '</div><p class="wb3-fine" style="font-size:15px">Rather call? <a href="tel:8447755626" data-wb3="call"><b>(844) 775-LOAN</b></a></p>');
    s2.parentNode.insertBefore(s3, s2.nextSibling);

    // --- LEARN MORE: every remaining section, folded, H2s kept ---
    var learn = el('section', { id: 'wb3-learn' }, '<h2>Learn More About the Wealth Builder Program</h2>');
    s3.parentNode.insertBefore(learn, s3.nextSibling);
    // the old "30-second answer" goes with How it works
    var quick = L.querySelector('.wbl-quick');
    order.forEach(function (id) {
      if (id === h2calc.id) return;
      var g = groups[id], h = g[0], rest = g.slice(1);
      if (id === 'wb-faq') { // FAQs are already one-by-one accordions: keep them visible as a list
        learn.appendChild(h); rest.forEach(function (n) { if (!n.classList.contains('wbl-final')) learn.appendChild(n); });
        return;
      }
      if (/how/.test(id) && quick) rest.unshift(quick);
      learn.appendChild(fold(h.innerText, rest, false, h));
    });
    // any leftover top-level pieces (e.g. a show section added later) go right after Step 1
    [].slice.call(L.children).forEach(function (k) {
      if (k === steps || k === s1 || k === s2 || k === s3 || k === learn) return;
      if (k.tagName === 'H1' || /wbl-eyebrow|wbl-sub/.test(k.className)) return;
      if (k.classList.contains('wbl-final')) return;
      s2.parentNode.insertBefore(k, s2);
    });

    // hide the extra template rows below the page content (How can we help / Rate Watch) on this page only
    var wb2 = document.getElementById('tru-wb2');
    var row = wb2 && wb2.closest('.row');
    if (row) for (var x = row.nextElementSibling; x; x = x.nextElementSibling) x.classList.add('wb3-hide');

    // old "Run my numbers" links point at Step 2
    [].forEach.call(document.querySelectorAll('a[href*="#tru-vbcalc"],a[href*="#wb-calc"],a[href*="#tru-wbq"]'), function (a) {
      if (!a.closest('#wb3-full')) a.setAttribute('href', '#wb3-run');
    });
    // open the full calculator if someone links straight to it
    if (/^#(tru-vbcalc|wb3-full)$/.test(location.hash)) full.open = true;


    // v3: the calculator-explainer video block (#tru-calc-videos) is sometimes re-inserted above the step nav
    // after this script runs; keep it inside the folded full calculator so Step 1 is the first video visitors see.
    function keepTcv() {
      var t = document.getElementById('tru-calc-videos'), b = full.querySelector('.wb3-body');
      if (t && b && !full.contains(t)) b.insertBefore(t, b.firstChild);
    }
    keepTcv();
    try {
      var mo = new MutationObserver(keepTcv);
      mo.observe(L, { childList: true });
      setTimeout(function () { mo.disconnect(); }, 15000);
    } catch (e) {}

    // v3: a link to any section id inside a folded section opens that section
    function openHash() {
      var id = (location.hash || '').slice(1); if (!id) return;
      var t = document.getElementById(id); if (!t) return;
      var d = t.closest && t.closest('details.wb3-more');
      if (d && !d.open) { d.open = true; setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 50); }
    }
    window.addEventListener('hashchange', openHash);
    if (!/^#(tru-vbcalc|wb3-full|wb-calc|tru-wbq)/.test(location.hash)) openHash();

    // v3: extra structured data (FAQPage + VideoObject already on the page)
    try {
      var ld = {
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.therateupdate.com/' },
            { '@type': 'ListItem', position: 2, name: 'Refinance & Equity', item: 'https://www.therateupdate.com/home-refinance' },
            { '@type': 'ListItem', position: 3, name: 'Wealth Builder Program', item: 'https://www.therateupdate.com/wealth-builder' } ] },
          { '@type': 'FinancialProduct', name: 'Wealth Builder Program (first-lien HELOC)',
            alternateName: ['First-lien HELOC', 'All-in-one mortgage'],
            description: 'A first-lien home equity line of credit that replaces a traditional mortgage so income lowers the balance every day. Variable rate; subject to credit approval.',
            url: 'https://www.therateupdate.com/wealth-builder', category: 'Home equity line of credit',
            provider: { '@type': 'BankOrCreditUnion', name: 'PBT Bancorp', identifier: 'NMLS #257781' },
            broker: { '@type': 'Person', name: 'Dan Frio', identifier: 'NMLS #246527', url: 'https://www.therateupdate.com/loan-officer/dan-frio' },
            areaServed: { '@type': 'Country', name: 'United States' } } ]
      };
      var sc = document.createElement('script'); sc.type = 'application/ld+json'; sc.id = 'wb3-ld';
      sc.textContent = JSON.stringify(ld); document.head.appendChild(sc);
    } catch (e) {}

    // the velocity banking show (TRU HC SHOW, live Dec 8) attaches itself after the full calculator;
    // keep it visible: place it after Step 3, above Learn More, and send its Run My Numbers button to Step 2
    var n = 0;
    (function placeShow() {
      var w = document.getElementById('tru-hcshow');
      if (w) {
        if (w.parentNode !== learn.parentNode || w.nextSibling !== learn) learn.parentNode.insertBefore(w, learn);
        if (!w.getAttribute('data-wb3')) {
          w.setAttribute('data-wb3', '1');
          w.addEventListener('click', function (e) {
            var a = e.target.closest && e.target.closest('a.g');
            if (!a) return;
            e.preventDefault(); e.stopPropagation();
            s2.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, true);
        }
        return;
      }
      if (++n < 40) setTimeout(placeShow, 500);
    })();
  }

  // hide the content briefly so visitors never see the old layout jump around (max 6s, then shown regardless)
  function early() {
    var L = document.getElementById('tru-wblean');
    if (L && !done) L.classList.add('wb3-wait');
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { early(); run(); });
  } else { early(); run(); }
  setTimeout(unhide, 6000);
})();
