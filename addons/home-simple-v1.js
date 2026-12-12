/* TRU HOME SIMPLE v1 (Dec 12, 2026) - homepage only. Step 2 of the site simplification.
 Was ~9,500px (about 10 screens, 151 links). Now, top to bottom:
   H1 "The Bank That Compares 30+ Mortgage Lenders" -> "What brings you here?" 3 doors (Buying / I own a home / I invest),
   each with Start here + 3 quick links, then "Not sure? Book a free call / Apply now", then one row of the 4 free tools
   -> As featured in -> Wealth Builder video -> How it works -> FAQ -> Reviews -> "Explore more" (folded).
 Folded, not deleted (Google still reads folded text): the buyer / homeowner / investor rows, the Wall Street
 TRU-or-FAKE forecast, Dan in the News, and Popular Mortgage Questions. Links to those sections open them.
 The older homepage script re-sorts sections for 25s after load; a watcher puts them back each time.
 Dan in the News: the AOL logo and "and AOL" mention are hidden (AOL is not to be claimed).
 Clicks tagged data-tru-cta home-door-* for PostHog. Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '') || '/';
  if (P !== '/' && P !== '/index') return;
  if (window.__truHomeSimpleV1) return; window.__truHomeSimpleV1 = true;

  var css = [
    '#tru-doors{background:#fff;border-radius:16px;padding:26px 22px 22px;margin:6px auto 0;max-width:1080px;box-shadow:0 8px 26px rgba(11,39,68,.18);text-align:left}',
    '#tru-doors h2{margin:0 0 4px!important;text-align:center;font-size:28px!important;font-weight:800;color:#0f2a4a}',
    '#tru-doors .sub{text-align:center;color:#4a5a70;font-size:16px;margin:0 0 18px}',
    '#tru-doors .dg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}',
    '#tru-doors .dc{display:flex;flex-direction:column;border:1.5px solid #d8e0ea;border-top:6px solid var(--c);border-radius:12px;padding:18px 18px 16px;background:#fbfcfe}',
    '#tru-doors .dc h3{margin:0 0 6px!important;font-size:22px!important;font-weight:800;color:#0f2a4a}',
    '#tru-doors .dc p{margin:0 0 12px;font-size:15px;line-height:1.5;color:#3d4d63}',
    '#tru-doors .dc ul{list-style:none;margin:0 0 14px;padding:0;display:flex;flex-direction:column;gap:7px}',
    '#tru-doors .dc li a{color:#0f2a4a!important;font-weight:600;font-size:15px;text-decoration:none!important;border-bottom:1px solid rgba(15,42,74,.25)}',
    '#tru-doors .dc li a:hover{border-bottom-color:#0f2a4a}',
    '#tru-doors .dc .tg{display:inline-block;margin-left:6px;padding:0 6px;border-radius:999px;background:#e0b445;color:#0f2a4a;font-size:10px;font-weight:800;vertical-align:2px}',
    '#tru-doors .dc a.go{margin-top:auto;display:block;text-align:center;background:var(--c);color:#fff!important;font-weight:800;font-size:16px;padding:13px 14px;border-radius:9px;text-decoration:none!important}',
    '#tru-doors .alt{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:10px 14px;margin:18px 0 4px;font-size:16px;color:#3d4d63}',
    '#tru-doors .alt a{font-weight:800;text-decoration:none!important;padding:11px 18px;border-radius:9px}',
    '#tru-doors .alt a.bk{background:#fff;color:#0f2a4a!important;border:2px solid #0f2a4a}',
    '#tru-doors .alt a.ap{background:#e0b445;color:#0f2a4a!important}',
    '#tru-doors .tools{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;margin:16px 0 0;padding-top:14px;border-top:1px solid #e2e7ee;font-size:14px;color:#5a6b80}',
    '#tru-doors .tools b{color:#0f2a4a;margin-right:4px}',
    '#tru-doors .tools a{display:inline-block;padding:7px 12px;border-radius:999px;background:#eef2f7;color:#0f2a4a!important;font-weight:700;text-decoration:none!important}',
    '#tru-doors .tools a:hover{background:#e0b445}',
    '@media(max-width:860px){#tru-doors .dg{grid-template-columns:1fr}#tru-doors{padding:20px 14px}#tru-doors h2{font-size:24px!important}}',
    '#tru-more{max-width:1080px;margin:30px auto 40px;padding:0 14px}',
    '#tru-more>h2{font-size:26px!important;font-weight:800;color:#0f2a4a;text-align:center;margin:0 0 12px!important}',
    '#tru-more details{border-top:1px solid #d8e0ea}#tru-more details:last-of-type{border-bottom:1px solid #d8e0ea}',
    '#tru-more summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:16px 4px;font-size:19px;font-weight:800;color:#0f2a4a}',
    '#tru-more summary::-webkit-details-marker{display:none}',
    '#tru-more summary:after{content:"+";font-size:26px;color:#b07d14}#tru-more details[open]>summary:after{content:"\\2212"}',
    '#tru-more summary small{display:block;font-size:14px;font-weight:500;color:#5a6b80;margin-top:2px}',
    '#tru-more .mb{padding:0 0 18px}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'tru-home-simple-v1'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function el(t, a, h) { var e = document.createElement(t); for (var k in a) e.setAttribute(k, a[k]); if (h != null) e.innerHTML = h; return e; }

  var DOORS = '<h2>What brings you here?</h2><p class="sub">Pick one. Each path has videos, calculators, a free call with Dan, and one application to 30+ lenders.</p><div class="dg">' +
    '<div class="dc" style="--c:#13804a"><h3>I\'m buying a home</h3><p>First home or next home: get pre-approved, find down payment help, and compare 30+ lenders with one application.</p><ul>' +
    '<li><a href="/get-pre-approved" data-tru-cta="home-door-buy-preapproved">Get pre-approved</a></li>' +
    '<li><a href="/first-time-home-buyer" data-tru-cta="home-door-buy-ftb">First-time buyer programs</a></li>' +
    '<li><a href="/down-payment-assistance" data-tru-cta="home-door-buy-dpa">Down payment help</a></li></ul>' +
    '<a class="go" href="/home-buyers" data-tru-cta="home-door-buy">Start here: buyers →</a></div>' +
    '<div class="dc" style="--c:#0f2a4a"><h3>I own a home</h3><p>Lower your payment, tap your equity without losing your low rate, or pay off your home years sooner.</p><ul>' +
    '<li><a href="/wealth-builder" data-tru-cta="home-door-own-wb">Wealth Builder<span class="tg">#1</span></a></li>' +
    '<li><a href="/5-day-heloc" data-tru-cta="home-door-own-heloc">5-Day HELOC</a></li>' +
    '<li><a href="/rate-watch" data-tru-cta="home-door-own-rw">Rate Watch: free rate alerts</a></li></ul>' +
    '<a class="go" href="/homeowners" data-tru-cta="home-door-own">Start here: homeowners →</a></div>' +
    '<div class="dc" style="--c:#b07d14"><h3>I invest in real estate</h3><p>DSCR loans on 1 to 8 units, bank statement and no-doc loans. Qualify on the rent, not your tax returns.</p><ul>' +
    '<li><a href="/dscr-loans" data-tru-cta="home-door-inv-dscr">DSCR loans, 1-8 units</a></li>' +
    '<li><a href="/bank-statement-loans" data-tru-cta="home-door-inv-bs">Bank statement loans</a></li>' +
    '<li><a href="/no-income-documentation-mortgage" data-tru-cta="home-door-inv-nodoc">No income documentation</a></li></ul>' +
    '<a class="go" href="/investors" data-tru-cta="home-door-inv">Start here: investors →</a></div></div>' +
    '<div class="alt">Not sure where to start? <a class="bk" href="/book-a-call" data-tru-cta="home-door-book">Book a free call with Dan</a><a class="ap" href="/apply-now" data-tru-cta="home-door-apply">Apply now</a></div>';

  var did = {};
  function step(name, fn) { if (did[name]) return true; try { if (fn()) { did[name] = true; return true; } } catch (e) { did[name] = true; if (window.console) console.warn('home-simple', name, e); } return false; }

  function doors() {
    var h2 = [].slice.call(document.querySelectorAll('h2')).filter(function (h) { return /Tell us about your goals/.test(h.textContent); })[0];
    if (!h2) return false;
    var card = h2.closest('.card'); if (!card) return true;
    var box = el('div', { id: 'tru-doors' }, DOORS);
    // the 4 free tools from the old goals card, as one row (same links)
    var tools = el('div', { 'class': 'tools' }, '<b>Free tools:</b>');
    var want = [[/rate watch/i, 'Rate Watch'], [/loan estimate review/i, 'Loan Estimate Review'], [/wholesale rates/i, 'Live wholesale rates'], [/vantagescore/i, 'Free VantageScore']];
    var links = [].slice.call(card.querySelectorAll('a[href]'));
    want.forEach(function (w) {
      var a = links.filter(function (x) { return w[0].test(x.textContent); })[0];
      if (!a) return;
      var n = el('a', { href: a.getAttribute('href'), 'data-tru-cta': 'home-tool-' + w[1].toLowerCase().replace(/\W+/g, '-') }, w[1]);
      if (a.target) n.target = a.target; if (a.rel) n.rel = a.rel;
      tools.appendChild(n);
    });
    if (!/vantagescore/i.test(tools.textContent)) tools.appendChild(el('a', { href: 'https://creditscoresandmore.com/vantagescore-mortgage-score-free/', target: '_blank', rel: 'noopener', 'data-tru-cta': 'home-tool-free-vantagescore' }, 'Free VantageScore'));
    box.appendChild(tools);
    card.parentNode.insertBefore(box, card);
    card.style.display = 'none';
    return true;
  }

  function fold(title, sub, id) {
    var d = el('details', { id: id });
    d.appendChild(el('summary', {}, '<span>' + title + (sub ? '<small>' + sub + '</small>' : '') + '</span>'));
    d.appendChild(el('div', { 'class': 'mb' }));
    return d;
  }
  var wrap = null;
  var SLOTS = [['tru-rows-buy', 'For home buyers', 'Rent vs. buy, the 12 steps to buying a home', 'tru-more-buy'],
    ['tru-rows-own', 'For homeowners', 'The TRU Test on your Loan Estimate, rate alerts, home equity', 'tru-more-own'],
    ['tru-rows-inv', 'For investors', 'DSCR, bank statement and no-doc loans', 'tru-more-inv'],
    ['tru-orfake', 'Wall Street made a forecast. Is it TRU or FAKE?', 'Dan checks the big predictions', 'tru-more-orf'],
    ['tru-media', 'Dan Frio in the news', 'NewsNation, Yahoo Finance, The Hill, Homes.com', 'tru-more-news'],
    ['tru-dir', 'Popular mortgage questions, answered', 'Buying, owning, investing, realtors', 'tru-more-dir']];
  function reviewsSec() { return [].slice.call(document.querySelectorAll('section')).filter(function (s) { return /Client Reviews/.test((s.querySelector('h2') || {}).textContent || ''); })[0]; }
  function more() {
    var reviews = reviewsSec();
    if (!reviews || !document.getElementById('tru-rows') || !document.getElementById('tru-media')) return false;
    if (!wrap) {
      wrap = el('section', { id: 'tru-more' }, '<h2>Explore More</h2>');
      SLOTS.forEach(function (x) { wrap.appendChild(fold(x[1], x[2], x[3])); });
    }
    place();
    try { new MutationObserver(place).observe(document.body, { childList: true }); } catch (e) {}
    return true;
  }
  var placing = false;
  function place() {
    if (placing || !wrap) return; placing = true;
    try {
      var reviews = reviewsSec();
      if (reviews && reviews.parentNode && reviews.nextElementSibling !== wrap) reviews.parentNode.insertBefore(wrap, reviews.nextSibling);
      SLOTS.forEach(function (x) {
        var n = document.getElementById(x[0]), d = document.getElementById(x[3]);
        if (n && d) { var b = d.querySelector('.mb'); if (n.parentNode !== b) b.appendChild(n); d.style.display = ''; }
        else if (d && !n) d.style.display = 'none';
      });
      var rows = document.getElementById('tru-rows'); if (rows && !rows.children.length) rows.style.display = 'none';
      var w = document.getElementById('tru-wbf'), asf = document.getElementById('tru-asf');
      if (w && asf && asf.parentNode && asf.nextElementSibling !== w) asf.parentNode.insertBefore(w, asf.nextSibling);
      // Dan's media rule: AOL is not claimed as an outlet
      var m = document.getElementById('tru-media');
      if (m && !m.getAttribute('data-noaol')) {
        [].forEach.call(m.querySelectorAll('.m-logos span'), function (sp) { if (/^\s*AOL\s*$/.test(sp.textContent)) sp.style.display = 'none'; });
        [].forEach.call(m.querySelectorAll('span, p'), function (sp) { if (/Also published by The Hill, Yahoo Finance and AOL\./.test(sp.textContent) && sp.children.length === 0) sp.textContent = sp.textContent.replace('The Hill, Yahoo Finance and AOL.', 'The Hill and Yahoo Finance.'); });
        if (m.querySelector('.m-logos')) m.setAttribute('data-noaol', '1');
      }
    } finally { placing = false; }
  }

  // links or #hashes that point into a folded section open it
  function openFor(id) {
    var t = id && document.getElementById(id); if (!t) return;
    var d = t.closest && t.closest('#tru-more details'); if (!d) return;
    d.open = true; setTimeout(function () { t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]'); if (!a) return;
    var h = a.getAttribute('href'), i = h.indexOf('#'); if (i < 0) return;
    var path = h.slice(0, i).replace(/^https?:\/\/www\.therateupdate\.com/, '').replace(/\/+$/, '');
    if (path && path !== '/' && path !== '/index') return;
    var id = h.slice(i + 1), t = id && document.getElementById(id);
    if (t && t.closest && t.closest('#tru-more details')) { e.preventDefault(); history.replaceState(null, '', '#' + id); openFor(id); }
  }, true);

  var n = 0;
  (function poll() {
    var a = step('doors', doors), c = step('more', more);
    if (a && c) { if (location.hash) openFor(location.hash.slice(1)); return; }
    if (++n < 60) setTimeout(poll, 200);
  })();
})();
