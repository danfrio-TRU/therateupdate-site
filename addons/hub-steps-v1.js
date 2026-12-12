/* TRU HUB STEPS v1 (Dec 12, 2026) - /home-buyers, /homeowners, /investors (the 3 "Start Here" guides). Step 3 of the
 site simplification: every audience page offers the same 4 choices - Learn, Run the numbers, Talk to Dan, Apply.
 - The 4-choice bar sits right under the H1 and intro, and again at the bottom (replacing the old 3-button row).
 - Run the numbers: buyers -> Home Buyer Power Calculator; homeowners -> Wealth Builder payoff estimate;
   investors -> DSCR Investor Loan Finder. Learn jumps to the page's own video.
 - The gold promo strip and the empty skyline banner above these pages are hidden so the H1 is on the first screen.
 - The long guide below the cards (step-by-step, programs compared, etc.) folds into one-click sections by heading.
   Sections with a video or the FAQ stay open. Nothing is deleted; Google still reads folded text.
 Clicks tagged data-tru-cta hub-<page>-<choice>. Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  var CFG = {
    '/home-buyers': { k: 'buy', guide: 'tru-hbg', run: ['https://tru-home-buyer.lovable.app/', 'Home Buyer Power Calculator', true] },
    '/homeowners': { k: 'own', guide: 'tru-hog', run: ['/wealth-builder#wb3-run', 'Wealth Builder payoff estimate, 30 seconds', false] },
    '/investors': { k: 'inv', guide: 'tru-ig', run: ['https://dscrfinder.lovable.app/', 'DSCR Investor Loan Finder', true] }
  };
  var C = CFG[P]; if (!C || window.__truHubStepsV1) return; window.__truHubStepsV1 = true;
  document.documentElement.classList.remove('tru-strip');
  var css = [
    'a.tru5-strip{display:none!important}body{padding-top:0!important}',
    '.tru-s4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin:18px 0 26px}',
    '.tru-s4 a{display:flex;flex-direction:column;gap:4px;padding:16px 14px;border-radius:12px;text-decoration:none!important;border:1.5px solid #d8e0ea;background:#fff;color:#0f2a4a!important;box-shadow:0 2px 10px rgba(15,42,74,.08);transition:transform .15s,box-shadow .15s}',
    '.tru-s4 a:hover{transform:translateY(-2px);box-shadow:0 8px 18px rgba(15,42,74,.16)}',
    '.tru-s4 a i{font-style:normal;font-size:12px;font-weight:800;letter-spacing:.08em;color:#b07d14}',
    '.tru-s4 a b{font-size:19px;font-weight:800;line-height:1.2}',
    '.tru-s4 a span{font-size:14px;line-height:1.4;color:#4a5a70}',
    '.tru-s4 a.ap{background:#13804a;border-color:#13804a;color:#fff!important}.tru-s4 a.ap i{color:#f3d28d}.tru-s4 a.ap span{color:#dff1e6}',
    '.tru-s4 a.bk{background:#0f2a4a;border-color:#0f2a4a;color:#fff!important}.tru-s4 a.bk i{color:#e0b445}.tru-s4 a.bk span{color:#cfdbea}',
    '.tru-s4-h{font-size:13px;font-weight:800;letter-spacing:.1em;color:#5a6b80;margin:10px 0 -8px}',
    '@media(max-width:860px){.tru-s4{grid-template-columns:repeat(2,minmax(0,1fr))}.tru-s4 a b{font-size:17px}}',
    '.tru-gf{border-top:1px solid #d8e0ea;margin:0}.tru-gf:last-of-type{border-bottom:1px solid #d8e0ea}',
    '.tru-gf>summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 2px}',
    '.tru-gf>summary::-webkit-details-marker{display:none}',
    '.tru-gf>summary h2{margin:0!important;font-size:21px!important}',
    '.tru-gf>summary:after{content:"+";font-size:26px;font-weight:700;color:#b07d14}.tru-gf[open]>summary:after{content:"\\2212"}',
    '.tru-gf>.gb{padding:0 0 16px}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'tru-hub-steps-v1'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function bar(where) {
    var d = document.createElement('nav'); d.className = 'tru-s4'; d.setAttribute('aria-label', 'Your next step');
    var ext = C.run[2] ? ' target="_blank" rel="noopener"' : '';
    d.innerHTML =
      '<a href="#tru-learn" data-tru-cta="hub-' + C.k + '-learn-' + where + '"><i>1 · LEARN</i><b>Watch &amp; learn</b><span>Dan\'s videos and the step-by-step guide</span></a>' +
      '<a href="' + C.run[0] + '"' + ext + ' data-tru-cta="hub-' + C.k + '-run-' + where + '"><i>2 · RUN THE NUMBERS</i><b>Run my numbers</b><span>' + C.run[1] + '</span></a>' +
      '<a class="bk" href="/book-a-call" data-tru-cta="hub-' + C.k + '-book-' + where + '"><i>3 · TALK TO DAN</i><b>Book a free call</b><span>Bring your questions and your numbers</span></a>' +
      '<a class="ap" href="/apply-now" data-tru-cta="hub-' + C.k + '-apply-' + where + '"><i>4 · APPLY</i><b>Apply now</b><span>One application, one credit pull, 30+ lenders</span></a>';
    return d;
  }

  function top() {
    var hub = document.querySelector('.truhub'); if (!hub) return false;
    if (hub.querySelector('.tru-s4')) return true;
    var lead = hub.querySelector(':scope > p.lead') || hub.querySelector(':scope > h1');
    if (!lead) return true;
    var h = document.createElement('div'); h.className = 'tru-s4-h'; h.textContent = 'YOUR NEXT STEP';
    lead.parentNode.insertBefore(h, lead.nextSibling);
    h.parentNode.insertBefore(bar('top'), h.nextSibling);
    var cta = hub.querySelector(':scope > .cta');
    if (cta) { cta.parentNode.insertBefore(bar('bottom'), cta); cta.style.display = 'none'; }
    // empty skyline banner above the page
    var bn = document.querySelector('section.section-banner-inner');
    if (bn && !bn.innerText.trim()) bn.style.display = 'none';
    return true;
  }

  // Learn target: the page's first video (guide section or calculator explainer), else the guide itself
  function learnTarget() {
    var g = document.getElementById(C.guide);
    var v = (g && g.querySelector('.tru-vid, iframe, .tcv-wrap')) || document.querySelector('.truhub .tcv-wrap, .truhub #tru-wbc, .tru-vid');
    var t = v || g; if (!t) return false;
    if (!document.getElementById('tru-learn')) { var m = document.createElement('span'); m.id = 'tru-learn'; m.style.cssText = 'display:block;position:relative;top:-90px'; t.parentNode.insertBefore(m, t); }
    return true;
  }

  function foldGuide() {
    var g = document.getElementById(C.guide); if (!g || g.getAttribute('data-s4')) return !!g;
    var kids = [].slice.call(g.children);
    if (kids.filter(function (k) { return k.tagName === 'H2'; }).length < 2) return false; // still building
    g.setAttribute('data-s4', '1');
    var groups = [], cur = null;
    kids.forEach(function (k) {
      if (k.tagName === 'H2' && k.textContent.trim()) { cur = { h: k, n: [] }; groups.push(cur); }
      else if (cur) cur.n.push(k);
    });
    groups.forEach(function (gr) {
      var hasVid = gr.n.some(function (n) { return n.matches && (n.matches('.tru-vid, iframe') || n.querySelector('.tru-vid, iframe')); });
      var isFaq = gr.n.filter(function (n) { return n.tagName === 'DETAILS'; }).length >= 2 || /question/i.test(gr.h.textContent);
      if (hasVid || isFaq || !gr.n.length) return;
      var d = document.createElement('details'); d.className = 'tru-gf';
      var s = document.createElement('summary'); gr.h.parentNode.insertBefore(d, gr.h); s.appendChild(gr.h); d.appendChild(s);
      var b = document.createElement('div'); b.className = 'gb'; gr.n.forEach(function (n) { if (!/^(SCRIPT|STYLE)$/.test(n.tagName)) b.appendChild(n); }); d.appendChild(b);
    });
    return true;
  }

  // open a folded section when a link or #hash points inside it
  function openFor(id) { var t = id && document.getElementById(id); var d = t && t.closest && t.closest('details.tru-gf'); if (d) d.open = true; }
  window.addEventListener('hashchange', function () { openFor(location.hash.slice(1)); });

  var n = 0, a = false, b = false, c = false;
  (function poll() {
    try { a = a || top(); } catch (e) { a = true; }
    try { b = b || learnTarget(); } catch (e) { b = true; }
    // fold only after the guide has finished drawing (give its script ~1.5s)
    if (n > 7) { try { c = c || foldGuide(); } catch (e) { c = true; } }
    if (a && b && c) { if (location.hash) openFor(location.hash.slice(1)); return; }
    if (++n < 60) setTimeout(poll, 200);
  })();
})();
