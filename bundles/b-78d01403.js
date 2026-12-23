/* TRU add-on bundle 78d01403 (built Dec 23, 2026 for loader tru-site-v127; pages: /wealth-builder). The add-ons below are the exact files at the commits the loader names, in loader order, each wrapped so one error cannot stop the rest:
 - ee9d21b088a8e50558d156332923f0cccec49fa9:addons/nav-simple-v1.js
 - 1bf7c120b34c10878f53682095c9dd793f1e4b85:addons/phone-swap-v2.js
 - 944c0affe736c5c1a0ced79e166bd421dde3c568:addons/wb-3step-v3.js
 - 0591d12f943f5b5cd44c343deba581c23446973c:addons/site-fixes-dec11-v1.js
 - d3d0fead5df1dba8073fae46061a81cb7804c3cd:addons/wb-seo-v2.js
 - 2c78b07eb320cf0dea5947ad140f90fb9b120453:addons/wb-polish-v2.js
 - 838408b07b6bd18703d0e5d0b86e0e817370a472:addons/site-fixes-dec12-v7.js
 - 1e23268b9467dfde28d2efe7454d2d22081c013d:addons/program-steps-v1.js
 - d8caeb6d37ed2833ce5e14fcae32cf0e8b9a0886:addons/booking-links-v2.js
 - c6d5949ecaed8fda0f8e8b022a9a90d3389a82d5:addons/calc-overlay-v1.js
 - 23c96ad4c5f325169db8b24c950d3ea7f1798a91:addons/buyer-path-v8.js
 - 300be406e8cec77744fda3b2ab0960f600619b6b:addons/rates-daily-v2.js
 - 6effdcd61408a5457f892beec8618bb16715092d:addons/calc-next-v3.js
 - 8d4e63378f308ac43d1044f64fed344c66707a99:addons/contact-links-v1.js
 - a1afc2a025edab24049630b0738bf1f3bd8ff34a:addons/first-screen-v1.js
 - 1dab15d44f7dac96861780359c62920ff227936b:addons/nav-hover-v1.js
 - 7faa3da6abbdac0d991d88e8c68d77d4dd9bcbdc:addons/find-start-v1.js
 - edaeb80d5076fd518e8aa06922cfb09bd01ec17a:addons/ux-fixes-dec13-v1.js
 - 021847ac16b46fbb7273ea5fea641b75c807f901:addons/reviews-near-cta-v1.js
 - d8fb287e76d8f9010714dbfff784a590d73aeda5:addons/homeowner-path-v6.js
 - a00ede038632606594ecba03f1c69cb4eb8b285b:addons/investor-path-v1.js
 - 5d45ae55b552823bb821613653656aa2faa331c9:addons/funnel-v3.js
 - 7a3c8ada6ebcfade312459cd75c3aa34f97ef2aa:addons/dan-title-v1.js
 - 8c230ddd2f8507846f5b98b676100d20c159dde2:addons/app-ctas-v2.js
 - 838408b07b6bd18703d0e5d0b86e0e817370a472:addons/behavior-fixes-dec23-v1.js */

;try{
/* TRU NAV SIMPLE v1 (Dec 12, 2026) - every page. Replaces nav-programs-v1 (the 4 gold pills).
 Dan's goal: easy to find by audience - Buyers, Homeowners, Investors - then learn, run the numbers, talk, apply.
 Top menu goes from 4 pills + 6 drop-downs (~55 links) to 5 tabs:
   Buy a Home | I Own a Home | Investors | Tools & Videos | Learn & About
 - "I Own a Home" (was Refinance & Equity) leads with Wealth Builder (#1 tag), then 5-Day HELOC, All HELOC & Home
   Equity Programs and Rate Watch, which were separate pills.
 - Tools & Videos (was Free Tools) also holds Videos, Blog, MBS Pulse and TRU Indicators.
 - Learn & About is split into "Learn" and "About Dan" groups.
 - Header: "Request an Appointment" becomes "Book a free call" (/book-a-call); "Ask Dan" (a second contact page) is hidden.
 It only moves the existing LenderHomePage menu links (Design > Navigation stays as is); nothing is deleted.
 Hidden duplicates: the individual HELOC program links (all on the HELOC programs page), the Wealth Builder calculator
 link, "Meet Dan Frio, Loan Officer" (same as About Dan Frio) and the phone-only "Locate a Loan Officer".
 If the LHP menu changes shape, the script leaves it alone. Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truNavSimpleV1) return;
  window.__truNavSimpleV1 = true;
  var css = [
    '#navbar-top .navbar-nav:not(.tru-ns){visibility:hidden}',
    '#navbar-top li.tru-ns-hide{display:none!important}',
    '#navbar-top .tru-ns-h{display:block;padding:10px 16px 4px;font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#d4a24a;pointer-events:none}',
    '#navbar-top .tru-ns-h.tru-ns-sep{margin-top:6px;border-top:1px solid rgba(255,255,255,.18)}',
    '#navbar-top .tru-ns-tag{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:999px;background:#d4a24a;color:#0b2744;font-size:10px;font-weight:800;letter-spacing:.04em;vertical-align:1px}',
    '#navbar-top a.tru-ns-feat{font-weight:800!important;color:#f3d28d!important}',
    '@media (min-width:992px){#navbar-top .navbar-nav.tru-ns{justify-content:center!important;gap:10px}#navbar-top .navbar-nav.tru-ns>li>a.nav-link{font-size:16px;font-weight:700}}',
    '@media (max-width:991.98px){#navbar-top .navbar-nav.tru-ns>li>a.nav-link{font-size:17px;font-weight:700;padding-top:12px!important;padding-bottom:12px!important}#navbar-top .dropdown-menu a.tru-ns-feat{padding-left:16px!important}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'tru-nav-simple-v1'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function T(a) { return (a && a.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase(); }
  function H(a) { return ((a && a.getAttribute('href')) || '').split('?')[0].replace(/^https?:\/\/www\.therateupdate\.com/, ''); }
  function top(ul, test) { return [].slice.call(ul.children).filter(function (li) { var a = li.querySelector(':scope > a'); return a && test(T(a), H(a), li); })[0]; }
  function menu(li) { return li && li.querySelector(':scope > .dropdown-menu'); }
  function item(root, test) {
    return [].slice.call(root.querySelectorAll('.dropdown-menu > li')).filter(function (li) { var a = li.querySelector('a'); return a && test(T(a), H(a)); })[0];
  }
  function head(text, sep) { var li = document.createElement('li'); li.className = 'tru-ns-h' + (sep ? ' tru-ns-sep' : ''); li.setAttribute('role', 'presentation'); li.textContent = text; return li; }
  function rename(li, text) {
    var a = li.querySelector(':scope > a');
    for (var i = 0; i < a.childNodes.length; i++) if (a.childNodes[i].nodeType === 3 && a.childNodes[i].nodeValue.trim()) { a.childNodes[i].nodeValue = ' ' + text + ' '; return; }
    a.insertBefore(document.createTextNode(text), a.firstChild);
  }

  function header() {
    [].forEach.call(document.querySelectorAll('header a'), function (a) {
      if (a.closest('#navbar-top')) return;
      var t = T(a);
      if (t === 'request an appointment') { a.textContent = 'Book a free call'; a.setAttribute('href', '/book-a-call'); a.setAttribute('data-tru-cta', 'hdr-book'); }
      else if (t === 'ask dan') { a.style.display = 'none'; }
      else if (t === 'apply now' && !a.getAttribute('data-tru-cta')) a.setAttribute('data-tru-cta', 'hdr-apply');
    });
  }

  function run() {
    var ul = document.querySelector('#navbar-top .navbar-nav');
    if (!ul) return false;
    if (ul.classList.contains('tru-ns')) return true;
    var buy = top(ul, function (t) { return t === 'buy a home'; }),
        own = top(ul, function (t) { return /^refinance/.test(t); }),
        inv = top(ul, function (t) { return t === 'investors'; }),
        tools = top(ul, function (t) { return t === 'free tools'; }),
        learn = top(ul, function (t) { return /^learn/.test(t); }),
        wbPill = top(ul, function (t, h, li) { return /^wealth builder/.test(t) && !menu(li); }),
        heloc = top(ul, function (t) { return t === 'helocs' || t === 'heloc'; }),
        rwPill = top(ul, function (t, h) { return t === 'rate watch'; }),
        indPill = top(ul, function (t, h) { return /tru-pulse-survey/.test(h) || /tru indicators/.test(t); }),
        locate = top(ul, function (t) { return t === 'locate a loan officer'; });
    if (!buy || !own || !inv || !tools || !learn || !menu(own) || !menu(tools) || !menu(learn)) { ul.classList.add('tru-ns'); return true; }

    // I Own a Home
    rename(own, 'I Own a Home');
    var om = menu(own);
    var wb = item(own, function (t, h) { return /^\/wealth-builder$/.test(h); });
    var guide = item(own, function (t, h) { return h === '/homeowners'; });
    var five = item(own, function (t, h) { return h === '/5-day-heloc'; });
    var allHeloc = heloc && item(heloc, function (t) { return /^all heloc/.test(t); });
    var rw = item(tools, function (t, h) { return h === '/rate-watch'; });
    if (wb) {
      om.insertBefore(wb, om.firstChild);
      var wa = wb.querySelector('a'); wa.classList.add('tru-ns-feat'); wa.setAttribute('data-tru-cta', 'nav-wb');
      if (!wa.querySelector('.tru-ns-tag')) { var tg = document.createElement('span'); tg.className = 'tru-ns-tag'; tg.textContent = '#1'; tg.setAttribute('aria-hidden', 'true'); wa.appendChild(tg); }
    }
    var after = guide || wb;
    [five, allHeloc, rw].forEach(function (li) { if (li && after) { om.insertBefore(li, after.nextSibling); after = li; } });

    // Tools & Videos
    rename(tools, 'Tools & Videos');
    var tm = menu(tools);
    var wbCalc = item(tools, function (t, h) { return /wealth-builder#/.test(h); });
    if (wbCalc) wbCalc.classList.add('tru-ns-hide');
    tm.insertBefore(head('Free tools'), tm.firstChild);
    tm.appendChild(head('Videos & market news', true));
    ['/mortgage-rate-videos', '/blog'].forEach(function (p) { var li = item(learn, function (t, h) { return h === p; }); if (li) tm.appendChild(li); });
    var mbs = item(learn, function (t, h) { return /command\.therateupdate\.com/.test(h); }); if (mbs) tm.appendChild(mbs);
    if (indPill) {
      var ia = indPill.querySelector(':scope > a').cloneNode(true);
      ia.className = 'nav-link text-nowrap'; ia.textContent = 'TRU Indicators';
      var il = document.createElement('li'); il.className = 'nav-item'; il.appendChild(ia); tm.appendChild(il);
    }

    // Learn & About: two groups
    var lm = menu(learn);
    var meet = item(learn, function (t, h) { return /^\/loan-officer\/dan-frio$/.test(h); }); if (meet) meet.classList.add('tru-ns-hide');
    lm.insertBefore(head('Learn'), lm.firstChild);
    var about = item(learn, function (t, h) { return h === '/about-us'; });
    if (about) lm.insertBefore(head('About Dan', true), about);

    // hide the separate pills and duplicates
    [wbPill, heloc, rwPill, indPill, locate].forEach(function (li) { if (li) li.classList.add('tru-ns-hide'); });
    // keep the 5 tabs in order
    [buy, own, inv, tools, learn].forEach(function (li) { ul.appendChild(li); });
    ul.classList.add('tru-ns');
    return true;
  }
  function go() { try { run() || 0; } catch (e) { var u = document.querySelector('#navbar-top .navbar-nav'); if (u) u.classList.add('tru-ns'); } try { header(); } catch (e) {} }
  var tries = 0;
  (function poll() {
    var ok = false; try { ok = run(); } catch (e) { ok = true; var u = document.querySelector('#navbar-top .navbar-nav'); if (u) u.classList.add('tru-ns'); }
    if (ok) { try { header(); } catch (e) {} return; }
    if (++tries < 80) setTimeout(poll, 50);
  })();
  document.addEventListener('DOMContentLoaded', go);
  setTimeout(function () { var u = document.querySelector('#navbar-top .navbar-nav'); if (u) u.classList.add('tru-ns'); try { header(); } catch (e) {} }, 3000);
})();

}catch(e){try{console.warn('tru addon nav-simple-v1.js',e)}catch(x){}}

;try{
/* TRU PHONE SWAP v2 (Dec 10, 2026): v1 plus "Call or text" / "Call/text" next to the toll-free number now reads "Call" (the 844 line may not take texts). Was: TRU PHONE SWAP v1 (Dec 10, 2026): Dan's business phone is now (844) 775-5626. Rewrites any leftover (630) 360-3490 on the page (text, tel: links, aria labels, JSON-LD) to the new number, on load and for 15 seconds after, so content blocks and blog posts that still hold the old number show the new one. Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781 */
(function(){
  var RE=/\(630\)\s*360[\s.\-]?3490|\b630[\s.\-]360[\s.\-]3490\b/g, TEL=/(\+?1)?6303603490/g;
  function fixText(s){return s.replace(RE,'(844) 775-5626').replace(TEL,function(m,p){return (p||'')+'8447755626';});}
  function fixHref(s){return s.replace(/(tel:|sms:)(\+?1)?[\s.\-()]*630[\s.\-()]*360[\s.\-]*3490/gi,function(m,a,p){return a+(p||'')+'8447755626';}).replace(RE,'(844) 775-5626');}
  function walk(root){
    if(!root)return;
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false),n;
    while((n=w.nextNode())){
      var pe=n.parentNode&&n.parentNode.nodeName;
      if(pe==='SCRIPT'&&!(n.parentNode.type&&/ld\+json/.test(n.parentNode.type)))continue;
      if(pe==='STYLE')continue;
      var v=n.nodeValue;
      if(v&&(v.indexOf('3490')>-1)){var nv=fixText(v);if(nv!==v){n.nodeValue=nv;v=nv;}}
      if(v&&/call ?(or|\/) ?text/i.test(v)){
        var ctx=(n.parentNode&&n.parentNode.parentNode?n.parentNode.parentNode.textContent:v)||'';
        if(/775[\s.\-]?5626|775-LOAN/.test(ctx)){var nv2=v.replace(/\b(call) or text\b/gi,'$1').replace(/\b(call)\/text\b/gi,'$1');if(nv2!==v)n.nodeValue=nv2;}
      }
    }
    var els=(root.querySelectorAll?root.querySelectorAll('a[href*="3490"],[aria-label*="3490"],[title*="3490"],[content*="3490"],[value*="3490"],[data-phone]'):[]);
    for(var i=0;i<els.length;i++){
      var e=els[i];
      ['href','aria-label','title','content','value','data-phone'].forEach(function(a){var v=e.getAttribute(a);if(v&&v.indexOf('3490')>-1){var nv=(a==='href')?fixHref(v):fixText(v);if(nv!==v)e.setAttribute(a,nv);}});
    }
  }
  function run(){walk(document.body);var h=document.head;if(h){var s=h.querySelectorAll('script[type*="ld+json"],meta');for(var i=0;i<s.length;i++){if(s[i].nodeName==='META'){var c=s[i].getAttribute('content');if(c&&c.indexOf('3490')>-1)s[i].setAttribute('content',fixText(c));}else if(s[i].textContent.indexOf('3490')>-1){s[i].textContent=fixText(s[i].textContent);}}}}
  function start(){
    run();
    if(window.MutationObserver){
      var t=null,mo=new MutationObserver(function(){if(t)return;t=setTimeout(function(){t=null;run();},120);});
      mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
      setTimeout(function(){mo.disconnect();run();},15000);
    }
    window.addEventListener('load',run);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

}catch(e){try{console.warn('tru addon phone-swap-v2.js',e)}catch(x){}}

;try{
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

}catch(e){try{console.warn('tru addon wb-3step-v3.js',e)}catch(x){}}

;try{
/* TRU SITE FIXES DEC11 v1 (Dec 11, 2026) - three small fixes from PostHog Dec 2-11.
 1) Every page, desktop menu: in "Refinance & Equity" the Wealth Builder link had no left padding, so it sat out of
    line with the other items. All desktop dropdown links now get the same 16px padding.
 2) /rate-watch: 145 visitors, median 12 seconds on the page, about 3 in 100 clicked through to sign up. The
    "Start My Free Rate Alert" button was already on the first screen but small and navy; it is now larger and gold.
    Link unchanged (rw2.therateupdate.com). Clicks tagged data-tru-cta "rw-top".
 3) /wealth-builder: 160 visitors, median 23 seconds; only 2 reached Apply or Book a Call. Most arrive from YouTube,
    having just watched the show, and Step 1 was the 17-minute video again. Step 1 is now "Run my numbers" (the
    30-second estimate), with Apply now / Book a free call right under the result; the video is Step 2. Intro line,
    step buttons and step numbers updated to match. Nothing removed; FAQs, Learn More and schema unchanged.
 Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
var P=location.pathname.replace(/\/+$/,"")||"/";
function css(t){var s=document.createElement("style");s.textContent=t;(document.head||document.documentElement).appendChild(s)}
function ready(f){if(document.readyState!=="loading")f();else document.addEventListener("DOMContentLoaded",f)}

/* 1) menu alignment, desktop only */
css("@media (min-width:992px){#navbar-top .dropdown-menu .nav-link{padding-left:16px!important;padding-right:16px!important}}");

/* 2) Rate Watch top button */
if(P==="/rate-watch"){
 css("a.tru-rw-big{display:inline-block!important;background:#C9A227!important;color:#103860!important;font-size:20px!important;font-weight:800!important;padding:16px 34px!important;border-radius:10px!important;border:0!important;box-shadow:0 8px 20px rgba(16,56,96,.22)!important;text-decoration:none!important;transition:transform .15s}a.tru-rw-big:hover{transform:translateY(-2px)}@media (max-width:767px){a.tru-rw-big{display:block!important;font-size:18px!important;padding:15px 18px!important;text-align:center}}");
 ready(function(){
  var a=[].slice.call(document.querySelectorAll("a")).filter(function(x){return /Start My Free Rate Alert/.test(x.textContent)})[0];
  if(a){a.classList.add("tru-rw-big");if(!a.getAttribute("data-tru-cta"))a.setAttribute("data-tru-cta","rw-top")}
 });
 return;
}

/* 3) Wealth Builder: run my numbers first */
if(P!=="/wealth-builder")return;
css(".tru-wbrf{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.tru-wbrf a{display:inline-block;padding:11px 18px;border-radius:8px;font-weight:800;font-size:15px;text-decoration:none!important}.tru-wbrf a.ap{background:#178a4c;color:#fff!important}.tru-wbrf a.bk{background:#fff;color:#0f2a4a!important;border:2px solid #0f2a4a}@media (max-width:600px){.tru-wbrf a{flex:1 1 100%;text-align:center}}");
function wb(){
 var run=document.getElementById("wb3-run"),watch=document.getElementById("wb3-watch"),nav=document.getElementById("wb3-steps");
 if(!run||!watch||!nav)return false;
 if(run.getAttribute("data-first"))return true;run.setAttribute("data-first","1");
 watch.parentNode.insertBefore(run,watch);
 var rn=run.querySelector(".wb3-h .wb3-num");if(rn)rn.textContent="1";
 var wn=watch.querySelector(".wb3-h .wb3-num");if(wn)wn.textContent="2";
 var wl=watch.querySelector(".wb3-h b");if(wl)wl.textContent="STEP 2 · WATCH HOW IT WORKS (17 MIN)";
 var wx=watch.querySelector('a[data-wb3="watch-next"]');if(wx){wx.setAttribute("href","#wb3-next");wx.textContent="Next: Get your TRU Rate ↓"}
 var aW=nav.querySelector('[data-wb3="nav-watch"]'),aR=nav.querySelector('[data-wb3="nav-run"]');
 if(aW&&aR){nav.insertBefore(aR,aW);var s1=aR.querySelector("span"),s2=aW.querySelector("span");if(s1)s1.textContent="1";if(s2)s2.textContent="2"}
 var rx=run.querySelector('a[data-wb3="run-next"]');
 if(rx&&!run.querySelector(".tru-wbrf")){var d=document.createElement("div");d.className="tru-wbrf";
  d.innerHTML='<a class="ap" href="/apply-now" data-tru-cta="wb-run-apply">Apply now</a><a class="bk" href="/book-a-call" data-tru-cta="wb-run-call">Book a free call</a>';
  rx.parentNode.insertBefore(d,rx.nextSibling)}
 var sub=document.querySelector(".wbl-sub");
 if(sub&&/Watch this first/.test(sub.textContent))sub.innerHTML="Planning to refinance? <b>Run your numbers first.</b> In 30 seconds, see what the Wealth Builder could save you. Then watch Dan explain how it works, who it fits and who should skip it.";
 return true;
}
var tries=0;(function poll(){if(wb()||++tries>60)return;setTimeout(poll,250)})();
}();

}catch(e){try{console.warn('tru addon site-fixes-dec11-v1.js',e)}catch(x){}}

;try{
/* TRU WB SEO v2 (Dec 23, 2026; v2: adds a "Watch the full documentary" link to /wealth-builder-documentary under the video and in Learn More, so Google finds the new watch page) - /wealth-builder only. Search Console (90 days): "wealth builder mortgage" 135 impressions at
   position 13.9, "wealth builder heloc" 5.3, "wealth builder loan" 8.6, "wealth builder program" 18.2 - but the page never used
   the phrase "Wealth Builder Mortgage". This:
   1) meta description + og/twitter descriptions lead with "Wealth Builder mortgage" (title itself is set in site-fixes-dec12-v6)
   2) H1 reads "The Wealth Builder Mortgage: ..." (was "The Wealth Builder Program: ...")
   3) the old calculator heading inside the folded full calculator becomes an H3 with its own wording, so the page no longer
      has two "Run Your Numbers" H2s
   4) the "30-Second Answer" moves out of its fold to the top of Learn More, visible - a short, snippet-ready answer
   5) hidden template headings ("How Can We Help You Today?", "Your Next Step", hidden final CTA) stop being H2s
   No features, forms, calculators or links are changed. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truWbSeoV2) return; window.__truWbSeoV2 = true;
  if ((location.pathname || '/').replace(/\/+$/, '') !== '/wealth-builder') return;

  var DESC = 'The Wealth Builder mortgage is a first-lien HELOC that can pay off a home in about 9 years. Run your numbers free, no credit pull, then apply or book a call.';
  var H1 = 'The Wealth Builder Mortgage: A First-Lien HELOC That Pays Off Your Home Faster';

  function meta() {
    [['name', 'description'], ['property', 'og:description'], ['name', 'twitter:description']].forEach(function (a) {
      var m = document.querySelector('meta[' + a[0] + '="' + a[1] + '"]');
      if (!m) { m = document.createElement('meta'); m.setAttribute(a[0], a[1]); document.head.appendChild(m); }
      if (m.getAttribute('content') !== DESC) m.setAttribute('content', DESC);
    });
  }
  function h1() {
    var h = document.querySelector('#tru-wblean h1') || document.querySelector('h1');
    if (h && /Wealth Builder Program/.test(h.textContent) && h.textContent.trim() !== H1) h.textContent = H1;
  }
  function swap(el, tag) {
    var n = document.createElement(tag);
    for (var i = 0; i < el.attributes.length; i++) n.setAttribute(el.attributes[i].name, el.attributes[i].value);
    while (el.firstChild) n.appendChild(el.firstChild);
    el.parentNode.replaceChild(n, el);
    return n;
  }
  function headings() {
    var c = document.getElementById('wb-calc');
    if (c && c.tagName === 'H2') {
      c = swap(c, 'h3');
      c.textContent = 'Full Calculator: Add Car Loans, Credit Cards and Other Debts';
    }
    [].forEach.call(document.querySelectorAll('h2'), function (h) {
      var t = h.textContent.trim();
      var hidden = !h.offsetParent && !h.closest('details');
      if (hidden && (/^How Can We Help You Today/.test(t) || /^Your Next Step$/.test(t) || h.closest('.wbl-final'))) {
        swap(h, 'p').setAttribute('data-tru-was', 'h2');
      }
    });
  }
  function quick() {
    var learn = document.getElementById('wb3-learn'), q = document.querySelector('.wbl-quick');
    if (!learn || !q || q.getAttribute('data-wb-seo')) return !!(learn && q);
    q.setAttribute('data-wb-seo', '1');
    q.style.cssText += ';background:#f4f7fb;border:1px solid #dfe6ef;border-radius:12px;padding:16px 20px;margin:12px 0 18px';
    var head = learn.querySelector('h2');
    learn.insertBefore(q, head ? head.nextSibling : learn.firstChild);
    return true;
  }

  function docLink() {
    var DOC = '/wealth-builder-documentary';
    if (document.querySelector('a[data-wb-doc]')) return true;
    var v = document.getElementById('wbl-video') || document.getElementById('wb3-watch');
    if (!v) return false;
    var p = document.createElement('p');
    p.style.cssText = 'margin:12px 0 0;font-size:15px';
    p.innerHTML = '<a data-wb-doc="1" data-tru-cta="wb-doc-link" href="' + DOC + '" style="color:#0f2a4a;font-weight:700">Watch the full Wealth Builder documentary on its own page, with chapters and a written summary &rarr;</a>';
    v.parentNode.insertBefore(p, v.nextSibling);
    var learn = document.getElementById('wb3-learn');
    if (learn) {
      var q = document.createElement('p');
      q.style.cssText = 'margin:6px 0 14px;font-size:15px';
      q.innerHTML = '<a data-wb-doc="2" data-tru-cta="wb-doc-link2" href="' + DOC + '" style="color:#0f2a4a;font-weight:700">Wealth Builder Mortgage Documentary: chapters, key numbers and risks &rarr;</a>';
      var h = learn.querySelector('h2'); learn.insertBefore(q, h ? h.nextSibling : learn.firstChild);
    }
    return true;
  }

  var n = 0;
  (function poll() {
    try { meta(); } catch (e) {}
    try { h1(); } catch (e) {}
    try { headings(); } catch (e) {}
    try { quick(); } catch (e) {}
    try { docLink(); } catch (e) {}
    if (++n < 40) setTimeout(poll, 400);
  })();
})();

}catch(e){try{console.warn('tru addon wb-seo-v2.js',e)}catch(x){}}

;try{
/* TRU WB POLISH v2 (Dec 12, 2026) - /wealth-builder only. Replaces wb-polish-v1. Dan: Step 1 was confusing.
 1) Step 1 reads as "enter YOUR numbers": eyebrow "STEP 1 · ENTER YOUR NUMBERS", "Your ..." labels, gold-outlined boxes,
    and the boxes start EMPTY with gray examples (pre-filled sample numbers made it look already done).
    Until all 3 money boxes are filled, the result panel says "Your TRU Numbers will appear here".
 2) Debts are front and center: a highlighted gold box inside the form, "Have car loans, credit cards or student
    loans? Add them", with total balance + total monthly payments. The estimate pays off mortgage + those debts
    (balance added, their monthly payments added to the money working against the balance).
 3) Result panel "YOUR TRU NUMBERS": payoff years, what is working against the balance, "About $X less interest*"
    (mortgage only, same 6.99% demo rate both sides; hidden when debts are added because their rates are unknown).
 4) Strongest next step for an unfamiliar product: gold "Review My Numbers With Dan (free call)" first, green
    "Apply now" second, then "Watch how it works first (17 min)". data-tru-cta wb-run-review / wb-run-apply / wb-run-watch.
 5) Kept from v1: $ and commas as people type, years-left box, "household" pay, step-bar "Your next step" chip,
    closer-look message when spending >= pay. The folded full calculator is renamed "advanced calculator".
 Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
var P=location.pathname.replace(/\/+$/,"");if(P!=="/wealth-builder")return;
var RATE=0.0699;
var s=document.createElement("style");
s.textContent=[
".wb4-m{position:relative;display:block}.wb4-m>i{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-style:normal;font-size:20px;font-weight:500;color:#13233a;pointer-events:none}.wb4-m>input{padding-left:30px!important}",
"#wb3-run a[data-wb3=run-next],#wb3-run .tru-wbrf{display:none!important}",
"#wb3-run .wb5-eye{display:inline-block;background:#e0b445;color:#0f2a4a;font-size:12px;font-weight:800;letter-spacing:.1em;padding:5px 10px;border-radius:6px;margin:0 0 8px}",
"#wb3-run .wb5-sub{margin:-6px 0 16px;color:#4a5a70;font-size:15px}",
"#wb3-run .wb3-in input{border:2px solid #e0b445!important;background:#fffdf6!important}",
"#wb3-run .wb3-in input:focus{outline:none;border-color:#0f2a4a!important;box-shadow:0 0 0 3px rgba(224,180,69,.35)}",
"#wb3-run .wb3-in input::placeholder{color:#a3adba;font-weight:400}",
"#wb5-debt{border:2px dashed #e0b445;background:#fff8e6;border-radius:12px;padding:14px 14px 12px}",
"#wb5-debt .h{display:flex;align-items:flex-start;gap:10px;margin:0 0 10px}",
"#wb5-debt .h b{display:block;font-size:17px;font-weight:800;color:#0f2a4a;line-height:1.25}",
"#wb5-debt .h small{display:block;font-size:13px;color:#6b5a2a;margin-top:2px}",
"#wb5-debt .ic{flex:none;width:34px;height:34px;border-radius:8px;background:#0f2a4a;color:#e0b445;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px}",
"#wb5-debt .row{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
"#wb5-debt label{font-size:13.5px!important}",
"#wb5-debt input{font-size:18px!important;padding:10px 12px 10px 28px!important}",
"@media(max-width:600px){#wb5-debt .row{grid-template-columns:1fr}}",
".wb3-out .k{font-size:13px!important}",
".wb3-out .sv{font-size:22px;font-weight:800;color:#e0b445;margin-top:4px}",
".wb3-out .wait{font-size:26px;font-weight:800;line-height:1.2;color:#fff}",
".wb3-out .wait-s{font-size:15px;color:#cfdbea;margin-top:6px}",
"#wb5-cta{display:none;flex-direction:column;gap:10px;margin-top:14px}",
"#wb5-cta.on{display:flex}",
"#wb5-cta a{text-decoration:none!important;border-radius:10px;text-align:center;font-weight:800}",
"#wb5-cta a.rv{background:#e0b445;color:#0f2a4a!important;font-size:18px;padding:15px 16px;box-shadow:0 6px 16px rgba(0,0,0,.25)}",
"#wb5-cta a.rv small{display:block;font-size:12.5px;font-weight:600;color:#3d3216;margin-top:2px}",
"#wb5-cta a.ap{background:#13804a;color:#fff!important;font-size:16px;padding:12px 16px}",
"#wb5-cta a.wt{background:transparent;color:#cfdbea!important;font-size:14.5px;font-weight:600;text-decoration:underline!important;padding:2px}",
"#wb3-steps a.wb4-next{background:#13804a!important;color:#fff!important}"
].join("");
(document.head||document.documentElement).appendChild(s);
function money(n){return "$"+Math.round(n).toLocaleString("en-US")}
function num(el){return el?(+(String(el.value).replace(/[^0-9.]/g,""))||0):0}
function fmt(el){var v=String(el.value).replace(/[^0-9]/g,"");el.value=v?(+v).toLocaleString("en-US"):""}
function moneyInput(id,ph){var w=document.createElement("span");w.className="wb4-m";w.innerHTML='<i>$</i><input id="'+id+'" type="text" inputmode="numeric" autocomplete="off" placeholder="'+ph+'">';return w}
function go(){
 var run=document.getElementById("wb3-run");
 if(!run||!run.getAttribute("data-first")||!run.querySelector(".tru-wbrf"))return false;
 if(run.getAttribute("data-wb5"))return true;run.setAttribute("data-wb5","1");
 // heading: eyebrow + subline (H2 text kept for Google)
 var hd=run.querySelector(".wb3-h");
 if(hd){var eye=document.createElement("div");eye.className="wb5-eye";eye.textContent="STEP 1 · ENTER YOUR NUMBERS";hd.parentNode.insertBefore(eye,hd);
  var sub=document.createElement("p");sub.className="wb5-sub";sub.textContent="Use your real numbers to see your TRU Numbers. 30 seconds, no credit pull, no contact info needed.";hd.parentNode.insertBefore(sub,hd.nextSibling)}
 // money boxes: empty, with examples
 var box={},PH={"wb3-b":"e.g. 300,000","wb3-p":"e.g. 8,500","wb3-s":"e.g. 5,000"};
 var LB={"wb3-b":"Your mortgage balance","wb3-p":"Your monthly household take-home pay","wb3-s":"Your monthly spending, including car and card payments (not your mortgage)"};
 ["wb3-b","wb3-p","wb3-s"].forEach(function(id){
  var o=document.getElementById(id);if(!o)return;
  var lab=o.closest("label");var w=moneyInput("wb5-"+id.slice(4),PH[id]);
  o.parentNode.replaceChild(w,o);box[id]=w.querySelector("input");
  if(lab&&lab.firstChild&&lab.firstChild.nodeType===3)lab.firstChild.nodeValue=LB[id];
 });
 var bl=box["wb3-b"].closest("label");
 var yl=document.createElement("label");
 yl.innerHTML='Years left on your mortgage<input id="wb4-y" type="text" inputmode="numeric" autocomplete="off" placeholder="e.g. 25">';
 bl.parentNode.insertBefore(yl,bl.nextSibling);
 var Y=document.getElementById("wb4-y");
 // highlighted debt box at the end of the inputs
 var inCol=bl.parentNode;
 var dbx=document.createElement("div");dbx.id="wb5-debt";
 dbx.innerHTML='<div class="h"><span class="ic">+</span><span><b>Have car loans, credit cards or student loans? Add them.</b><small>Most families do. The Wealth Builder can pay these off along with your mortgage. Optional.</small></span></div><div class="row"><label>Total balance of those debts</label><label>Total monthly payments on them</label></div>';
 var dl=dbx.querySelectorAll("label");
 dl[0].appendChild(moneyInput("wb5-db","e.g. 35,000"));dl[1].appendChild(moneyInput("wb5-dp","e.g. 900"));
 inCol.appendChild(dbx);
 var DB=document.getElementById("wb5-db"),DP=document.getElementById("wb5-dp");
 // result panel
 var out=document.getElementById("wb3-res");
 var cta=document.createElement("div");cta.id="wb5-cta";
 cta.innerHTML='<a class="rv" href="/book-a-call" data-tru-cta="wb-run-review">Review My Numbers With Dan<small>Free call. Bring these numbers; Dan checks them against your real TRU Rate.</small></a>'+
  '<a class="ap" href="/apply-now" data-tru-cta="wb-run-apply">Apply now: one application, 30+ lenders</a>'+
  '<a class="wt" href="#wb3-watch" data-tru-cta="wb-run-watch">Not sure yet? Watch how it works first (17 min)</a>';
 out.parentNode.insertBefore(cta,out.nextSibling);
 function calc(){
  var filled=box["wb3-b"].value&&box["wb3-p"].value&&box["wb3-s"].value;
  if(!filled){
   out.innerHTML='<div class="k">YOUR TRU NUMBERS</div><div class="wait">Your TRU Numbers will appear here</div><div class="wait-s">Fill in your mortgage balance, take-home pay and monthly spending. Add any car, card or student loan debt too.</div>';
   cta.classList.remove("on");return}
  cta.classList.add("on");
  var M=num(box["wb3-b"]),D=num(DB),Pm=num(DP),B=M+D,S=num(box["wb3-p"])-num(box["wb3-s"])+Pm,
      yrs=Math.min(40,Math.max(1,num(Y)||30)),r=RATE/12,N=yrs*12;
  var n=0;if(B>0&&S>r*B)n=-Math.log(1-r*B/S)/Math.log(1+r);
  if(n>0&&(D>0||n<N)){
   var line='<div class="k">YOUR TRU NUMBERS</div><div class="y">'+(n/12).toFixed(1)+' years</div>';
   if(D>0){
    line+='<div class="s">to pay off your mortgage <b>and</b> '+money(D)+' in other debts, with '+money(S)+' a month working against everything'+(n<N?', instead of '+yrs+' years left on your mortgage alone.':'.')+'</div>'+
     '<div class="s" style="font-size:13.5px;margin-top:6px">Dan can compare the interest on your car, card and student loans on a free call.</div>';
   }else{
    var pmt=M*r/(1-Math.pow(1+r,-N)),stdInt=pmt*N-M,bal=M,wbInt=0;
    for(var m=0;m<600&&bal>0.005;m++){var i=bal*r;wbInt+=i;bal=bal+i-S}
    var saved=Math.max(0,stdInt-wbInt);
    line+='<div class="s">instead of '+yrs+' years left on your mortgage, with '+money(S)+' a month working against your balance.</div>'+(saved>=1000?'<div class="sv">About '+money(Math.round(saved/1000)*1000)+' less interest*</div>':'');
   }
   out.innerHTML=line;
  }else{
   out.innerHTML='<div class="k">YOUR TRU NUMBERS</div><div class="y" style="font-size:26px">Your numbers need a closer look.</div>'+
    '<div class="s">'+(B>0&&S>r*B?'At these numbers the Wealth Builder would not beat the '+yrs+' years left on your mortgage. ':'What is left over each month is too small for this quick estimate. ')+'Book a call and Dan will look at your other options with you.</div>';
  }
 }
 var touched=false;
 function nudge(){
  if(touched)return;touched=true;
  var nav=document.getElementById("wb3-steps"),aR=nav&&nav.querySelector('[data-wb3="nav-run"]');
  if(aR){aR.className="wb4-next";aR.setAttribute("href","#wb3-next");aR.setAttribute("data-wb3","nav-next-after-run");
   aR.innerHTML='<span>✓</span>Your next step<small>Apply or book a call</small>';
   var aN=nav.querySelector('[data-wb3="nav-next"]');if(aN)aN.style.display="none";
   nav.style.gridTemplateColumns="repeat(2,minmax(0,1fr))";}
 }
 [box["wb3-b"],box["wb3-p"],box["wb3-s"],DB,DP].forEach(function(el){if(el)el.addEventListener("input",function(){fmt(el);calc();nudge()})});
 Y.addEventListener("input",function(){Y.value=String(Y.value).replace(/[^0-9]/g,"").slice(0,2);calc();nudge()});
 var f=run.querySelector(".wb3-fine");
 if(f)f.innerHTML="Estimate for illustration only. It uses a "+(RATE*100).toFixed(2)+"% demo rate and assumes your leftover cash goes against the balance every month. *The interest comparison is for your mortgage only, at the same demo rate on both sides. It is not a quote or a commitment to lend. Wealth Builder rates are variable; you get your TRU Rate after you apply or book a consultation.";
 var fs=run.querySelector("#wb3-full>summary b");if(fs)fs.textContent="Want lender-by-lender detail? Open the advanced calculator";
 calc();
 return true;
}
var t=0;(function poll(){if(go()||++t>80)return;setTimeout(poll,250)})();
}();

}catch(e){try{console.warn('tru addon wb-polish-v2.js',e)}catch(x){}}

;try{
/* site-fixes v6 (Dec 23, 2026): /wealth-builder title now leads with "Wealth Builder Mortgage". */
/* TRU SITE FIXES DEC12 v3 (Dec 12, 2026) - every page. v2 + shorter page titles (4). Replaces v1/v2.
 From the Dec 12 site review:
 1) Dead calculator apps. Two Lovable apps the site links to now show "Project not found":
      truhomebuyerapp.lovable.app -> tru-home-buyer.lovable.app (Home Buyer qualification tool; /home-buyers,
        /no-closing-cost-mortgage, /down-payment-strategies "See what you can afford")
      dscr8units.lovable.app      -> tru-dscr-5-8-units.lovable.app (5-8 Unit & Mixed-Use Program Match;
        /investment-property-loans, /mortgage-calculators, /dscr-5-8-units link + banner image)
    Links, images and backgrounds are repointed, including ones other scripts add after load.
 2) Dan's rule: never "plunge". /blog/wait-big-tech-pays-taxes-why-2025-looks-so-different: "tax bills plunge" -> "tax bills drop".
 3) Dan's rule: AOL is not claimed (Nov 28, 2026). /in-the-news: intro, outlet pill and NewsNation card (from v1).
 4) Titles Google cuts off (over ~65 characters) shortened on 7 pages; og:title updated to match.
 Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truFixesDec12v3) return; window.__truFixesDec12v3 = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var MAP = [[/\/\/truhomebuyerapp\.lovable\.app/g, '//tru-home-buyer.lovable.app'],
             [/\/\/dscr8units\.lovable\.app/g, '//tru-dscr-5-8-units.lovable.app']];
  var TEST = /\/\/(truhomebuyerapp|dscr8units)\.lovable\.app/;
  function fixStr(s) { MAP.forEach(function (m) { s = s.replace(m[0], m[1]); }); return s; }
  function fixEl(e) {
    ['href', 'src', 'srcset', 'data-src', 'style'].forEach(function (a) {
      var v = e.getAttribute && e.getAttribute(a);
      if (v && TEST.test(v)) e.setAttribute(a, fixStr(v));
    });
  }
  function sweep(root) {
    if (!root || !root.querySelectorAll) return;
    if (root.nodeType === 1) fixEl(root);
    [].forEach.call(root.querySelectorAll('[href*="lovable.app"],[src*="lovable.app"],[srcset*="lovable.app"],[data-src*="lovable.app"],[style*="lovable.app"]'), fixEl);
  }

  function textFix(re, rep, scope) {
    var root = scope || document.body; if (!root) return false;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t, hit = false;
    while ((t = w.nextNode())) if (re.test(t.nodeValue)) { t.nodeValue = t.nodeValue.replace(re, rep); hit = true; }
    return hit;
  }


  // v5: an older bundle script on /first-time-home-buyer and /down-payment-assistance hides every <li> that
  // contains a /loan-estimate-review link - which also hid the whole "Tools & Videos" menu tab. Restore top-level tabs.
  function navFix() {
    [].forEach.call(document.querySelectorAll('#navbar-top .navbar-nav > li, #navbar-top > ul > li'), function (li) {
      if (li.style.display === 'none' && !li.classList.contains('tru-ns-hide')) li.style.display = '';
    });
  }

  function aol() {
    var root = document.getElementById('tru-news'); if (!root) return false;
    textFix(/,\s*AOL and The Hill/, ' and The Hill', root);
    [].forEach.call(root.querySelectorAll('span, a'), function (e) {
      if (e.textContent.trim() !== 'AOL') return;
      if (e.tagName === 'A' && e.parentElement) {
        var p = e.parentElement, prev = e.previousSibling;
        if (prev && prev.nodeType === 3 && /\s+and\s+$/.test(prev.nodeValue)) prev.nodeValue = prev.nodeValue.replace(/\s+and\s+$/, '');
        p.removeChild(e);
        var texts = [].filter.call(p.childNodes, function (n) { return n.nodeType === 3 && /^,\s*$/.test(n.nodeValue); });
        if (texts.length) texts[texts.length - 1].nodeValue = ' and ';
      } else e.style.display = 'none';
    });
    return true;
  }

  var B = ' | The Rate Update';
  // v7 (Dec 23, 2026): titles rewritten from Search Console queries (28 days). The page's own LenderHomePage title
  // ends in "- The Frio Team"; these replace it with the query wording plus " | The Rate Update".
  var TITLES = {
    '/loan-programs/usda-loans': 'USDA Eligibility 2026: Address Map & Income Limits',
    '/wealth-builder': 'Wealth Builder Mortgage: First-Lien HELOC & Velocity Banking',
    '/fha-refinance': 'FHA Cash-Out Refinance 2026: 80% LTV Rules & Calculator',
    '/renovation-loans': 'HomeStyle vs FHA 203(k) Renovation Loans 2026',
    '/homeowners-insurance': 'Illinois Homeowners Insurance 2026: Average Cost & Rates',
    '/reverse-mortgage-calculator': 'Reverse Mortgage Calculator: How Much Can I Get? (HECM)',
    '/fha-streamline-calculator': 'FHA Streamline Refinance Calculator 2026 + MIP Refund',
    '/dscr-cash-out-refinance': 'DSCR Cash-Out Refinance: Max LTV, Seasoning & Rates',
    '/mortgage-basics/credit': 'Mortgage Credit Score 2026: What FHA, VA & Conventional Need'
  };
  function title() {
    var t = TITLES[P]; if (!t) return;
    t = t + B;
    if (document.title !== t) document.title = t;
    [].forEach.call(document.querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]'), function (m) { if (m.content !== t) m.content = t; });
  }
  var n = 0;
  (function poll() {
    try { title(); } catch (e) {}
    try { sweep(document); } catch (e) {}
    if (P === '/in-the-news') { try { aol(); } catch (e) {} }
    try { navFix(); } catch (e) {}
    try { [[/Free 15-Minute Call/, 'Free Call'], [/15-Minute Call/, 'Free Call'], [/\b([Aa]) 15-minute call/, '$1 free call'], [/15-minute call/, 'free call']].forEach(function (r) { var k = 0; while (k++ < 20 && textFix(r[0], r[1])) {} }); } catch (e) {}
    if (P === '/compare-loan-estimates') { try { [].forEach.call(document.querySelectorAll('a.tt-feat strong'), function (s) { if (s.textContent.trim() === 'AOL') s.parentNode.removeChild(s); }); } catch (e) {} }
    if (P === '/blog/wait-big-tech-pays-taxes-why-2025-looks-so-different') { try { textFix(/tax bills plunge/g, 'tax bills drop'); } catch (e) {} }
    if (++n < 30) setTimeout(poll, 400);
  })();
  try {
    var mo = new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, sweep); }); });
    var start = function () { mo.observe(document.documentElement, { childList: true, subtree: true }); setTimeout(function () { mo.disconnect(); }, 20000); };
    start();
  } catch (e) {}
})();

}catch(e){try{console.warn('tru addon site-fixes-dec12-v7.js',e)}catch(x){}}

;try{
/* TRU PROGRAM STEPS v1 (Dec 12, 2026) - program pages (FHA, VA, DSCR, refinance, reverse, etc.). Step 4 of the
 site simplification: the same 4 choices as the audience guides - Learn, Run the numbers, Talk to Dan, Apply.
 A Dec 12 check found no Apply or Book button on the first screen of these pages.
 - A compact 4-choice bar goes right under each page's H1 and intro line, and a full bar sits above the footer.
 - Learn jumps to the page's own video when it has one, otherwise opens the audience guide (Start Here).
 - Run the numbers goes to the calculator that fits the page (buyer power calc, FHA streamline, reverse, DSCR...).
 - /5-day-heloc already has buttons in its header, so it gets the bottom bar only.
 Not touched: /wealth-builder, /rate-watch, /apply-now, /book-a-call, /loan-estimate-review and
 /compare-loan-estimates (IT-built), the 3 guides (hub-steps-v1) and the calculators.
 Clicks tagged data-tru-cta prog-<choice>-<top|bottom>. Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  var BUYC = ['https://tru-home-buyer.lovable.app/', 'Home Buyer Power Calculator', 1];
  var WB = ['/wealth-builder#wb3-run', 'Wealth Builder payoff estimate', 0];
  var DSCR = ['https://dscrfinder.lovable.app/', 'DSCR Investor Loan Finder', 1];
  var A = { buy: '/home-buyers', own: '/homeowners', inv: '/investors' };
  var M = {
    '/first-time-home-buyer': 'buy', '/get-pre-approved': 'buy', '/how-to-get-preapproved-for-a-mortgage': 'buy',
    '/down-payment-assistance': 'buy', '/loan-programs': 'buy', '/loan-programs/fha-loans': 'buy',
    '/loan-programs/va-loans': 'buy', '/loan-programs/usda-loans': 'buy', '/loan-programs/jumbo-loans': 'buy',
    '/loan-programs/conventional-loans': 'buy', '/loan-programs/fixed-rate-mortgage': 'buy',
    '/loan-programs/adjustable-rate-mortgage': 'buy', '/renovation-loans': 'buy', '/buy-before-you-sell': 'buy',
    '/home-purchase': 'buy', '/credit-score-to-buy-a-house': 'buy', '/rent-vs-buy-a-home': 'buy', '/diy-mortgage': 'buy',
    '/down-payment-strategies': 'buy', '/no-closing-cost-mortgage': 'buy',
    '/5-day-heloc': 'own', '/refinance-rates': 'own', '/homeowner-options': 'own', '/fha-refinance': 'own',
    '/va-refinance': 'own', '/reverse-mortgage': 'own', '/reverse-mortgage-illinois': 'own', '/home-refinance': 'own',
    '/mortgage-basics/refinance': 'own', '/refinance': 'own', '/homeowners-insurance': 'own',
    '/dscr-loans': 'inv', '/dscr-5-8-units': 'inv', '/dscr-cash-out-refinance': 'inv', '/bank-statement-loans': 'inv',
    '/no-income-documentation-mortgage': 'inv', '/investment-property-loans': 'inv',
    '/distressed-property-resources-for-agents-investors': 'inv', '/investor-playbook': 'inv'
  };
  var RUN = {
    '/fha-refinance': ['/fha-streamline-calculator', 'FHA Streamline Calculator', 0],
    '/reverse-mortgage': ['/reverse-mortgage-calculator', 'Reverse Mortgage Calculator', 0],
    '/reverse-mortgage-illinois': ['/reverse-mortgage-calculator', 'Reverse Mortgage Calculator', 0],
    '/refinance-rates': ['/todays-rates', 'Today’s rates', 0],
    '/dscr-5-8-units': ['https://tru-dscr-5-8-units.lovable.app/', '5-8 Unit DSCR Program Match', 1]
  };
  var aud = M[P]; if (!aud || window.__truProgStepsV1) return; window.__truProgStepsV1 = true;
  var run = RUN[P] || (aud === 'buy' ? BUYC : aud === 'inv' ? DSCR : WB);
  var noTop = P === '/5-day-heloc';

  var css = [
    '.tru-p4,div.tru-p4{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:14px 0 20px;max-width:900px}',
    '.tru-p4 a{display:flex;flex-direction:column;gap:2px;padding:11px 12px;border-radius:10px;text-decoration:none!important;border:1.5px solid #d8e0ea;background:#fff;color:#0f2a4a!important;text-align:left;line-height:1.25}',
    '.tru-p4 a:hover{border-color:#0f2a4a}',
    '.tru-p4 a i{font-style:normal;font-size:11px;font-weight:800;letter-spacing:.08em;color:#b07d14}',
    '.tru-p4 a b{font-size:16px;font-weight:800}',
    '.tru-p4 a span{font-size:12.5px;color:#4a5a70}',
    '.tru-p4 a.bk{background:#0f2a4a;border-color:#0f2a4a;color:#fff!important}.tru-p4 a.bk i{color:#e0b445}.tru-p4 a.bk span{color:#cfdbea}',
    '.tru-p4 a.ap{background:#13804a;border-color:#13804a;color:#fff!important}.tru-p4 a.ap i{color:#f3d28d}.tru-p4 a.ap span{color:#dff1e6}',
    '#tru-p4-end{display:block!important;background:#f4f7fb;border-top:1px solid #e2e7ee;padding:26px 16px 30px}',
    '#tru-p4-end .in{max-width:1100px;margin:0 auto}',
    '#tru-p4-end h2{margin:0 0 4px!important;font-size:24px!important;font-weight:800;color:#0f2a4a;text-align:center}',
    '#tru-p4-end p{margin:0 0 6px;text-align:center;color:#4a5a70}',
    '#tru-p4-end .tru-p4{max-width:none;margin:12px 0 0;grid-template-columns:repeat(4,minmax(0,1fr))}',
    '@media(max-width:760px){#tru-p4-end .tru-p4{grid-template-columns:repeat(2,minmax(0,1fr))}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'tru-program-steps-v1'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function videoEl() { return document.querySelector('.tcv-wrap, .tru-vid, iframe[src*="youtube"], iframe[src*="vimeo"]'); }
  function bar(where) {
    var v = videoEl();
    var learnHref = v ? '#tru-learn' : A[aud];
    var learnSub = v ? 'Watch Dan explain it' : 'Start Here guide and videos';
    var ext = run[2] ? ' target="_blank" rel="noopener"' : '';
    var d = document.createElement('div'); d.className = 'tru-p4'; d.setAttribute('role', 'navigation'); d.setAttribute('aria-label', 'Your next step');
    d.innerHTML =
      '<a href="' + learnHref + '" data-tru-cta="prog-learn-' + where + '"><i>1 · LEARN</i><b>Watch &amp; learn</b><span>' + learnSub + '</span></a>' +
      '<a href="' + run[0] + '"' + ext + ' data-tru-cta="prog-run-' + where + '"><i>2 · RUN THE NUMBERS</i><b>Run my numbers</b><span>' + run[1] + '</span></a>' +
      '<a class="bk" href="/book-a-call" data-tru-cta="prog-book-' + where + '"><i>3 · TALK TO DAN</i><b>Book a free call</b><span>No cost, no obligation</span></a>' +
      '<a class="ap" href="/apply-now" data-tru-cta="prog-apply-' + where + '"><i>4 · APPLY</i><b>Apply now</b><span>One application, 30+ lenders</span></a>';
    return d;
  }
  function markLearn() {
    var v = videoEl(); if (!v || document.getElementById('tru-learn')) return;
    var m = document.createElement('span'); m.id = 'tru-learn'; m.style.cssText = 'display:block;position:relative;top:-90px';
    v.parentNode.insertBefore(m, v);
    [].forEach.call(document.querySelectorAll('.tru-p4 a[data-tru-cta^="prog-learn"]'), function (a) {
      a.setAttribute('href', '#tru-learn'); var sp = a.querySelector('span'); if (sp) sp.textContent = 'Watch Dan explain it';
    });
  }
  function visH1() { return [].slice.call(document.querySelectorAll('h1')).filter(function (h) { return h.offsetParent !== null; })[0]; }
  function top() {
    if (noTop) return true;
    var h1 = visH1(); if (!h1) return false;
    var b = document.querySelector('.tru-p4[data-w="top"]');
    if (b && b.offsetParent !== null && b.isConnected) return true;
    var after = h1, n = h1.nextElementSibling;
    if (n && n.tagName === 'P' && n.textContent.trim().length > 20) after = n;
    if (!b) { b = bar('top'); b.setAttribute('data-w', 'top'); }
    after.parentNode.insertBefore(b, after.nextSibling);
    return b.offsetParent !== null;
  }
  function bottom() {
    var f = document.querySelector('footer'); if (!f) return false;
    var ex = document.getElementById('tru-p4-end');
    if (ex && ex.isConnected && ex.offsetParent !== null) return true;
    if (ex) ex.remove();
    var s = document.createElement('div'); s.id = 'tru-p4-end'; s.setAttribute('role', 'region'); s.setAttribute('aria-label', 'Your next step');
    s.innerHTML = '<div class="in"><h2>Your Next Step</h2><p>Learn it, run your numbers, talk it through with Dan, or apply once to 30+ lenders.</p></div>';
    s.firstChild.appendChild(bar('bottom'));
    f.parentNode.insertBefore(s, f);
    return true;
  }
  var n = 0;
  (function poll() {
    // keep checking for ~8s: some pages rebuild their top or bottom after load
    try { top(); } catch (e) {}
    try { bottom(); } catch (e) {}
    if (n >= 10) { try { markLearn(); } catch (e) {} }
    if (++n < 40) setTimeout(poll, 200);
  })();
})();

}catch(e){try{console.warn('tru addon program-steps-v1.js',e)}catch(x){}}

;try{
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

}catch(e){try{console.warn('tru addon booking-links-v2.js',e)}catch(x){}}

;try{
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

}catch(e){try{console.warn('tru addon calc-overlay-v1.js',e)}catch(x){}}

;try{
/* TRU BUYER PATH v8 (Dec 13, 2026; v8: 'First time buying? Start here' link right under the /home-buyers H1; v7: /home-purchase (near-copy of /get-pre-approved) forwards to /get-pre-approved and every /home-purchase link points there; 'what credit score do I need' links go to /mortgage-basics/credit (the page Google already ranks); /first-time-home-buyer H1 says 'Loans and Programs' to match the search people use; v6: tru-reverse-balance app links go to the native Balance Projector on /reverse-mortgage-calculator#tru-rm-proj; v5: reverse mortgage and rent-vs-buy app links go to the site's own native calculators - on their own page they scroll to the calculator; v4: on-page walkthrough video - any [data-tru-video] link opens Dan's video in a modal on the site, and the "1 LEARN / Watch & learn" step on the buyer pages plays the 12-step first-time buyer walkthrough (FkMISyAC8WQ); v3: payment and DSCR calculator links go to /mortgage-payment-calculator and /dscr-calculator; v2: affordability links go to /how-much-house-can-i-afford) - first-time buyer walkthrough fixes. Every page.
 1) Booking buttons that go to Alan's OnceHub calendars (a[data-bl], set by booking-links-v1) say
    "Talk to our team" / "With Our Team" instead of "Talk to Dan" / "With Dan".
 2) Buy a Home menu: adds "How Much Can I Afford?" (Home Buyer Power Calculator) and "Today's Rates"
    right after "Get Pre-Approved".
 3) Homepage buyer door: adds "How much can I afford?" under "Get pre-approved".
 4) One pre-approval page: "Get pre-approved" links that point at /home-purchase or
    /how-to-get-preapproved-for-a-mortgage now go to /get-pre-approved.
 5) "Credit score needed to buy a house" links that went to creditscoresandmore.com now use the
    on-site page /credit-score-to-buy-a-house (VantageScore check links are unchanged).
 6) /first-time-home-buyer: the Program Matcher (#tru-ftg) moves up, right after the
    "You Probably Need Less Down" block, instead of near the bottom.
*/
!function () {
  var P = location.pathname.replace(/\/+$/, '') || '/';
  if (P === '/home-purchase') {
    try { var c = document.createElement('link'); c.rel = 'canonical'; c.href = 'https://www.therateupdate.com/get-pre-approved'; (document.head || document.documentElement).appendChild(c); } catch (e) {}
    location.replace('/get-pre-approved' + location.search + location.hash); return;
  }
  var AFF = '/how-much-house-can-i-afford';
  function T(a) { return (a.textContent || '').replace(/\s+/g, ' ').trim(); }
  function H(a) { return (a.getAttribute('href') || '').split('?')[0].replace(/^https?:\/\/(www\.)?therateupdate\.com/, ''); }

  function relabel() {
    [].forEach.call(document.querySelectorAll('a[data-bl]'), function (a) {
      var w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT), t;
      while ((t = w.nextNode())) {
        var v = t.nodeValue,
            n = v.replace(/TALK TO DAN/g, 'TALK TO OUR TEAM').replace(/Talk to Dan\b/g, 'Talk to our team')
                 .replace(/With Dan\b/g, 'With Our Team').replace(/with Dan\b/g, 'with our team');
        if (n !== v) t.nodeValue = n;
      }
    });
  }

  function menu() {
    var pre = [].filter.call(document.querySelectorAll('#navbar-top .dropdown-menu > li > a'), function (a) { return H(a) === '/get-pre-approved'; })[0];
    if (!pre) return false;
    var li = pre.parentElement, ul = li.parentElement;
    if (ul.querySelector('[data-tru-bp]')) return true;
    function mk(text, href, tag, blank) {
      var n = li.cloneNode(true), a = n.querySelector('a');
      a.textContent = text; a.setAttribute('href', href); a.setAttribute('data-tru-bp', '1'); a.setAttribute('data-tru-cta', tag);
      if (blank) { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
      return n;
    }
    var a1 = mk('How Much Can I Afford?', AFF, 'nav-buy-afford', false), a2 = mk("Today's Rates", '/todays-rates', 'nav-buy-rates', false);
    ul.insertBefore(a1, li.nextSibling); ul.insertBefore(a2, a1.nextSibling);
    return true;
  }

  function door() {
    if (P !== '/' && P !== '/index') return true;
    var d = document.getElementById('tru-doors'); if (!d) return false;
    if (d.querySelector('[data-tru-cta="home-door-buy-afford"]')) return true;
    var pre = d.querySelector('a[data-tru-cta="home-door-buy-preapproved"]'); if (!pre) return false;
    var li = pre.parentElement, n = li.cloneNode(true), a = n.querySelector('a');
    a.textContent = 'How much can I afford?'; a.setAttribute('href', AFF);
    a.setAttribute('data-tru-cta', 'home-door-buy-afford');
    li.parentNode.insertBefore(n, li.nextSibling);
    return true;
  }

  function links() {
    [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var h = H(a), raw = a.getAttribute('href') || '';
      if ((h === '/home-purchase' || h === '/how-to-get-preapproved-for-a-mortgage') && /^get pre-?approved/i.test(T(a))) a.setAttribute('href', '/get-pre-approved');
      if (h === '/home-purchase') a.setAttribute('href', '/get-pre-approved' + (raw.indexOf('?') > -1 ? raw.slice(raw.indexOf('?')) : ''));
      [[/^https?:\/\/(tru-home-buyer|truhomebuyerapp)\.lovable\.app/, AFF], [/^https?:\/\/tru-payment-calculator\.lovable\.app/, '/mortgage-payment-calculator'], [/^https?:\/\/dscrfinder\.lovable\.app/, '/dscr-calculator'],
       [/^https?:\/\/tru-reverse\.lovable\.app/, '/reverse-mortgage-calculator', 'tru-rm-calc'], [/^https?:\/\/rentorown\.lovable\.app/, '/rent-vs-buy-a-home', 'tru-rvb-tool'], [/^https?:\/\/tru-reverse-balance\.lovable\.app/, '/reverse-mortgage-calculator', 'tru-rm-proj']].forEach(function (m) {
        if (!m[0].test(raw)) return;
        if (P !== m[1]) a.setAttribute('href', m[1] + (m[2] ? '#' + m[2] : ''));
        else if (m[2] && document.getElementById(m[2])) a.setAttribute('href', '#' + m[2]);
        else return;
        a.removeAttribute('target'); a.removeAttribute('rel');
      });
      if (/command\.therateupdate\.com\/lo-toolkit/.test(raw) && /TRU Calculators/i.test(T(a))) { a.setAttribute('href', '/mortgage-calculators'); a.removeAttribute('target'); }
      if (P !== '/mortgage-basics/credit' && /creditscoresandmore\.com\/credit-score-needed-to-buy/.test(raw)) {
        a.setAttribute('href', '/mortgage-basics/credit'); a.removeAttribute('target'); a.removeAttribute('rel');
      }
    });
  }

  function rmAnchor() {
    if (P !== '/reverse-mortgage-calculator' || document.getElementById('tru-rm-calc')) return;
    var b = [].filter.call(document.querySelectorAll('button'), function (x) { return /Estimate My Reverse Mortgage/i.test(x.textContent); })[0]; if (!b) return;
    var box = b.parentElement; for (var i = 0; i < 4 && box && !box.querySelector('input'); i++) box = box.parentElement;
    if (box) box.id = 'tru-rm-calc';
  }
  function matcher() {
    if (P !== '/first-time-home-buyer') return true;
    // Right after the first block of #tru-fthb (down payment by program + credit), before the call CTA.
    var m = document.getElementById('tru-ftg'), f = document.getElementById('tru-fthb'); if (!m || !f || !f.firstElementChild) return false;
    var first = f.firstElementChild === m ? m.nextElementSibling : f.firstElementChild;
    if (first && first.nextElementSibling !== m) f.insertBefore(m, first.nextElementSibling);
    return true;
  }
  // The page's own script moves #tru-ftg out of the H1 row on window load; put it back after that.
  window.addEventListener('load', function () { setTimeout(function () { try { matcher(); } catch (e) {} }, 60); setTimeout(function () { try { matcher(); } catch (e) {} }, 3000); });


  // ---- v4: on-page video modal (visitors never leave the site to watch) ----
  var WALK = 'FkMISyAC8WQ', WALK_T = 'Buying a House for the First Time: 12 Steps From Application to Keys';
  var BUYV = ['/home-buyers', '/first-time-home-buyer', '/how-much-house-can-i-afford', '/get-pre-approved', '/home-purchase', '/down-payment-assistance', '/credit-score-to-buy-a-house', '/loan-process'];
  var vbox;
  function openVideo(id, title) {
    if (!vbox) {
      var st = document.createElement('style');
      st.textContent = '#tru-vid{position:fixed;inset:0;z-index:2147483001;background:rgba(6,18,34,.86);display:none;align-items:center;justify-content:center;padding:18px}#tru-vid.on{display:flex}' +
        '#tru-vid .tv-in{width:100%;max-width:980px}#tru-vid .tv-top{display:flex;align-items:center;gap:12px;color:#fff;font-family:Roboto,Arial,sans-serif;margin-bottom:10px}' +
        '#tru-vid .tv-t{flex:1;font-weight:800;font-size:16px}#tru-vid .tv-x{background:#D4A24A;color:#0b1f3a;border:0;border-radius:999px;padding:8px 16px;font-weight:800;cursor:pointer}' +
        '#tru-vid .tv-f{position:relative;padding-top:56.25%;background:#000;border-radius:12px;overflow:hidden}#tru-vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}' +
        '#tru-vid .tv-cta{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:14px}#tru-vid .tv-cta a{border-radius:999px;padding:11px 18px;font-weight:800;font-family:Roboto,Arial,sans-serif;text-decoration:none!important;font-size:15px}' +
        '#tru-vid .tv-c1{background:#13804a;color:#fff!important}#tru-vid .tv-c2{background:#fff;color:#103860!important}html.tru-vid-open,html.tru-vid-open body{overflow:hidden!important}';
      document.head.appendChild(st);
      vbox = document.createElement('div'); vbox.id = 'tru-vid'; vbox.setAttribute('role', 'dialog'); vbox.setAttribute('aria-modal', 'true');
      vbox.innerHTML = '<div class="tv-in"><div class="tv-top"><span class="tv-t"></span><button type="button" class="tv-x" data-tru-cta="video-close">Close &#10005;</button></div><div class="tv-f"><iframe allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="Video"></iframe></div>' +
        '<div class="tv-cta"><a class="tv-c1" href="/apply-now" data-tru-cta="video-apply">Start my application</a><a class="tv-c2" href="https://go.oncehub.com/pbtb-home-buyers?utm_source=therateupdate&amp;utm_medium=website&amp;utm_campaign=home-buyers&amp;utm_content=walkthrough-video" target="_blank" rel="noopener" data-tru-cta="video-book" data-bl="home-buyers">Schedule a free one-on-one</a><a class="tv-c2" href="/how-much-house-can-i-afford" data-tru-cta="video-afford">Run my numbers</a></div></div>';
      document.body.appendChild(vbox);
      function close() { vbox.classList.remove('on'); document.documentElement.classList.remove('tru-vid-open'); vbox.querySelector('iframe').setAttribute('src', 'about:blank'); }
      vbox.querySelector('.tv-x').addEventListener('click', close);
      vbox.addEventListener('click', function (e) { if (e.target === vbox) close(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && vbox.classList.contains('on')) close(); });
    }
    vbox.querySelector('.tv-t').textContent = title || '';
    vbox.querySelector('iframe').setAttribute('src', 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&modestbranding=1');
    vbox.classList.add('on'); document.documentElement.classList.add('tru-vid-open');
    try { if (window.posthog && posthog.capture) posthog.capture('video_opened', { video: id, page: P }); } catch (e) {}
  }
  window.truOpenVideo = openVideo;
  document.addEventListener('click', function (e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey) return;
    var a = e.target && e.target.closest ? e.target.closest('[data-tru-video]') : null; if (!a) return;
    e.preventDefault(); e.stopPropagation();
    openVideo(a.getAttribute('data-tru-video'), a.getAttribute('data-tru-video-title') || WALK_T);
  }, true);
  function learnSteps() {
    if (BUYV.indexOf(P) < 0) return;
    [].forEach.call(document.querySelectorAll('a'), function (a) {
      if (a.hasAttribute('data-tru-video')) return;
      if (!/^\s*1\s*·\s*LEARN/i.test(a.textContent || '')) return;
      a.setAttribute('data-tru-video', WALK); a.setAttribute('data-tru-video-title', WALK_T);
      a.setAttribute('href', 'https://www.youtube.com/watch?v=' + WALK);
      var sp = a.querySelector('span'); if (sp) sp.textContent = '12-step walkthrough video (12 min)';
    });
  }
  var n = 0;
  (function poll() {
    try { relabel(); } catch (e) {}
    try { menu(); } catch (e) {}
    try { door(); } catch (e) {}
    try { links(); } catch (e) {}
    try { matcher(); } catch (e) {}
    try { learnSteps(); } catch (e) {}
    try { if (P === '/home-buyers' && !document.getElementById('tru-fthb-pill')) { var hh = document.querySelector('h1'); if (hh) { var pl = document.createElement('p'); pl.id = 'tru-fthb-pill'; pl.style.cssText = 'text-align:center;margin:10px 0 16px'; pl.innerHTML = '<a href="/first-time-home-buyer" data-tru-cta="hub-fthb" style="display:inline-block;background:#D4A24A;color:#103860;font-weight:800;padding:10px 18px;border-radius:999px;text-decoration:none;font-size:15.5px">First time buying a home? Start with the first-time buyer guide &rarr;</a>'; hh.parentNode.insertBefore(pl, hh.nextSibling); } } } catch (e) {}
    try { if (P === '/first-time-home-buyer') { var h1 = document.querySelector('h1'); if (h1 && /^\s*First-Time Home Buyer Programs\s*$/i.test(h1.textContent)) h1.textContent = 'First-Time Home Buyer Loans and Programs'; } } catch (e) {}
    try { rmAnchor(); links(); } catch (e) {}
    if (++n < 30) setTimeout(poll, 400);
  })();
}();

}catch(e){try{console.warn('tru addon buyer-path-v8.js',e)}catch(x){}}

;try{
/* TRU DAILY RATES v2 (Dec 13, 2026; v2: /todays-rates date re-applied after the page's own script runs, shorter demo line) - Dan: "use for demonstration purposes only and change daily".
   1) Rates now come from data/rates.json in this repo, refreshed every weekday by a GitHub Action
      (.github/workflows/daily-rates.yml) from the Mortgage News Daily Rate Index. No more hand edits on /todays-rates.
   2) The calculators (afford, payment, DSCR) still ask for '/todays-rates'; that request is answered from rates.json,
      so they pick up the new numbers without changing their code. Falls back to the old page if rates.json can't load.
   3) /todays-rates: the snapshot table and "as of" date are rebuilt from rates.json.
   4) Every rate a calculator shows gets the line: "For demonstration purposes only..." with apply / book-a-call links.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truRD) return; window.__truRD = true;
  var SRC = 'https://raw.githubusercontent.com/danfrio-TRU/therateupdate-site/main/data/rates.json';
  var SRC2 = 'https://cdn.jsdelivr.net/gh/danfrio-TRU/therateupdate-site@main/data/rates.json';
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var cached = null;
  function load() {
    if (cached) return cached;
    var key = 'tru_rates_v1', hit = null;
    try { hit = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch (e) {}
    if (hit && hit.t > Date.now() - 30 * 60 * 1000 && hit.j && hit.j.ROWS) { cached = Promise.resolve(hit.j); return cached; }
    var of = window.__truOrigFetch || window.fetch;
    cached = of(SRC, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .catch(function () { return of(SRC2).then(function (r) { return r.json(); }); })
      .then(function (j) {
        if (!j || !j.ROWS) throw 0;
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), j: j })); } catch (e) {}
        return j;
      });
    cached.catch(function () { cached = null; });
    return cached;
  }
  window.truRates = load;

  // Answer the calculators' '/todays-rates' request from rates.json.
  if (window.fetch && !window.__truOrigFetch) {
    var orig = window.fetch; window.__truOrigFetch = orig;
    window.fetch = function (u, o) {
      var s = typeof u === 'string' ? u : (u && u.url) || '';
      if (/^(https?:\/\/(www\.)?therateupdate\.com)?\/todays-rates\/?$/.test(s)) {
        return load().then(function (j) {
          var body = '<script>var ASOF = "' + j.asof + '"; var ROWS = "' + j.ROWS + '";<\/script>';
          return new Response(body, { status: 200, headers: { 'Content-Type': 'text/html' } });
        }).catch(function () { return orig.call(window, u, o); });
      }
      return orig.apply(window, arguments);
    };
  }

  var DEMO = 'For demonstration purposes only. Rates change daily. ' +
    '<a href="/apply-now" data-tru-cta="demo-rate-apply">Apply</a> or <a href="/book-a-call" data-tru-cta="demo-rate-book">book a free call</a> for your rate.';
  var css = '.tru-demo{display:block;margin-top:6px;font-size:12px;line-height:1.45;opacity:.92;font-style:italic}.tru-demo a{color:#D4A24A!important;font-weight:700;text-decoration:underline}' +
    '#tru-rp-demo{margin:10px 0 0;font-size:13px;color:#4a5b70;font-style:italic}#tru-rp-demo a{color:#103860;font-weight:700}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  function tag(el) {
    if (!el || el.querySelector('.tru-demo')) return;
    var s = document.createElement('span'); s.className = 'tru-demo'; s.innerHTML = DEMO; el.appendChild(s);
  }
  function scan() {
    [].forEach.call(document.querySelectorAll('.ratenote'), function (n) { if (/^\s*Rate used/i.test(n.textContent)) tag(n); });
    var sr = document.getElementById('af-salrate'); if (sr && sr.parentElement) tag(sr.parentElement);
  }

  function ratesPage() {
    if (P !== '/todays-rates') return;
    var n = 0;
    (function go() {
      var b = document.getElementById('tru-rp-body');
      if (!b) { if (++n < 30) setTimeout(go, 300); return; }
      load().then(function (j) { apply(j); [600, 1500, 3000, 6000].forEach(function (ms) { setTimeout(function () { apply(j); }, ms); }); window.addEventListener('load', function () { apply(j); }); }).catch(function () {});
      function apply(j) {
        if (b.getAttribute('data-tru-asof') === j.asof && b.rows.length === j.rows.length && (document.getElementById('tru-rp-asof') || {}).textContent === j.asof) return;
        while (b.firstChild) b.removeChild(b.firstChild);
        j.rows.forEach(function (r) {
          var tr = document.createElement('tr');
          var cells = [['tru-rp-prog', r.program], ['tru-rp-rate', r.rate.toFixed(2) + '%']];
          [r.day, r.week, r.month].forEach(function (c) { cells.push(['tru-rp-chg ' + (c < 0 ? 'tru-rp-dn' : c > 0 ? 'tru-rp-up' : ''), (c > 0 ? '+' : '') + c.toFixed(2) + '%']); });
          cells.forEach(function (c) { var td = document.createElement('td'); td.className = c[0]; td.textContent = c[1]; tr.appendChild(td); });
          b.appendChild(tr);
        });
        b.setAttribute('data-tru-asof', j.asof);
        [].forEach.call(document.querySelectorAll('#tru-rp-asof'), function (a) { a.textContent = j.asof; });
        var tbl = b.closest('table');
        if (tbl && !document.getElementById('tru-rp-demo')) {
          var p = document.createElement('p'); p.id = 'tru-rp-demo';
          p.innerHTML = 'National averages for demonstration purposes only, updated every business day (as of ' + j.asof + '). Not a quote or a commitment to lend. ' +
            '<a href="/apply-now" data-tru-cta="rates-demo-apply">Apply</a> or <a href="/book-a-call" data-tru-cta="rates-demo-book">book a free call</a> for your actual rate.';
          (tbl.parentElement.classList.contains('tru-rp-wrap') ? tbl.parentElement : tbl).insertAdjacentElement('afterend', p);
        }
      }
    })();
  }

  function start() {
    ratesPage(); scan();
    var t = 0;
    new MutationObserver(function () { if (t) return; t = setTimeout(function () { t = 0; scan(); }, 120); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  load();
})();

}catch(e){try{console.warn('tru addon rates-daily-v2.js',e)}catch(x){}}

;try{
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

}catch(e){try{console.warn('tru addon calc-next-v3.js',e)}catch(x){}}

;try{
/* TRU CONTACT LINKS v1 (Dec 13, 2026) - Dan: "will these work on a cell where they can just click the phone number or
   email and it calls or emails". Every page:
   1) Any phone number shown as plain text (the footer's (844) 775-5626 on every page) becomes a tap-to-call link.
   2) All tel: links use one clean format: tel:+18447755626.
   3) Dan's direct (630) 360-3490 is shown as the public line (844) 775-5626 instead (Dan, Dec 10: post the 844 number).
   Email links (mailto:) are left as they are.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truCL) return; window.__truCL = true;
  var PUB = '+18447755626', PUBTXT = '(844) 775-5626';
  var RE = /\(?\b(844|630)\)?[ .-]?(775|360)[ .-](5626|3490)\b|844-775-LOAN/g;
  function fixLinks() {
    [].forEach.call(document.querySelectorAll('a[href^="tel:"]'), function (a) {
      if (a.getAttribute('data-tru-cl')) return;
      var raw = a.getAttribute('href'); try { raw = decodeURIComponent(raw); } catch (e) {} var d = raw.replace(/[^0-9]/g, '');
      if (/6303603490$/.test(d)) { a.setAttribute('href', 'tel:' + PUB); if (/360[ .-]?3490/.test(a.textContent)) a.textContent = a.textContent.replace(/\(?630\)?[ .-]?360[ .-]?3490/, PUBTXT); }
      else if (/8447755626$/.test(d)) a.setAttribute('href', 'tel:' + PUB);
      a.setAttribute('data-tru-cl', '1');
    });
  }
  function wrapText() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement; if (!p || p.closest('a,script,style,noscript,textarea,input,select,button,[contenteditable]')) return NodeFilter.FILTER_REJECT;
        RE.lastIndex = 0; return RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var list = [], n; while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var s = t.nodeValue, frag = document.createDocumentFragment(), last = 0; RE.lastIndex = 0; var m;
      while ((m = RE.exec(s))) {
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        var a = document.createElement('a'); a.href = 'tel:' + PUB; a.setAttribute('data-tru-cl', '1'); a.setAttribute('data-tru-cta', 'tap-to-call');
        a.textContent = /630|360|3490/.test(m[0]) ? PUBTXT : m[0];
        a.style.color = 'inherit'; a.style.textDecoration = 'underline';
        frag.appendChild(a); last = m.index + m[0].length;
      }
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      t.parentNode.replaceChild(frag, t);
    });
  }
  var k = 0;
  (function go() {
    try { fixLinks(); wrapText(); } catch (e) {}
    if (++k < 8) setTimeout(go, 1000);
  })();
})();

}catch(e){try{console.warn('tru addon contact-links-v1.js',e)}catch(x){}}

;try{
/* TRU FIRST SCREEN v1 (Dec 13, 2026) - from the PostHog review (Dec 3-13, real visitors only):
   82% of visits see one page; homepage visitors leave after a median 19 seconds and 10% scroll; /book-a-call visitors
   (EngageBay emails + YouTube, ready to book) scroll a median 6% and the calendar started at the bottom of the phone screen.
   1) /book-a-call: the OnceHub calendar moves right under the heading and lead line; hours, slogan and phone go below it;
      the calendar is tall enough that it no longer scrolls inside its own box (1150px phone / 820px desktop).
   2) Homepage: less empty space above the H1 so "What brings you here?" (buy / own / invest) is on the first screen.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truFS) return; window.__truFS = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  function css(t) { var s = document.createElement('style'); s.textContent = t; (document.head || document.documentElement).appendChild(s); }
  if (P === '/') {
    css('html.tru-home section.stackable-hero-d{padding-top:22px!important;padding-bottom:30px!important;min-height:0!important}' +
      'html.tru-home section.stackable-hero-d h1{margin-top:4px!important;margin-bottom:6px!important;font-size:38px!important;line-height:1.15!important}' +
      'html.tru-home #tru-hero-sub{margin-bottom:10px!important}html.tru-home #tru-doors{margin-top:0!important}' +
      '@media(max-width:767px){html.tru-home section.stackable-hero-d{padding-top:14px!important}html.tru-home section.stackable-hero-d h1{margin-top:2px!important;font-size:27px!important}}');
    return;
  }
  if (P !== '/book-a-call') return;
  css('body .section-banner-inner{display:none!important}' +
    '#tru-book .embed iframe{height:820px!important;min-height:820px!important}' +
    '@media(max-width:767px){#tru-book .embed iframe{height:1150px!important;min-height:1150px!important;width:100%!important}#tru-book .embed{margin-left:-6px;margin-right:-6px}#tru-book .lead{margin-bottom:10px!important}}');
  var n = 0;
  (function go() {
    var b = document.getElementById('tru-book');
    var e = b && b.querySelector(':scope > .embed');
    if (!e) { if (++n < 30) setTimeout(go, 300); return; }
    if (b.getAttribute('data-tru-fs')) return;
    var lead = b.querySelector(':scope > p.lead'), h1 = b.querySelector(':scope > h1');
    var after = lead || h1;
    if (after && after.nextElementSibling !== e) b.insertBefore(e, after.nextSibling);
    var note = b.querySelector(':scope > p.note'), slogan = b.querySelector(':scope > .slogan'), hours = b.querySelector(':scope > .hours');
    var ref = e.nextSibling;
    [hours, slogan, note].forEach(function (x) { if (x) { b.insertBefore(x, ref); } });
    b.setAttribute('data-tru-fs', '1');
  })();
})();

}catch(e){try{console.warn('tru addon first-screen-v1.js',e)}catch(x){}}

;try{
/* TRU NAV HOVER v1 (Dec 13, 2026) - from PostHog: the most common real "rage clicks" (repeated clicks, nothing happens) were
   on the top menu headings. On computers the headings only opened their dropdown on click and never went anywhere.
   Desktop (mouse, 992px+): hovering a heading opens its dropdown; clicking the heading opens that audience's hub page
   (Buy a Home -> /home-buyers, I Own a Home -> /homeowners, Investors -> /investors, Tools & Videos -> /mortgage-calculators,
   Learn & About -> /mortgage-basics). Phones and tablets keep tap-to-open. PostHog: data-tru-cta nav-hub-<slug>.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truNH) return; window.__truNH = true;
  var HUB = { 'buy a home': '/home-buyers', 'i own a home': '/homeowners', 'investors': '/investors', 'tools & videos': '/mortgage-calculators', 'learn & about': '/mortgage-basics' };
  var mq = window.matchMedia ? window.matchMedia('(min-width: 992px) and (hover: hover) and (pointer: fine)') : { matches: false };
  var st = document.createElement('style');
  st.textContent = '@media (min-width:992px) and (hover:hover) and (pointer:fine){' +
    'li.dropdown.nav-item:hover > .dropdown-menu{display:block!important;margin-top:0!important;top:100%}' +
    'li.dropdown.nav-item > a.dropdown-toggle.tru-nh{cursor:pointer}}';
  (document.head || document.documentElement).appendChild(st);
  function wire() {
    [].forEach.call(document.querySelectorAll('li.dropdown.nav-item > a.dropdown-toggle'), function (a) {
      if (a.getAttribute('data-tru-nh')) return;
      var key = a.textContent.replace(/\s+/g, ' ').trim().toLowerCase(), url = HUB[key];
      if (!url) return;
      a.setAttribute('data-tru-nh', '1'); a.classList.add('tru-nh');
      a.setAttribute('data-tru-cta', 'nav-hub-' + url.slice(1));
      a.addEventListener('click', function (e) {
        if (!mq.matches) return; // phones/tablets: keep tap-to-open
        e.preventDefault(); e.stopImmediatePropagation();
        location.href = url;
      }, true);
    });
  }
  var n = 0; (function go() { wire(); if (++n < 15) setTimeout(go, 400); })();
})();

}catch(e){try{console.warn('tru addon nav-hover-v1.js',e)}catch(x){}}

;try{
/* TRU FIND + START v1 (Dec 13, 2026) - Dan: "a site that if someone knows what they are looking for they can find it very
   easily, and also for those that don't have any idea and are coming just to see how to start with any of these funnels."
   1) Search: a "Search" button in the header on every page + a search bar in the homepage hero. Instant results as you
      type from a built-in index of every program, calculator, guide and top article (plus every menu link), with
      everyday words understood (refi, home equity, veteran, airbnb, self-employed, 62+...). Press Enter = top result.
   2) "Not sure where to start?" guide (in the same panel, and linked under the homepage choices): pick a goal
      (buy / own / invest / just exploring), then a situation, and it opens the right starting page.
   PostHog: site_search (query, results, clicked) and start_guide (goal, choice); links carry data-tru-cta find-* / start-*.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truFind) return; window.__truFind = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  function track(e, p) { try { if (window.posthog) posthog.capture(e, p); } catch (x) {} }

  // title | url | type | extra words people use
  var IDX = [
    ['Home Buyer Guide: Start Here', '/home-buyers', 'Buying', 'buy purchase buyer start new home house'],
    ['First-Time Home Buyer Loans & Programs', '/first-time-home-buyer', 'Buying', 'first time first-time ftb ftHB starter beginner program'],
    ['Get Pre-Approved Online', '/get-pre-approved', 'Buying', 'preapproval pre approved preapproved prequalify pre-qualify letter approval'],
    ['How Much House Can I Afford? (calculator)', '/how-much-house-can-i-afford', 'Calculator', 'afford affordability budget income salary price calculator'],
    ['Mortgage Payment Calculator', '/mortgage-payment-calculator', 'Calculator', 'payment monthly piti calculator estimate taxes insurance pmi'],
    ["Today's Mortgage Rates", '/todays-rates', 'Rates', 'rates rate today current interest mortgage rates 30 year 15 year'],
    ['Down Payment Assistance Programs', '/down-payment-assistance', 'Buying', 'down payment assistance dpa grant help closing cost help'],
    ['Down Payment Strategies', '/down-payment-strategies', 'Buying', 'down payment save gift low down 3% 5% 20%'],
    ['Gift Letters & Bank Statements', '/down-payment-gift-and-bank-statements', 'Buying', 'gift letter bank statements large deposit family money'],
    ['Changing Jobs While Buying a House', '/changing-jobs-while-buying-a-house', 'Buying', 'job change new job employment work history'],
    ['Credit Score Needed to Buy a House', '/mortgage-basics/credit', 'Buying', 'credit score fico minimum 580 620 640 bad credit'],
    ['How to Raise Your Credit Score', '/credit-score-to-buy-a-house', 'Buying', 'credit improve raise fix repair score'],
    ['Rent vs Buy Calculator', '/rent-vs-buy-a-home', 'Calculator', 'rent renting vs buy calculator compare'],
    ['Buy Before You Sell', '/buy-before-you-sell', 'Buying', 'buy before sell move up next home contingent bridge'],
    ['All Loan Programs', '/loan-programs', 'Programs', 'loan programs types options compare'],
    ['FHA Loans: 3.5% Down', '/loan-programs/fha-loans', 'Programs', 'fha 3.5 low down mip limits'],
    ['VA Home Loans: Zero Down', '/loan-programs/va-loans', 'Programs', 'va veteran veterans military service member zero down funding fee'],
    ['Conventional Loans: 3% Down', '/loan-programs/conventional-loans', 'Programs', 'conventional fannie freddie 3% down pmi'],
    ['USDA Loans: Zero Down (rural)', '/loan-programs/usda-loans', 'Programs', 'usda rural zero down'],
    ['Homeowner Guide: Start Here', '/homeowners', 'Homeowners', 'homeowner own owner refinance equity start'],
    ['Wealth Builder (#1 program): Pay Off Your Home Faster', '/wealth-builder', 'Homeowners', 'wealth builder first lien heloc all in one pay off faster velocity banking'],
    ['Lower My Rate or Switch to a Fixed Rate', '/refinance-rates#tru-rt', 'Homeowners', 'refinance refi lower rate payment rate and term fixed arm switch'],
    ['Refinance Rates', '/refinance-rates', 'Rates', 'refinance refi rates today'],
    ['Should I Refinance? (break-even calculator)', '/mortgage-basics/refinance', 'Calculator', 'should i refinance break even breakeven worth it refi'],
    ['Cash-Out Refinance (calculator)', '/cash-out-refinance', 'Homeowners', 'cash out cashout equity take cash refinance debt consolidation'],
    ['HELOC & Home Equity Options', '/heloc', 'Homeowners', 'heloc home equity line credit loan second mortgage borrow equity'],
    ['5-Day HELOC', '/5-day-heloc', 'Homeowners', '5 day five day fast heloc quick cash'],
    ['HELOC Express (fastest)', '/heloc#express', 'Homeowners', 'heloc express fast quick'],
    ['Fixed-Rate Home Equity Loan', '/heloc#fixed', 'Homeowners', 'home equity loan fixed lump sum'],
    ['Renovation HELOC', '/heloc#reno', 'Homeowners', 'renovation remodel repair improvement'],
    ['Land Loans', '/heloc#land', 'Programs', 'land lot vacant acreage'],
    ['New Construction Line', '/heloc#newc', 'Programs', 'new construction build building custom home'],
    ['FHA Streamline Refinance (calculator)', '/fha-streamline-calculator', 'Calculator', 'fha streamline refinance refi'],
    ['Rate Watch: Free Rate Alerts', '/rate-watch', 'Homeowners', 'rate watch alert notify track monitor'],
    ['Reverse Mortgage (62+)', '/reverse-mortgage', 'Homeowners', 'reverse mortgage hecm senior seniors 62 retirement retire'],
    ['Reverse Mortgage Calculator', '/reverse-mortgage-calculator', 'Calculator', 'reverse mortgage calculator hecm how much 62'],
    ['Investor Guide: Start Here', '/investors', 'Investors', 'investor investing invest rental real estate'],
    ['DSCR Loans (1-8 units)', '/dscr-loans', 'Investors', 'dscr debt service coverage rental investor no income'],
    ['DSCR Calculator', '/dscr-calculator', 'Calculator', 'dscr calculator rent qualify ratio'],
    ['DSCR Cash-Out Refinance (BRRRR)', '/dscr-cash-out-refinance', 'Investors', 'dscr cash out brrrr refinance rental'],
    ['5-8 Unit DSCR Loans', '/dscr-5-8-units', 'Investors', '5 unit 6 unit 8 unit multifamily apartment 5-8'],
    ['Airbnb & Short-Term Rental DSCR', '/blog/can-you-get-a-dscr-loan-on-an-airbnb-or-short-term-rental', 'Investors', 'airbnb vrbo short term str vacation rental'],
    ['Investment Property Loans', '/investment-property-loans', 'Investors', 'investment property rental second home'],
    ['Investment Property HELOC', '/heloc#invest', 'Investors', 'investment heloc rental equity'],
    ['Bank Statement Loans', '/bank-statement-loans', 'Investors', 'bank statement self employed self-employed 1099 business owner no tax returns'],
    ['No Income Verification Mortgage', '/no-income-documentation-mortgage', 'Programs', 'no income no doc stated income no tax returns verification'],
    ['Free Loan Estimate Review (TRU Test)', '/loan-estimate-review', 'Tools', 'loan estimate le review tru test check fees second opinion'],
    ['Compare Loan Estimates', '/compare-loan-estimates', 'Tools', 'compare loan estimates offers lenders'],
    ['Are My Closing Costs Too High?', '/blog/are-my-closing-costs-too-high-how-to-tell', 'Article', 'closing costs fees too high'],
    ['No Closing Cost Mortgage', '/no-closing-cost-mortgage', 'Programs', 'no closing cost lender credit'],
    ['All Calculators & Tools', '/mortgage-calculators', 'Tools', 'calculators tools calculator'],
    ['Mortgage Basics', '/mortgage-basics', 'Learn', 'learn basics how mortgages work education'],
    ["Dan's Mortgage Videos", '/mortgage-rate-videos', 'Learn', 'videos video youtube watch dan show'],
    ['Blog & Daily Updates', '/blog', 'Learn', 'blog news daily update market'],
    ['Book a Free One-on-One', '/book-a-call', 'Contact', 'book call consultation talk someone appointment schedule meeting speak human person loan officer help'],
    ['Apply Now', '/apply-now', 'Contact', 'apply application start loan'],
    ['DIY Mortgage (self-serve)', '/diy-mortgage', 'Programs', 'diy self serve do it yourself online'],
    ['Contact Us', '/contact', 'Contact', 'contact phone email address'],
    ['About Dan Frio', '/loan-officer/dan-frio', 'Contact', 'dan frio about loan officer nmls bio'],
    ['Realtor Referral Network', '/realtor-referral-network', 'Partners', 'realtor agent referral partner']
  ];
  var SYN = { refi: 'refinance', refis: 'refinance', heloc: 'heloc', equity: 'equity', vet: 'veteran', vets: 'veteran', military: 'veteran', selfemployed: 'self employed', airbnb: 'airbnb', str: 'short term', senior: 'senior', seniors: 'senior', retired: 'retirement', fico: 'credit', preapproval: 'preapproval', 'pre-approval': 'preapproval', prequal: 'prequalify', calc: 'calculator', calculators: 'calculator', rates: 'rate', loans: 'loan', mortgages: 'mortgage', homes: 'home', houses: 'house' };
  var STOP = { a: 1, an: 1, the: 1, i: 1, my: 1, me: 1, to: 1, for: 1, of: 1, and: 1, or: 1, how: 1, do: 1, can: 1, is: 1, what: 1, get: 1, on: 1, in: 1, with: 1, want: 1, need: 1 };

  function mergeMenu() {
    var have = {}; IDX.forEach(function (r) { have[r[1].split('?')[0]] = 1; });
    [].forEach.call(document.querySelectorAll('li.dropdown.nav-item .dropdown-menu a[href]'), function (a) {
      var h = a.getAttribute('href'); if (!h || !/^\//.test(h)) return;
      var k = h.split('?')[0]; if (have[k]) return; have[k] = 1;
      IDX.push([a.textContent.replace(/\s+/g, ' ').trim(), h, 'Page', '']);
    });
  }
  function norm(s) { return (s || '').toLowerCase().replace(/[^a-z0-9%+.\- ]/g, ' '); }
  function search(q) {
    var toks = norm(q).split(/\s+/).filter(function (t) { return t && !STOP[t]; }).map(function (t) { return SYN[t] || t; });
    if (!toks.length) return [];
    return IDX.map(function (r) {
      var title = norm(r[0]), all = title + ' ' + norm(r[3]) + ' ' + norm(r[1]).replace(/[\/#-]/g, ' '), s = 0, hit = 0;
      toks.forEach(function (t) {
        var tt = t.split(' ');
        var ok = tt.every(function (w) { return all.indexOf(w) > -1; });
        if (ok) { hit++; s += 2; if (title.indexOf(t) > -1) s += 3; if (new RegExp('(^| )' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(title)) s += 2; }
      });
      if (hit < Math.min(toks.length, 2) && !(toks.length === 1 && hit === 1)) s = 0;
      if (s > 0 && /start here/i.test(r[0])) s += 0.5;
      return { r: r, s: s };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 8).map(function (x) { return x.r; });
  }

  var GUIDE = {
    buy: { q: 'Where are you in buying?', o: [
      ['This is my first home', 'Programs, low down payment and how it works', '/first-time-home-buyer'],
      ['I want to know what I can afford', 'Run your numbers in 1 minute', '/how-much-house-can-i-afford'],
      ['I am ready to get pre-approved', 'One application, 30+ lenders', '/get-pre-approved'],
      ['I am moving up to my next home', 'Buy before you sell, step-by-step guide', '/home-buyers']] },
    own: { q: 'What would you like to do?', o: [
      ['Pay my home off faster', 'The Wealth Builder, our #1 program', '/wealth-builder'],
      ['Lower my rate or payment', 'Rate-and-term refinance or switch to fixed', '/refinance-rates#tru-rt'],
      ['Get cash from my equity', 'HELOCs, home equity loans, cash-out', '/heloc'],
      ['I am 62 or older', 'Reverse mortgage: no monthly payment', '/reverse-mortgage'],
      ['Just watch rates for me', 'Free alert when your rate is available', '/rate-watch']] },
    inv: { q: 'What kind of deal?', o: [
      ['Buy a rental (1-8 units)', 'Qualify on the rent, not your tax returns', '/dscr-loans'],
      ['See if my rental qualifies', 'DSCR calculator, 1 minute', '/dscr-calculator'],
      ['Airbnb or short-term rental', 'How STR income qualifies', '/blog/can-you-get-a-dscr-loan-on-an-airbnb-or-short-term-rental'],
      ['Pull cash out of a rental', 'DSCR cash-out refinance', '/dscr-cash-out-refinance'],
      ['I am self-employed', 'Bank statement loans, no tax returns', '/bank-statement-loans']] },
    look: { q: 'Where would you like to start?', o: [
      ["See today's rates", 'National averages, updated daily', '/todays-rates'],
      ['Learn the basics', 'How mortgages work, in plain English', '/mortgage-basics'],
      ["Watch Dan's videos", 'Short explainers and the daily show', '/mortgage-rate-videos'],
      ['Talk to a person', 'Free one-on-one, no obligation', '/book-a-call']] }
  };
  var GOALS = [['buy', 'Buy a home', 'First home or next home'], ['own', 'I own a home', 'Refinance, equity, pay off faster'], ['inv', 'Invest in real estate', 'Rentals, DSCR, 1-8 units'], ['look', 'Just looking', 'Rates, basics, videos']];

  var css = '#tru-srch-ov{position:fixed;inset:0;z-index:100000;background:rgba(8,24,44,.62);display:none;align-items:flex-start;justify-content:center;padding:6vh 12px 12px;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif}' +
    '#tru-srch-ov.on{display:flex}#tru-srch-ov *{box-sizing:border-box;font-family:inherit!important}' +
    '#tru-srch{width:100%;max-width:680px;max-height:88vh;overflow:auto;background:#fff;border-radius:16px;box-shadow:0 20px 50px rgba(0,0,0,.3);padding:18px 18px 16px;color:#13233a}' +
    '#tru-srch .top{display:flex;gap:8px;align-items:center}#tru-srch .x{border:0;background:#eef2f7;color:#103860;font-size:22px;width:40px;height:40px;border-radius:10px;cursor:pointer;flex:none}' +
    '.tru-fi{flex:1;display:flex;align-items:center;gap:8px;border:2px solid #D4A24A;border-radius:12px;padding:0 12px;background:#fffdf7}' +
    '.tru-fi input{flex:1;border:0!important;outline:0!important;background:transparent!important;font-size:17px!important;padding:12px 0!important;color:#13233a!important;box-shadow:none!important;min-width:0}' +
    '.tru-fi svg{flex:none}#tru-srch .chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 4px}#tru-srch .chips button{border:1px solid #cfd8e3;background:#f6f8fb;color:#103860;border-radius:999px;padding:6px 12px;font-size:13.5px;font-weight:700;cursor:pointer}' +
    '.tru-fres{list-style:none;margin:8px 0 0;padding:0}.tru-fres li a{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:11px 12px;border-radius:10px;text-decoration:none!important;color:#103860!important;font-weight:700;font-size:15.5px}' +
    '.tru-fres li a:hover,.tru-fres li a.sel{background:#eef3fa}.tru-fres li a span{font-size:11.5px;font-weight:800;letter-spacing:.06em;color:#13804a;text-transform:uppercase;flex:none}' +
    '.tru-fnone{padding:10px 12px;color:#4a5a70;font-size:14.5px}.tru-fnone a{color:#103860;font-weight:800}' +
    '#tru-srch .gd{margin-top:14px;border-top:1px solid #e3e9f0;padding-top:14px}#tru-srch .gd h3{font-size:18px!important;font-weight:900!important;color:#103860!important;margin:0 0 4px!important}' +
    '#tru-srch .gd p.s{font-size:14px;color:#4a5a70;margin:0 0 10px}#tru-srch .gg{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '#tru-srch .gg button,#tru-srch .gg a{display:block;text-align:left;border:1px solid #dde3ea;background:#fff;border-radius:12px;padding:11px 12px;cursor:pointer;text-decoration:none!important;color:#103860!important;font-weight:800;font-size:15px;line-height:1.25}' +
    '#tru-srch .gg button small,#tru-srch .gg a small{display:block;font-weight:600;font-size:12.5px;color:#4a5a70;margin-top:3px}#tru-srch .gg button:hover,#tru-srch .gg a:hover{border-color:#D4A24A;background:#fffaf0}' +
    '#tru-srch .bk{background:none;border:0;color:#4a5a70;font-size:13.5px;font-weight:700;cursor:pointer;padding:8px 0 0}#tru-srch .alt{font-size:13.5px;color:#4a5a70;margin:10px 0 0}#tru-srch .alt a{color:#103860;font-weight:800}' +
    '.tru-fbtn{display:inline-flex;align-items:center;gap:6px;border:1px solid #103860;background:#fff;color:#103860;border-radius:999px;padding:5px 12px;font:700 13px/1.2 Roboto,Arial,sans-serif;cursor:pointer;margin-right:8px;white-space:nowrap}' +
    '.tru-fbtn:hover{background:#103860;color:#fff}.tru-fbtn:hover svg{stroke:#fff}' +
    '#tru-hsearch{display:block;width:100%;max-width:600px;margin:8px auto 2px;position:relative;align-self:center}#tru-hsearch .tru-fi{display:flex;width:100%;background:#fff;cursor:text;box-shadow:0 4px 14px rgba(0,0,0,.18)}#tru-hsearch .tru-fi input{font-size:16px!important;padding:9px 0!important;cursor:text}' +
    '#tru-hsearch .hint{font-size:13px;color:#e6edf6;margin:6px 0 0;text-align:center}#tru-hsearch .hint a{color:#D4A24A;font-weight:800;text-decoration:underline}' +
    '#tru-nsure{text-align:center;margin:12px 0 0;font-size:15px;font-weight:700;color:#103860}#tru-nsure a{color:#103860;text-decoration:underline;cursor:pointer}' +
    '#tru-fmob{display:none}@media(max-width:991px){#tru-fmob{display:flex;position:fixed;right:12px;top:auto;bottom:86px;z-index:9997;width:48px;height:48px;border-radius:50%;background:#103860;border:2px solid #D4A24A;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(0,0,0,.25);cursor:pointer}}' +
    '@media(max-width:560px){#tru-srch .gg{grid-template-columns:1fr}#tru-srch{padding:14px 12px}#tru-srch-ov{padding-top:3vh}}';
  var ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#103860" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';

  var ov, inp, res, gd, sel = -1, cur = [], lastQ = '', tq;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function build() {
    if (ov) return;
    if (!document.getElementById('tru-srch-css0')) { var st = document.createElement('style'); st.id = 'tru-srch-css0'; st.textContent = css; document.head.appendChild(st); }
    ov = document.createElement('div'); ov.id = 'tru-srch-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Search the site');
    ov.innerHTML = '<div id="tru-srch"><div class="top"><label class="tru-fi">' + ICON + '<input type="search" placeholder="What are you looking for? e.g. FHA, HELOC, DSCR, rates" aria-label="Search the site" autocomplete="off"></label><button class="x" aria-label="Close">&times;</button></div>' +
      '<div class="chips">' + ['Rates', 'Pre-approval', 'FHA', 'VA', 'HELOC', 'Refinance', 'DSCR', 'Reverse mortgage', 'Calculators'].map(function (c) { return '<button type="button">' + c + '</button>'; }).join('') + '</div>' +
      '<ul class="tru-fres"></ul><div class="gd"></div></div>';
    document.body.appendChild(ov);
    inp = ov.querySelector('input'); res = ov.querySelector('.tru-fres'); gd = ov.querySelector('.gd');
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('.x').addEventListener('click', close);
    [].forEach.call(ov.querySelectorAll('.chips button'), function (b) { b.addEventListener('click', function () { inp.value = b.textContent; run(); inp.focus(); }); });
    inp.addEventListener('input', run);
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, cur.length - 1); paintSel(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); paintSel(); e.preventDefault(); }
      else if (e.key === 'Enter') { var r = cur[sel > -1 ? sel : 0]; if (r) go(r, 'enter'); e.preventDefault(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('on')) close(); });
    guide();
  }
  function paintSel() { [].forEach.call(res.querySelectorAll('a'), function (a, i) { a.classList.toggle('sel', i === sel); }); }
  function go(r, how) { track('site_search', { query: inp.value, results: cur.length, clicked: r[1], how: how, page: P }); location.href = r[1]; }
  function run() {
    var q = inp.value.trim(); cur = q ? search(q) : []; sel = -1;
    if (!q) { res.innerHTML = ''; gd.style.display = ''; return; }
    gd.style.display = 'none';
    res.innerHTML = cur.length ? cur.map(function (r, i) { return '<li><a href="' + esc(r[1]) + '" data-i="' + i + '" data-tru-cta="find-result">' + esc(r[0]) + '<span>' + esc(r[2]) + '</span></a></li>'; }).join('') :
      '<li class="tru-fnone">No exact match for "' + esc(q) + '". Try a simpler word, <a href="/book-a-call" data-tru-cta="find-none-book">ask us on a free call</a>, or call <a href="tel:+18447755626">(844) 775-5626</a>.</li>';
    [].forEach.call(res.querySelectorAll('a[data-i]'), function (a) { a.addEventListener('click', function (e) { e.preventDefault(); go(cur[+a.getAttribute('data-i')], 'click'); }); });
    clearTimeout(tq); tq = setTimeout(function () { if (q !== lastQ) { lastQ = q; track('site_search', { query: q, results: cur.length, page: P }); } }, 1200);
  }
  function guide(goal) {
    if (!goal) {
      gd.innerHTML = '<h3>Not sure where to start?</h3><p class="s">Pick the one that fits. We will take you to the right first step.</p><div class="gg">' +
        GOALS.map(function (g) { return '<button type="button" data-g="' + g[0] + '" data-tru-cta="start-goal-' + g[0] + '">' + g[1] + '<small>' + g[2] + '</small></button>'; }).join('') + '</div>';
      [].forEach.call(gd.querySelectorAll('button[data-g]'), function (b) { b.addEventListener('click', function () { guide(b.getAttribute('data-g')); }); });
      return;
    }
    var G = GUIDE[goal];
    gd.innerHTML = '<h3>' + G.q + '</h3><div class="gg">' + G.o.map(function (o, i) { return '<a href="' + esc(o[2]) + '" data-o="' + i + '" data-tru-cta="start-' + goal + '-' + i + '">' + o[0] + '<small>' + o[1] + '</small></a>'; }).join('') + '</div>' +
      '<p class="alt">Rather talk it through? <a href="/book-a-call" data-tru-cta="start-' + goal + '-book">Book a free one-on-one</a> or call <a href="tel:+18447755626">(844) 775-5626</a>.</p><button type="button" class="bk">&larr; Back</button>';
    gd.querySelector('.bk').addEventListener('click', function () { guide(); });
    [].forEach.call(gd.querySelectorAll('a[data-o]'), function (a) { a.addEventListener('click', function () { track('start_guide', { goal: goal, choice: a.getAttribute('href'), page: P }); }); });
  }
  function open(mode, q) {
    build(); mergeMenu(); ov.classList.add('on'); document.documentElement.style.overflow = 'hidden';
    inp.value = q || ''; run(); guide();
    if (mode === 'guide') { setTimeout(function () { gd.scrollIntoView({ block: 'start' }); }, 30); }
    else setTimeout(function () { inp.focus(); }, 30);
    track('site_search_opened', { mode: mode || 'search', page: P });
  }
  function close() { ov.classList.remove('on'); document.documentElement.style.overflow = ''; }
  window.truFind = open;

  function headerBtn() {
    if (document.getElementById('tru-fhead')) return true;
    var bk = [].slice.call(document.querySelectorAll('a')).filter(function (a) { return /^\s*Book a free call\s*$/i.test(a.textContent) && a.offsetParent && !a.closest('#tru-fbar,#tru-cnext'); })[0];
    if (!bk) return false;
    if (!document.getElementById('tru-srch-css0')) { var s0 = document.createElement('style'); s0.id = 'tru-srch-css0'; s0.textContent = css; document.head.appendChild(s0); }
    var b = document.createElement('button'); b.type = 'button'; b.id = 'tru-fhead'; b.className = 'tru-fbtn'; b.innerHTML = ICON + 'Search'; b.setAttribute('data-tru-cta', 'find-open-header');
    b.addEventListener('click', function () { open('search'); });
    bk.parentNode.insertBefore(b, bk);

    return true;
  }
  function homeBar() {
    if (P !== '/' || document.getElementById('tru-hsearch')) return true;
    var sub = document.getElementById('tru-hero-sub'), doors = document.getElementById('tru-doors');
    if (!sub || !doors) return false;
    var w = document.createElement('div'); w.id = 'tru-hsearch';
    w.innerHTML = '<label class="tru-fi">' + ICON + '<input type="search" placeholder="Search: FHA, HELOC, DSCR, rates, pre-approval..." aria-label="Search the site" autocomplete="off" readonly></label>';
    sub.parentNode.insertBefore(w, sub.nextSibling);
    var i = w.querySelector('input'), fi = w.querySelector('.tru-fi');
    function o(e) { if (e) e.preventDefault(); open('search'); }
    fi.addEventListener('click', o); i.addEventListener('focus', function () { i.blur(); o(); });
    var ns = document.createElement('p'); ns.id = 'tru-nsure';
    ns.innerHTML = 'Not sure where to start? <a data-tru-cta="find-open-guide-home">Answer 2 quick questions &rarr;</a>';
    ns.querySelector('a').addEventListener('click', function () { open('guide'); });
    doors.appendChild(ns);
    return true;
  }
  var n = 0;
  (function poll() {
    var a = false, b = false;
    try { a = headerBtn(); } catch (e) { a = true; }
    try { b = homeBar(); } catch (e) { b = true; }
    if ((!a || !b) && ++n < 30) setTimeout(poll, 400);
  })();
})();

}catch(e){try{console.warn('tru addon find-start-v1.js',e)}catch(x){}}

;try{
/* TRU UX FIXES Dec 13 v1 - from the PostHog review of real visitors (Dec 3-13):
   1) /rate-watch (55 landings, 6 sign-up clicks): right under "Start My Free Rate Alert" a short "how it works" (3 steps)
      and a second option for people who don't want alerts (free refinance review / today's rates).
   2) "Before you apply" (every page): the first click on an /apply-now link in a visit opens a short panel - what to have
      ready, ~15 minutes, one credit pull, what happens next - with "Start my application" (continues to /apply-now) and
      "Talk to us first". Shown once per visit; later clicks go straight through. PostHog: apply_prep (shown/continue/book).
   3) /tru-pulse-survey: a visitor rage-clicked the gray consent box - only the small square and its text ticked it. Now a click anywhere in the box ticks it.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truUX13) return; window.__truUX13 = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  function track(e, p) { try { if (window.posthog) posthog.capture(e, p); } catch (x) {} }
  function css(t) { var s = document.createElement('style'); s.textContent = t; (document.head || document.documentElement).appendChild(s); }
  var BOOKOWN = 'https://go.oncehub.com/pbtb-refinance-heloc?utm_source=therateupdate&utm_medium=website&utm_campaign=refinance-heloc&utm_content=';

  // 3) Pulse survey consent checkbox
  if (P === '/tru-pulse-survey') {
    css('#q-consent{cursor:pointer}');
    document.addEventListener('click', function (e) {
      var c = e.target && e.target.closest ? e.target.closest('#q-consent') : null; if (!c) return;
      if (e.target.closest('input,label,a')) return;
      var cb = c.querySelector('input[type=checkbox]'); if (!cb) return;
      cb.checked = !cb.checked; cb.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  // 1) Rate Watch
  if (P === '/rate-watch') {
    css('#tru-rwx{max-width:640px;margin:14px auto 18px;text-align:left;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif}' +
      '#tru-rwx ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}' +
      '#tru-rwx li{background:#f4f7fb;border:1px solid #dde3ea;border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.4;color:#2b3b52}' +
      '#tru-rwx li b{display:block;color:#103860;font-size:14.5px;margin-bottom:2px}#tru-rwx li i{font-style:normal;display:inline-block;width:22px;height:22px;border-radius:50%;background:#D4A24A;color:#103860;font-weight:900;text-align:center;line-height:22px;font-size:13px;margin-right:6px}' +
      '#tru-rwx p{text-align:center;font-size:14.5px;color:#4a5a70;margin:10px 0 0}#tru-rwx p a{color:#103860;font-weight:800;text-decoration:underline}' +
      '@media(max-width:600px){#tru-rwx ol{grid-template-columns:1fr}}');
    var n1 = 0;
    (function go() {
      if (document.getElementById('tru-rwx')) return;
      var b = [].slice.call(document.querySelectorAll('a')).filter(function (a) { return /Start My Free Rate Alert/i.test(a.textContent) && a.offsetParent; })[0];
      if (!b) { if (++n1 < 30) setTimeout(go, 400); return; }
      var after = b, nx = b.parentElement;
      // place after the button's own line (and its "Free. Takes about a minute" note if it follows)
      var blk = b; while (blk.parentElement && blk.parentElement.children.length === 1) blk = blk.parentElement;
      after = blk.nextElementSibling && /Takes about a minute/i.test(blk.nextElementSibling.textContent) ? blk.nextElementSibling : blk;
      var d = document.createElement('div'); d.id = 'tru-rwx';
      d.innerHTML = '<ol><li><i>1</i><b>Tell us your loan</b>Your current rate and balance, plus the rate or monthly savings you want.</li>' +
        '<li><i>2</i><b>We watch 30+ lenders</b>Rates are checked every day. No application, no credit pull.</li>' +
        '<li><i>3</i><b>One alert when it hits</b>You hear from us once, when your target is reachable. Stop anytime.</li></ol>' +
        '<p>Want an answer now instead? <a href="' + BOOKOWN + 'rate-watch-review" target="_blank" rel="noopener" data-tru-cta="rw-book-review">Book a free refinance review</a> or <a href="/todays-rates" data-tru-cta="rw-todays-rates">see today\'s rates</a>.</p>';
      after.parentNode.insertBefore(d, after.nextSibling);
    })();
  }

  // 2) Before you apply
  var KEY = 'tru_apply_prep';
  function seen() { try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function mark() { try { sessionStorage.setItem(KEY, '1'); } catch (e) {} }
  var ov;
  function prep(href, src) {
    if (!ov) {
      css('#tru-prep-ov{position:fixed;inset:0;z-index:100001;background:rgba(8,24,44,.62);display:flex;align-items:flex-start;justify-content:center;padding:5vh 12px;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif}' +
        '#tru-prep-ov *{box-sizing:border-box;font-family:inherit!important}#tru-prep{width:100%;max-width:560px;max-height:90vh;overflow:auto;background:#fff;border-radius:16px;padding:22px 22px 18px;box-shadow:0 20px 50px rgba(0,0,0,.3);color:#13233a;position:relative}' +
        '#tru-prep .x{position:absolute;top:10px;right:10px;border:0;background:#eef2f7;color:#103860;font-size:22px;width:38px;height:38px;border-radius:10px;cursor:pointer}' +
        '#tru-prep .k{font-size:12px;font-weight:900;letter-spacing:.12em;color:#13804a;margin:0 0 4px}#tru-prep h2{font-size:24px!important;font-weight:900!important;color:#103860!important;margin:0 0 6px!important;line-height:1.2!important;padding:0!important;border:0!important}#tru-prep h2::before,#tru-prep h2::after{display:none!important;content:none!important}' +
        '#tru-prep .meta{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}#tru-prep .meta span{background:#f4f7fb;border:1px solid #dde3ea;border-radius:999px;padding:5px 10px;font-size:13px;font-weight:700;color:#103860}' +
        '#tru-prep h3{font-size:15.5px!important;font-weight:900!important;color:#103860!important;margin:10px 0 6px!important}#tru-prep ul{margin:0 0 6px 18px;padding:0}#tru-prep li{font-size:14.5px;line-height:1.5;margin:2px 0;color:#2b3b52}' +
        '#tru-prep .b{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}#tru-prep .b a{flex:1;min-width:200px;text-align:center;padding:13px 16px;border-radius:12px;font-weight:900;font-size:16px;text-decoration:none!important}' +
        '#tru-prep .go{background:#D4A24A;color:#103860!important}#tru-prep .bk{background:#103860;color:#fff!important}#tru-prep .f{font-size:12px;color:#5a6a80;margin:12px 0 0}');
      ov = document.createElement('div'); ov.id = 'tru-prep-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Before you apply');
      ov.innerHTML = '<div id="tru-prep"><button class="x" aria-label="Close">&times;</button><p class="k">BEFORE YOU APPLY</p><h2>Here is what to have ready</h2>' +
        '<div class="meta"><span>About 15 minutes</span><span>One credit pull</span><span>30+ lenders compared</span><span>Save and finish later</span></div>' +
        '<h3>Helpful to have handy</h3><ul><li>Photo ID and your Social Security number</li><li>Your last 30 days of pay stubs, or your last 2 years of tax returns if self-employed</li><li>Last 2 years of W-2s</li><li>Last 2 months of bank and retirement statements</li><li>If you own a home: your mortgage statement and homeowners insurance</li></ul>' +
        '<h3>What happens next</h3><ul><li>Our loan team is alerted the moment you submit and reviews your file</li><li>We compare your options across 30+ lenders</li><li>We reach out to walk you through your best options. No commitment until you choose.</li></ul>' +
        '<div class="b"><a class="go" href="/apply-now" data-tru-cta="apply-prep-continue">Start my application &rarr;</a><a class="bk" href="/book-a-call" data-tru-cta="apply-prep-book">Talk to us first</a></div>' +
        '<p class="f">Don\'t have everything? Start anyway: you can upload documents later. Questions? Call <a href="tel:+18447755626">(844) 775-5626</a>. Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781 | Equal Housing Lender</p></div>';
      document.body.appendChild(ov);
      ov.addEventListener('click', function (e) { if (e.target === ov || e.target.classList.contains('x')) { ov.style.display = 'none'; document.documentElement.style.overflow = ''; } });
      ov.querySelector('.go').addEventListener('click', function (e) { e.preventDefault(); track('apply_prep', { step: 'continue', from: ov.getAttribute('data-src'), page: P }); location.href = ov.getAttribute('data-href') || '/apply-now'; });
      ov.querySelector('.bk').addEventListener('click', function () { track('apply_prep', { step: 'book', from: ov.getAttribute('data-src'), page: P }); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.style.display !== 'none') { ov.style.display = 'none'; document.documentElement.style.overflow = ''; } });
    }
    ov.setAttribute('data-href', href); ov.setAttribute('data-src', src || '');
    ov.style.display = 'flex'; document.documentElement.style.overflow = 'hidden';
    mark(); track('apply_prep', { step: 'shown', from: src, page: P });
  }
  if (P !== '/apply-now') {
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null; if (!a) return;
      var h = a.getAttribute('href') || '';
      if (!/^(https?:\/\/(www\.)?therateupdate\.com)?\/apply-now\/?(\?.*)?$/.test(h)) return;
      if (a.closest('#tru-prep')) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
      if (seen()) return;
      e.preventDefault(); e.stopPropagation();
      prep(h, a.getAttribute('data-tru-cta') || a.textContent.trim().slice(0, 40));
    }, true);
  }
})();

}catch(e){try{console.warn('tru addon ux-fixes-dec13-v1.js',e)}catch(x){}}

;try{
/* TRU REVIEWS NEAR CTA v1 (Dec 13, 2026) - Dan: "you choose the reviews". Real client reviews from
   facebook.com/TheRateUpdateWithDanFrio/reviews (word for word, first name + last initial), shown where people decide:
   inside the "Your next step" box under each calculator (#tru-cnext) and in the "Before you apply" panel (#tru-prep).
   One review per box, rotated by page. Link to all reviews on Facebook.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truRV) return; window.__truRV = true;
  var R = [
    ['Thorough, to the point information. He gives Easy to follow / understand explanations about the mortgage, loan process.', 'Carol D.'],
    ['Very honest which is the most important to me. He also doesnt have a problem taking phone calls or calling you back. Just a great guy and is easy to do business with.', 'Doug C.'],
    ['Dan provides accurate and timely information.', 'Robert O.']
  ];
  var FB = 'https://www.facebook.com/TheRateUpdateWithDanFrio/reviews';
  var h = 0, p = location.pathname; for (var i = 0; i < p.length; i++) h = (h * 31 + p.charCodeAt(i)) >>> 0;
  var css = '.tru-rv{display:flex;gap:10px;align-items:flex-start;margin:14px 0 0;padding:10px 12px;border-radius:12px;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif}' +
    '.tru-rv .st{color:#D4A24A;font-size:26px;flex:none;line-height:1;font-family:Georgia,serif!important}.tru-rv q{font-style:italic;font-size:14px;line-height:1.45;quotes:"\\201C" "\\201D"}' +
    '.tru-rv .by{display:block;font-size:12.5px;font-weight:700;margin-top:3px;font-style:normal}.tru-rv .by a{text-decoration:underline;font-weight:700}' +
    '#tru-cnext .tru-rv{background:rgba(255,255,255,.08);color:#e6edf6}#tru-cnext .tru-rv .by,#tru-cnext .tru-rv .by a{color:#D4A24A!important}' +
    '#tru-prep .tru-rv{background:#f4f7fb;border:1px solid #dde3ea;color:#2b3b52}#tru-prep .tru-rv .by,#tru-prep .tru-rv .by a{color:#103860!important}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function el(k) {
    var r = R[k % R.length], d = document.createElement('div'); d.className = 'tru-rv';
    d.innerHTML = '<span class="st" aria-hidden="true">&#10077;</span><div><q></q><span class="by"></span></div>';
    d.querySelector('q').textContent = r[0];
    d.querySelector('.by').innerHTML = '&mdash; ' + r[1] + ', recommends The Rate Update on Facebook &middot; <a href="' + FB + '" target="_blank" rel="noopener" data-tru-cta="reviews-facebook">See reviews</a>';
    return d;
  }
  function place() {
    var c = document.getElementById('tru-cnext');
    if (c && !c.querySelector('.tru-rv')) { var b = c.querySelector('.b'); if (b) b.parentNode.insertBefore(el(h), b.nextSibling); }
    var pr = document.getElementById('tru-prep');
    if (pr && !pr.querySelector('.tru-rv')) { var bb = pr.querySelector('.b'); if (bb) bb.parentNode.insertBefore(el(h + 1), bb.nextSibling); }
  }
  var n = 0; (function go() { place(); if (++n < 40) setTimeout(go, 500); })();
  document.addEventListener('click', function () { setTimeout(place, 50); }, true);
})();

}catch(e){try{console.warn('tru addon reviews-near-cta-v1.js',e)}catch(x){}}

;try{
/* HOMEOWNER PATH v6 (Dec 13, 2026): /heloc program details now live on the page (no trips to the Home Equity app); new Land Loan and New Construction cards; every tru-equity-compass link sitewide (menus, footer, cards) goes to the matching /heloc section; submit-a-scenario goes to the HELOC booking page.
   TRU HOMEOWNER PATH v5 (Dec 13, 2026; v5: rate-and-term guide now sits right before the FAQ inside the page (it had landed above the H1); homepage 'I own a home' card lists the same 4 goals as /homeowners - Wealth Builder, lower my rate / fixed, cash out, HELOC options; v4: v4: one visible Illinois line (same for every visitor, Google-safe) under the Wealth Builder on /heloc and in the /homeowners panel note, pointing IL homeowners to the 2nd-Lien HELOC, HELOC Express and 5-Day HELOC; v3: v3: Wealth Builder state note on /heloc matches /wealth-builder - not available in IL, NY or HI; in TX second homes and investment properties only; v2: v2: the /homeowners goal panel goes after the hero's lead line so the navy header stays whole) - Dan: "go in as a homeowner looking to refinance - make sure they know about Wealth Builder,
   then all their options: rate and term to a fixed rate, then cash out, then all their HELOC options - simple, easy to navigate,
   optimized for Google." Clients never leave the site.
   1) /homeowners       "What do you want to do?" panel right under the H1: Wealth Builder (#1) | Lower my rate / fixed | Cash out | HELOC options
   2) /refinance-rates  rate-and-term guide (#tru-rt) above its FAQ; /home-refinance (duplicate of it; /refinance forwards there) now forwards here
   3) /cash-out-refinance  new page: requirements by loan type, cash-out estimator, cash-out vs HELOC, FAQ + schema
   4) /heloc            new page: every TRU home equity program on one page (Wealth Builder first), chooser, comparison, FAQ + schema
   5) "I Own a Home" menu rebuilt in that order; links to the HELOC app's program list now go to /heloc.
   Figures: program limits from Dan's TRU Home Equity program guide (Dec 2026); cash-out rules per Fannie/Freddie/FHA/VA as of Dec 2026.
   Estimates only. PostHog: calculator_used {tool:'cash-out'}. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truHP) return; window.__truHP = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  if (P === '/home-refinance') {
    try { var c = document.createElement('link'); c.rel = 'canonical'; c.href = 'https://www.therateupdate.com/refinance-rates'; (document.head || document.documentElement).appendChild(c); } catch (e) {}
    location.replace('/refinance-rates' + location.search + location.hash); return;
  }
  var UTM = '?utm_source=therateupdate&utm_medium=website&utm_campaign=refinance-heloc&utm_content=';
  var BOOK = 'https://go.oncehub.com/pbtb-refinance-heloc' + UTM;
  var APP = 'https://tru-equity-compass.lovable.app/programs/';
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function track(t) { try { if (window.posthog) posthog.capture('calculator_used', { tool: t }); } catch (e) {} }

  var css = [
    '.tru-hp{font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;color:#13233a}',
    '.tru-hp *{box-sizing:border-box}',
    '.tru-hp .w{max-width:1040px;margin:0 auto;padding:0 18px}',
    '.tru-hp .eye{font-size:12px;font-weight:900;letter-spacing:.12em;color:#13804a;margin:0 0 6px}',
    '.tru-hp h1{font-size:42px!important;line-height:1.12!important;font-weight:900!important;color:#103860!important;margin:8px 0 12px!important;text-align:center}',
    '.tru-hp .lead{text-align:center;font-size:18px;color:#4a5a70;max-width:800px;margin:0 auto 22px;line-height:1.55}',
    '.tru-hp h2{font-size:29px!important;font-weight:900!important;color:#103860!important;margin:0 0 10px!important;line-height:1.2!important}',
    '.tru-hp h3{font-size:19px!important;font-weight:800!important;color:#103860!important;margin:18px 0 6px!important;line-height:1.25!important}',
    '.tru-hp p,.tru-hp li{font-size:16.5px;line-height:1.62;color:#2b3b52}',
    '.tru-hp a{color:#103860;font-weight:700}',
    '.tru-hp .sec{padding:34px 0}.tru-hp .alt{background:#f4f7fb}',
    '.tru-hp .doors{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:6px 0 10px}',
    '.tru-hp .door{display:block;background:#fff;border:1px solid #dde3ea;border-radius:14px;padding:16px 15px;text-decoration:none!important;box-shadow:0 6px 18px rgba(16,56,96,.07);transition:transform .15s}',
    '.tru-hp .door:hover{transform:translateY(-2px)}',
    '.tru-hp details.more{margin:4px 0 10px;border-top:1px solid #e6ebf1;padding-top:8px}.tru-hp details.more summary{cursor:pointer;font-weight:800;color:#103860;font-size:15px}.tru-hp details.more ul{margin:8px 0 6px 18px;padding:0}.tru-hp details.more li{font-size:14.5px;line-height:1.5;margin:3px 0}.tru-hp details.more .fine{font-size:12.5px;color:#5a6a80;margin:6px 0 0}',
    '.tru-hp .door .n{display:block;font-size:11.5px;font-weight:900;letter-spacing:.1em;color:#13804a;margin-bottom:6px}',
    '.tru-hp .door b{display:block;font-size:18px;color:#103860;line-height:1.25;margin-bottom:6px}',
    '.tru-hp .door span.d{display:block;font-size:14px;color:#4a5a70;line-height:1.45;font-weight:500}',
    '.tru-hp .door span.go{display:block;margin-top:10px;font-size:14px;font-weight:800;color:#103860}',
    '.tru-hp .door.star{background:#103860;border:0}',
    '.tru-hp .door.star .n{color:#D4A24A}.tru-hp .door.star b{color:#fff}.tru-hp .door.star span.d{color:#cfd9e6}.tru-hp .door.star span.go{color:#D4A24A}',
    '.tru-hp .small{font-size:14.5px;color:#4a5a70;text-align:center;margin:8px 0 0}',
    '.tru-hp .quick{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:14px 0 6px}',
    '.tru-hp .q{background:#103860;border-radius:12px;padding:13px 12px;color:#fff}',
    '.tru-hp .q b{display:block;font-size:22px;font-weight:900;color:#fff;line-height:1.1;margin-bottom:4px}',
    '.tru-hp .q span{font-size:13px;line-height:1.35;color:#cfd9e6;display:block}',
    '.tru-hp .tw{overflow-x:auto;margin:10px 0 6px;border:1px solid #dde3ea;border-radius:12px}',
    '.tru-hp table{width:100%;border-collapse:collapse;font-size:15px;background:#fff}',
    '.tru-hp th{background:#103860;color:#fff;text-align:left;padding:10px 12px;font-size:13px;letter-spacing:.04em}',
    '.tru-hp td{padding:10px 12px;border-bottom:1px solid #eef1f5;vertical-align:top}',
    '.tru-hp tr:last-child td{border-bottom:0}.tru-hp td:first-child{font-weight:700;color:#103860}',
    '.tru-hp .feature{display:grid;grid-template-columns:1.3fr 1fr;gap:20px;align-items:center;background:#103860;border-radius:18px;padding:24px;color:#fff;margin:8px 0 22px}',
    '.tru-hp .feature h2{color:#fff!important}.tru-hp .feature p{color:#dbe4ef}.tru-hp .feature .eye{color:#D4A24A}',
    '.tru-hp .feature ul{margin:0;padding-left:18px}.tru-hp .feature li{color:#fff;font-size:15.5px}',
    '.tru-hp .cards{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin:12px 0}',
    '.tru-hp .card{background:#fff;border:1px solid #dde3ea;border-radius:14px;padding:18px;box-shadow:0 6px 18px rgba(16,56,96,.06)}',
    '.tru-hp .card h3{margin-top:0!important}',
    '.tru-hp .card .facts{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}',
    '.tru-hp .card .facts span{background:#eef3f9;color:#103860;font-size:13px;font-weight:800;padding:5px 9px;border-radius:999px}',
    '.tru-hp .card .best{font-size:14.5px;color:#13804a;font-weight:700;margin:0 0 10px}',
    '.tru-hp .card .lk{display:flex;flex-wrap:wrap;gap:12px;font-size:14.5px}',
    '.tru-hp .ex{background:#f5f8fb;border:1px solid #dde3ea;border-radius:12px;padding:14px 16px;margin:12px 0}',
    '.tru-hp .tip{background:#eaf6ef;border-left:4px solid #13804a;border-radius:10px;padding:13px 16px;margin:14px 0}',
    '.tru-hp .gold{background:#fff6e3;border-left:4px solid #D4A24A;border-radius:10px;padding:13px 16px;margin:14px 0}',
    '.tru-hp .ctas{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 8px}',
    '.tru-hp .ctas a{display:inline-block;padding:13px 20px;border-radius:10px;font-weight:800;font-size:15.5px;text-decoration:none!important}',
    '.tru-hp .c1{background:#D4A24A;color:#103860!important}.tru-hp .c2{background:#103860;color:#fff!important}.tru-hp .c3{background:#fff;color:#103860!important;border:2px solid #103860}',
    '.tru-hp .calc{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}',
    '.tru-hp .box{background:#fff;border:1px solid #dde3ea;border-radius:14px;padding:18px}',
    '.tru-hp label{display:block;font-size:14px;font-weight:800;color:#13233a;margin:12px 0 5px}',
    '.tru-hp .in{display:flex;align-items:center;border:1px solid #c9d3df;border-radius:9px;padding:0 10px;height:42px;background:#fff}',
    '.tru-hp .in input,.tru-hp select{border:0;outline:0;width:100%;font-size:16px;font-weight:700;color:#103860;background:transparent;height:40px}',
    '.tru-hp select{border:1px solid #c9d3df;border-radius:9px;padding:0 8px;height:42px}',
    '.tru-hp .res{background:#103860;color:#fff;border-radius:14px;padding:20px}',
    '.tru-hp .res .k{font-size:12px;font-weight:900;letter-spacing:.1em;color:#D4A24A;margin:0}',
    '.tru-hp .res .big{font-size:38px;font-weight:900;color:#fff;margin:4px 0 10px;line-height:1.05}',
    '.tru-hp .res p{color:#dbe4ef;font-size:15px;margin:0 0 6px}',
    '.tru-hp details{background:#fff;border:1px solid #dde3ea;border-radius:12px;padding:12px 16px;margin:8px 0}',
    '.tru-hp summary{font-weight:800;color:#103860;cursor:pointer;font-size:16px}',
    '.tru-hp details p{margin:8px 0 0}',
    '.tru-hp .disc{font-size:12.5px;color:#6a778a;line-height:1.5;margin-top:12px}',
    'body.tru-hp-on section.is-section,body.tru-hp-on #tru-p4-end{display:none!important}',
    '@media(max-width:900px){.tru-hp .doors{grid-template-columns:1fr 1fr}.tru-hp .feature,.tru-hp .calc{grid-template-columns:1fr}.tru-hp .quick{grid-template-columns:1fr 1fr}}',
    '@media(max-width:600px){.tru-hp .doors,.tru-hp .cards{grid-template-columns:1fr}.tru-hp h1{font-size:30px!important}.tru-hp h2{font-size:23px!important}.tru-hp .ctas a{width:100%;text-align:center}}'
  ].join('');
  function addCss() { if (document.getElementById('tru-hp-css')) return; var s = document.createElement('style'); s.id = 'tru-hp-css'; s.textContent = css; document.head.appendChild(s); }

  var DOORS = '<div class="doors">' +
    '<a class="door star" href="/wealth-builder" data-tru-cta="own-door-wb"><span class="n">#1 PROGRAM</span><b>Pay your home off faster</b><span class="d">The Wealth Builder replaces your mortgage with a first-lien line of credit, so your paycheck works against your balance.</span><span class="go">See the Wealth Builder &rarr;</span></a>' +
    '<a class="door" href="/refinance-rates#tru-rt" data-tru-cta="own-door-rt"><span class="n">RATE AND TERM</span><b>Lower my rate or switch to a fixed rate</b><span class="d">Lower your payment, get out of an ARM, or shorten your term. No cash out.</span><span class="go">See refinance rates &rarr;</span></a>' +
    '<a class="door" href="/cash-out-refinance" data-tru-cta="own-door-co"><span class="n">CASH OUT</span><b>Take cash out of my home</b><span class="d">Replace your mortgage with a bigger one and take the difference in cash.</span><span class="go">See cash-out options &rarr;</span></a>' +
    '<a class="door" href="/heloc" data-tru-cta="own-door-heloc"><span class="n">KEEP YOUR RATE</span><b>Open a HELOC or home equity loan</b><span class="d">Keep your first mortgage and borrow against your equity. 8 programs, including 5-day funding.</span><span class="go">See HELOC options &rarr;</span></a></div>';

  function hubDoors() {
    if (P !== '/homeowners' || document.getElementById('tru-hp-doors')) return;
    var h1 = document.querySelector('h1'); if (!h1) return;
    addCss();
    var d = document.createElement('div'); d.id = 'tru-hp-doors'; d.className = 'tru-hp'; d.style.cssText = 'max-width:1040px;margin:14px auto 22px;padding:0 6px';
    d.innerHTML = '<p class="eye" style="text-align:center">WHAT DO YOU WANT TO DO?</p>' + DOORS +
      '<p class="small">Not sure which one? <a href="/homeowner-options" data-tru-cta="own-door-compare">Compare every option side by side</a> &middot; Have an FHA or VA loan? <a href="/fha-refinance">FHA Streamline</a> &middot; <a href="/va-refinance">VA IRRRL</a> &middot; Not ready? <a href="/rate-watch">Set a free rate alert</a></p>' +
      '<p class="small" style="margin-top:4px"><b>In Illinois?</b> The Wealth Builder is not available in IL yet. See the <a href="/heloc#second" data-tru-cta="own-door-il">2nd-Lien HELOC, HELOC Express and 5-Day HELOC</a>.</p>';
    var after = h1.nextElementSibling && /\blead\b/.test(h1.nextElementSibling.className || '') ? h1.nextElementSibling : h1;
    after.parentNode.insertBefore(d, after.nextSibling);
  }

  var RT = '<p class="eye">RATE-AND-TERM REFINANCE</p>' +
    '<h2>Lower Your Rate or Switch to a Fixed Rate</h2>' +
    '<p>A rate-and-term refinance replaces your mortgage with a new one at a better rate, a different term, or a fixed rate instead of an adjustable one, without taking cash out. It is the simplest refinance and usually gets the lowest refinance rates.</p>' +
    '<h3>When a rate-and-term refinance makes sense</h3>' +
    '<ul><li><b>Rates are lower than yours.</b> The old rule of "1% lower" is outdated; what matters is how fast the monthly savings pay back the closing costs. Run the <a href="/mortgage-basics/refinance">break-even calculator</a>.</li>' +
    '<li><b>You have an ARM that is about to adjust.</b> Locking a fixed rate protects your payment from future rate jumps.</li>' +
    '<li><b>You want to pay it off sooner.</b> Moving from 30 years to 20 or 15 years usually lowers the rate and saves a large amount of interest. Or keep your term and look at the <a href="/wealth-builder">Wealth Builder</a>.</li>' +
    '<li><b>You want to drop FHA mortgage insurance.</b> With about 20% equity, refinancing from FHA to conventional removes MIP.</li>' +
    '<li><b>You need to take someone off the loan</b> after a divorce or a change in the household.</li></ul>' +
    '<div class="tw"><table><thead><tr><th>Your loan today</th><th>Fastest way to refinance</th></tr></thead><tbody>' +
    '<tr><td>FHA loan</td><td><a href="/fha-refinance">FHA Streamline</a>: usually no appraisal and no income documents. <a href="/fha-streamline-calculator">Run the streamline calculator</a>.</td></tr>' +
    '<tr><td>VA loan</td><td><a href="/va-refinance">VA IRRRL</a>: a streamlined VA-to-VA refinance, usually with no appraisal.</td></tr>' +
    '<tr><td>Conventional loan</td><td>A conventional rate-and-term refinance, often up to 95% of your home\'s value.</td></tr>' +
    '<tr><td>Adjustable-rate loan</td><td>Refinance into a 30, 20 or 15-year fixed rate before the adjustment.</td></tr></tbody></table></div>' +
    '<div class="gold"><b>Not ready yet?</b> Tell us the rate or payment you are waiting for and <a href="/rate-watch">Rate Watch</a> sends one free alert when it is available. No application, no credit pull.</div>' +
    '<div class="ctas"><a class="c1" href="' + BOOK + 'rate-and-term" target="_blank" rel="noopener" data-bl="homeowners" data-tru-cta="rt-book">Talk to our team about my refinance</a>' +
    '<a class="c2" href="/apply-now" data-tru-cta="rt-apply">Start my refinance application</a>' +
    '<a class="c3" href="/cash-out-refinance" data-tru-cta="rt-cashout">Need cash too? See cash-out options</a></div>';

  function rateTerm() {
    if (P !== '/refinance-rates' || document.getElementById('tru-rt')) return;
    var hs = [].slice.call(document.querySelectorAll('h2')).filter(function (h) { return /refinance rate questions/i.test(h.textContent); });
    var anchor = hs[0]; if (!anchor) return;
    var h1 = document.querySelector('h1'); if (!h1) return;
    var target = anchor;
    while (target.parentElement && !target.parentElement.contains(h1)) target = target.parentElement;
    if (!target.parentElement) return;
    addCss();
    var s = document.createElement('section'); s.id = 'tru-rt'; s.className = 'tru-hp';
    s.innerHTML = '<div class="tru-fb tru-open" style="max-width:900px;margin:30px auto;padding:0 6px">' + RT + '</div>';
    target.parentNode.insertBefore(s, target);
    if (location.hash === '#tru-rt') setTimeout(function () { s.scrollIntoView({ block: 'start' }); }, 300);
  }

  var CO_FAQ = [
    ['How much cash can I get from a cash-out refinance?', 'Most conventional and FHA cash-out refinances let your new loan go up to 80% of your home\'s value. Your cash is that amount minus what you owe now and your closing costs. VA cash-out loans can go higher, usually up to 90% at most lenders.'],
    ['Are cash-out refinance rates higher?', 'Usually a little. Lenders price cash-out loans slightly higher than a plain rate-and-term refinance, and the gap grows at lower credit scores and higher loan-to-value. Shopping 30+ lenders is how we narrow it.'],
    ['Cash-out refinance or HELOC: which is better?', 'If your current mortgage rate is well below today\'s rates, a HELOC or home equity loan usually costs less because you keep your low first-mortgage rate and only pay a higher rate on the new money. If today\'s rate is close to or lower than yours, a cash-out refinance can be simpler with one payment.'],
    ['How long do I need to own my home before a cash-out refinance?', 'For a conventional cash-out, the loan being paid off generally must be at least 12 months old, and you usually need 6 months on title. FHA generally requires 12 months of ownership and on-time payments. VA generally requires 210 days from your first payment.'],
    ['What credit score do I need for a cash-out refinance?', 'Most lenders look for about 620 on conventional and VA cash-out loans. FHA allows 580, though many lenders set a higher floor. Higher scores get better pricing.'],
    ['Are there costs to a cash-out refinance?', 'Yes. Expect normal closing costs, often 2% to 5% of the loan, usually rolled into the new loan. FHA adds a 1.75% upfront mortgage insurance premium; VA adds a funding fee unless you are exempt.']
  ];
  var CO = function () { return '<div class="sec"><div class="w">' +
    '<p class="eye" style="text-align:center">CASH-OUT REFINANCE</p>' +
    '<h1>Cash-Out Refinance: How Much You Can Get, Rates and Requirements</h1>' +
    '<p class="lead">A cash-out refinance replaces your mortgage with a larger one and pays you the difference in cash. Use it to pay off high-interest debt, fund a renovation, or build a cushion. Here is how much you could get and whether it beats a HELOC.</p>' +
    '<div class="quick"><div class="q"><b>80%</b><span>max loan-to-value for most conventional and FHA cash-out loans</span></div><div class="q"><b>90%</b><span>common VA cash-out limit at most lenders</span></div><div class="q"><b>620</b><span>score most lenders want (FHA allows 580)</span></div><div class="q"><b>12 mo</b><span>typical loan age before a conventional cash-out</span></div></div>' +
    '<div class="gold"><b>Want to pay your home off faster, not just pull cash?</b> The <a href="/wealth-builder" data-tru-cta="co-wb">Wealth Builder</a> pays off your mortgage and debts inside one first-lien line of credit, so every deposit lowers your balance.</div>' +
    '</div></div>' +
    '<div class="sec alt"><div class="w"><h2>Cash-Out Refinance Calculator</h2><p>Enter your numbers to estimate the most cash you could take out. Estimates only; your appraisal and lender decide the final amount.</p>' +
    '<div class="calc"><div class="box">' +
    '<label for="co-hv">Home value</label><div class="in"><span>$</span><input id="co-hv" inputmode="numeric" value="450,000"></div>' +
    '<label for="co-bal">What you owe now</label><div class="in"><span>$</span><input id="co-bal" inputmode="numeric" value="250,000"></div>' +
    '<label for="co-ty">Loan type</label><select id="co-ty"><option value="0.8">Conventional (up to 80%)</option><option value="0.8">FHA (up to 80%)</option><option value="0.9">VA (up to 90% at most lenders)</option><option value="0.75">Investment property, 1 unit (up to 75%)</option></select>' +
    '<label for="co-cc">Estimated closing costs</label><select id="co-cc"><option value="0.03">About 3% of the new loan</option><option value="0.02">About 2%</option><option value="0.05">About 5%</option></select></div>' +
    '<div class="res" id="co-res"></div></div></div></div>' +
    '<div class="sec"><div class="w"><h2>Cash-Out Refinance Requirements by Loan Type</h2>' +
    '<div class="tw"><table><thead><tr><th>Requirement</th><th>Conventional</th><th>FHA</th><th>VA</th></tr></thead><tbody>' +
    '<tr><td>Max loan-to-value</td><td>80% (primary, 1 unit)</td><td>80%</td><td>Up to 100% by rule; most lenders 90%</td></tr>' +
    '<tr><td>Typical credit score</td><td>About 620+</td><td>580+ (lenders often higher)</td><td>About 620+ at most lenders</td></tr>' +
    '<tr><td>Seasoning</td><td>Loan paid off at least 12 months old; 6 months on title</td><td>12 months owned and lived in, on-time payments</td><td>210 days from your first payment</td></tr>' +
    '<tr><td>Mortgage insurance or fees</td><td>None at 80% or less</td><td>1.75% upfront plus yearly MIP</td><td>Funding fee unless exempt (disability pay)</td></tr>' +
    '<tr><td>Property</td><td>Primary, second home or investment (lower limits)</td><td>Primary home only</td><td>Primary home only</td></tr></tbody></table></div>' +
    '<h2 style="margin-top:28px!important">Cash-Out Refinance vs HELOC: Which Keeps More Money in Your Pocket?</h2>' +
    '<p>The deciding question is simple: <b>is your current mortgage rate below today\'s rates?</b></p>' +
    '<ul><li><b>Yes, my rate is low:</b> keep it. A <a href="/heloc">HELOC or home equity loan</a> puts the higher rate only on the new money. The <a href="/5-day-heloc">5-Day HELOC</a> can fund in as fast as 5 days.</li>' +
    '<li><b>No, today\'s rates are close to or lower than mine:</b> a cash-out refinance can lower or match your rate and give you one payment.</li>' +
    '<li><b>I want to be mortgage-free faster:</b> look at the <a href="/wealth-builder">Wealth Builder</a> first-lien HELOC.</li></ul>' +
    '<p>See all six home equity options side by side on <a href="/homeowner-options">Cash-Out Refinance vs HELOC</a>, or check today\'s <a href="/refinance-rates">refinance rates</a>.</p>' +
    '<h2 style="margin-top:28px!important">Cash-Out Refinance Questions</h2>' + CO_FAQ.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') +
    '<p class="eye" style="margin-top:24px">YOUR NEXT STEP</p><div class="ctas"><a class="c1" href="' + BOOK + 'cash-out-refinance" target="_blank" rel="noopener" data-bl="homeowners" data-tru-cta="co-book">Talk to our team about cash out</a><a class="c2" href="/apply-now" data-tru-cta="co-apply">Start my application</a><a class="c3" href="tel:+18447755626" data-tru-cta="co-call">Call (844) 775-5626</a></div>' +
    '<p class="disc">Estimates only, for education; not a loan offer or commitment to lend. Limits, seasoning and pricing vary by lender, loan type and state, and can change. Not all borrowers qualify. Mortgage products are originated by PBT Bancorp, NMLS #257781. Dan Frio, NMLS #246527. 524 Main St, Hazard, KY 41701. Equal Housing Lender.</p>' +
    '</div></div>'; };

  function coCalc() {
    var g = function (id) { return document.getElementById(id); };
    var num = function (el) { return parseFloat(String(el.value).replace(/[^0-9.]/g, '')) || 0; };
    var hv = num(g('co-hv')), bal = num(g('co-bal')), ltv = parseFloat(g('co-ty').value), cc = parseFloat(g('co-cc').value);
    var maxLoan = hv * ltv, costs = maxLoan * cc, cash = maxLoan - bal - costs;
    var out = g('co-res'); if (!out) return;
    out.innerHTML = cash > 0
      ? '<p class="k">ESTIMATED CASH TO YOU</p><p class="big">' + money(cash) + '</p><p>New loan up to ' + money(maxLoan) + ' (' + Math.round(ltv * 100) + '% of ' + money(hv) + ')</p><p>Pays off your ' + money(bal) + ' balance and about ' + money(costs) + ' in closing costs</p><p style="margin-top:10px">Is your current rate low? Compare a <a href="/heloc" style="color:#D4A24A">HELOC</a> before you replace it.</p>'
      : '<p class="k">NOT ENOUGH EQUITY YET</p><p class="big">' + money(0) + '</p><p>At ' + Math.round(ltv * 100) + '% of your home\'s value there is no cash left after paying off your balance and costs. A <a href="/heloc" style="color:#D4A24A">HELOC up to 90% to 95% combined</a> may still work.</p>';
  }

  var HE_FAQ = [
    ['What is a HELOC?', 'A home equity line of credit (HELOC) is a revolving line secured by your home. You draw what you need, pay interest only on what you use, and can draw again as you pay it down. Most have a 10-year draw period followed by a repayment period, with a variable rate tied to the Prime Rate.'],
    ['How much can I borrow with a HELOC?', 'Most of our second-lien HELOCs allow your mortgage plus the line to reach 90% to 95% of your home\'s value with strong credit, up to $750,000 depending on the program. The 5-Day HELOC offers lines from $5,000 to $1,000,000.'],
    ['What is a first-lien HELOC?', 'A first-lien HELOC replaces your mortgage instead of sitting behind it. Your paycheck goes into the line and lowers the balance every day, then you draw for bills. That is how the Wealth Builder can pay a home off years sooner for disciplined borrowers with positive monthly cash flow.'],
    ['HELOC or home equity loan?', 'Pick a HELOC when you want flexibility to draw over time. Pick a fixed-rate home equity loan when you want one lump sum and a fixed payment. The 5-Day HELOC also fixes the rate on the initial draw.'],
    ['HELOC or cash-out refinance?', 'If your first mortgage rate is lower than today\'s rates, a HELOC usually costs less because you keep that low rate. If today\'s rates are close to or below yours, a cash-out refinance can make sense. See the cash-out refinance page for the math.'],
    ['What credit score do I need for a HELOC?', 'Our 2nd-lien HELOC, fixed-rate home equity loan and renovation HELOC start at a 640 score, and HELOC Express and the bridge and investment HELOCs start at 680. Higher scores allow more borrowing and better pricing. Ask us about the Wealth Builder\'s guidelines for your scenario.']
  ];
  function card(o) {
    return '<div class="card" id="' + o.id + '"><h3>' + o.t + '</h3><div class="facts">' + o.f.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
      '<p>' + o.d + '</p><p class="best">Best for: ' + o.b + '</p>' + (o.x ? '<details class="more"><summary>Program details</summary><ul>' + o.x.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="fine">Program limits, not a quote. Your amount and rate depend on credit, CLTV, property, state and lender guidelines.</p></details>' : '') + '<div class="lk">' +
      (o.page ? '<a href="' + o.page + '" data-tru-cta="heloc-card-' + o.id + '">' + o.pl + ' &rarr;</a>' : '<a href="/apply-now" data-tru-cta="heloc-apply-' + o.id + '">Apply &rarr;</a>') +
      '<a href="' + BOOK + 'heloc-' + o.id + '" target="_blank" rel="noopener" data-bl="homeowners" data-tru-cta="heloc-quote-' + o.id + '">Get my quote &rarr;</a></div></div>';
  }
  var PROGRAMS = [
    { id: 'five', t: '5-Day HELOC', f: ['$5K to $1M', 'Fixed rate on first draw', 'Funding in as fast as 5 days'], d: 'Apply online and see your line amount with no impact to your credit score. Your first mortgage stays exactly as it is, and most lines up to $400,000 skip the full appraisal.', b: 'fast cash with a predictable payment', page: '/5-day-heloc', pl: 'See the 5-Day HELOC' },
    { id: 'express', x: ['Loan amounts $25,000 to $400,000','Credit score as low as 680; up to 95% CLTV with 720+ (90% with 680+)','10-year interest-only draw, then 20-year repayment','Variable rate (Prime + margin), 4.95% floor, 2-point yearly cap, 18% lifetime cap','Primary home 1 to 2 units or a 1-unit second home','Automated valuation instead of a full appraisal; decision typically in 1 business day','No prepayment penalty and no minimum first draw. Not available in Texas'], t: 'HELOC Express', f: ['Up to $400,000', 'Up to 95% CLTV', '680+ credit'], d: 'The fastest underwriting in our lineup: a decision typically in 1 business day and no full appraisal. 10-year interest-only draw, then 20-year repayment. Not available in Texas.', b: 'speed with strong credit and equity', app: 'heloc-express' },
    { id: 'second', x: ['Loan amounts $25,000 to $750,000','Credit score as low as 640 (80% CLTV); 680+ up to 90%; 720+ up to 95%','Primary homes 1 to 4 units and 1-unit second homes (3 to 4 units: 75% CLTV, 680+)','10-year interest-only draw, then 20-year repayment','Variable rate (Prime + margin), 4.95% floor, 2-point yearly cap, 18% lifetime cap','Debt-to-income up to 43% (45% with 720+ credit)','No full appraisal on most lines under $400,000. Not available in Texas'], t: '2nd-Lien HELOC', f: ['Up to $750,000', 'Up to 95% CLTV', '640+ credit'], d: 'The classic HELOC: keep your low first-mortgage rate and add a flexible line behind it. Draw, repay and draw again for 10 years.', b: 'keeping a low first-mortgage rate', app: 'second-lien-heloc' },
    { id: 'fixed', x: ['Loan amounts $50,000 to $500,000','Credit score as low as 640; up to 90% CLTV with 680+ (80% at 640 to 679)','10, 15 or 20-year fixed term with a fixed principal-and-interest payment','Primary homes 1 to 2 units and second homes (80% CLTV); no investment properties','Debt-to-income up to 43%','No prepayment penalty. Not available in Texas'], t: 'Fixed-Rate Home Equity Loan', f: ['Up to $500,000', 'Up to 90% CLTV', '10, 15 or 20 years'], d: 'One lump sum with a fixed rate and a predictable principal-and-interest payment. Not available in Texas.', b: 'a one-time expense like debt payoff or a big project', app: 'fixed-rate-home-equity-loan' },
    { id: 'reno', x: ['Loan amounts $50,000 to $750,000','Borrow up to 95% of the after-renovation value (720+ credit, primary 1-unit)','Total loans cannot exceed 125% of today\'s value; final approval uses a full appraisal','10-year interest-only draw, then 20-year repayment','Variable rate (Prime + margin), 4.95% floor, 2-point yearly cap, 18% lifetime cap','Primary home 1 to 2 units or a 1-unit second home. Not available in Texas'], t: 'Renovation HELOC', f: ['Up to $750,000', 'Up to 95% CLTV', 'Based on after-repair value'], d: 'Borrow against what your home will be worth after the renovation, not just what it is worth today. Not available in Texas.', b: 'remodels, additions and major repairs', app: 'renovation-heloc' },
    { id: 'bridge', x: ['Loan amounts $50,000 to $1,000,000, up to 80% CLTV','Credit score as low as 680','Open the line on your current home, even while it is listed for sale','First or second lien on a 1-unit primary residence','Debt-to-income up to 43%, or up to 49.99% with a pending sale counting both payments','10-year interest-only draw, then 20-year repayment; variable rate with a 6.95% floor. Not available in Texas'], t: 'Bridge Loan HELOC', f: ['Up to $1,000,000', 'Up to 80% CLTV', '680+ credit'], d: 'Use the equity in your current home to buy the next one before it sells, so you can make a non-contingent offer. Not available in Texas.', b: 'moving up without selling first', app: 'bridge-loan-heloc' },
    { id: 'invest', x: ['Loan amounts $50,000 to $250,000 as a second lien on a 1 to 4 unit rental','Credit score as low as 680; up to 80% CLTV on a 1-unit rental with 720+ (65% for 2 units, 50% for 3 to 4)','5-year interest-only draw, then 10-year repayment','Variable rate (Prime + margin), 6.95% floor, 2-point yearly cap, 18% lifetime cap','Reserves: 12 months under $100,000, 18 months from $100,000 to $250,000','Debt-to-income up to 43%. Not available in Texas'], t: 'Investment Property HELOC', f: ['Up to $250,000', 'Up to 80% CLTV', '1 to 4 unit rentals'], d: 'Tap the equity in a residential rental for your next down payment or improvements.', b: 'landlords growing a portfolio', app: 'investment-heloc' },
    { id: 'land', t: 'Land Loan', f: ['$50,000 to $500,000', 'Up to 80% LTV', '680+ credit'], d: 'Buy or refinance vacant land, up to 20 acres, with a 10-year fixed rate and no prepayment penalty. Available in all states.', b: 'buying a lot to build on later', x: ['10-year fixed rate, principal-and-interest payments', 'Vacant land up to 20 acres; non-residential zoning prices higher', 'Property taxes (and flood insurance if required) are escrowed', 'Reserves: none under 50% LTV, 3 months up to 65%, 6 months above 65%', 'Available in all 50 states, including Texas'] },
    { id: 'newc', t: 'New Construction 1st-Lien Line', f: ['$50,000 to $1,999,000', 'Up to 85% LTV', '680+ credit'], d: 'A first-lien line of credit to build your home: draw as construction moves along, interest-only payments, then repayment. Every file is reviewed with Dan first.', b: 'building a primary home or second home', x: ['3-year draw period; interest-only for 10 years including the draw, then 20-year repayment', 'Up to $1,999,000 at 65% LTV or less; up to $1,000,000 above 65%', 'Variable rate (Prime + margin), 4.95% floor, 2-point yearly cap, 18% lifetime cap', 'Debt-to-income up to 45%', 'Primary homes 1 to 4 units and second homes. Not available in Texas'] }
  ];
  var HE = function () { return '<div class="sec"><div class="w">' +
    '<p class="eye" style="text-align:center">HELOCS AND HOME EQUITY LOANS</p>' +
    '<h1>HELOC Options: Every Home Equity Line We Offer</h1>' +
    '<p class="lead">Keep your first mortgage and borrow against your equity, or replace your mortgage with a line that pays your home off faster. Every program, one application, compared for you.</p>' +
    '<div class="feature"><div><p class="eye">#1 PROGRAM &middot; FIRST-LIEN HELOC</p><h2>The Wealth Builder: Pay Your Home Off in Years, Not Decades</h2>' +
    '<p>The Wealth Builder replaces your mortgage with a first-lien line of credit. Your paycheck goes in, your balance drops every day, and you draw only what you need for bills. Borrowers with positive monthly cash flow can pay their home off years sooner without a bigger payment.</p>' +
    '<div class="ctas"><a class="c1" href="/wealth-builder" data-tru-cta="heloc-wb">Watch how it works &amp; run my numbers</a><a class="c3" href="' + BOOK + 'heloc-wealth-builder" target="_blank" rel="noopener" data-bl="homeowners" data-tru-cta="heloc-wb-book">Talk to our team</a></div></div>' +
    '<ul><li>Up to $750,000</li><li>Up to 90% of your home\'s value</li><li>Pay off your mortgage and other debts inside one line</li><li>Draw back out in an emergency instead of using credit cards</li><li style="font-size:13px;color:#cfd9e6">Not available in IL, NY or HI; in TX, second homes and investment properties only.</li></ul></div>' +
    '<div class="tip" id="tru-il" style="margin-top:-8px"><b>In Illinois?</b> The Wealth Builder is not available in IL yet. Chicago-area homeowners can use the <a href="#second">2nd-Lien HELOC</a>, <a href="#express">HELOC Express</a> or <a href="/5-day-heloc">5-Day HELOC</a> to keep their first-mortgage rate and tap their equity.</div>' +
    '<h2>Which Home Equity Option Fits You?</h2><div class="tw"><table><thead><tr><th>Your goal</th><th>Best fit</th></tr></thead><tbody>' +
    '<tr><td>Pay my home off faster</td><td><a href="/wealth-builder">Wealth Builder</a> (first-lien HELOC)</td></tr>' +
    '<tr><td>Cash fast, predictable payment</td><td><a href="#five">5-Day HELOC</a> or <a href="#express">HELOC Express</a></td></tr>' +
    '<tr><td>Keep my low mortgage rate and have a line on hand</td><td><a href="#second">2nd-Lien HELOC</a></td></tr>' +
    '<tr><td>One lump sum at a fixed rate</td><td><a href="#fixed">Fixed-Rate Home Equity Loan</a></td></tr>' +
    '<tr><td>Renovate my home</td><td><a href="#reno">Renovation HELOC</a></td></tr>' +
    '<tr><td>Buy my next home before selling</td><td><a href="#bridge">Bridge Loan HELOC</a></td></tr>' +
    '<tr><td>Use equity in a rental</td><td><a href="#invest">Investment Property HELOC</a></td></tr>' +
    '<tr><td>Buy land to build on</td><td><a href="#land">Land Loan</a></td></tr>' +
    '<tr><td>Build a new home</td><td><a href="#newc">New Construction 1st-Lien Line</a></td></tr>' +
    '<tr><td>Replace my mortgage and take cash</td><td><a href="/cash-out-refinance">Cash-out refinance</a></td></tr>' +
    '<tr><td>62 or older, no monthly payment</td><td><a href="/reverse-mortgage">Reverse mortgage</a></td></tr></tbody></table></div>' +
    '</div></div>' +
    '<div class="sec alt"><div class="w"><h2>All HELOC and Home Equity Loan Programs</h2><p>Limits below are program maximums; your amount depends on your credit score, combined loan-to-value (CLTV), property type and state.</p>' +
    '<div class="cards">' + PROGRAMS.map(card).join('') + '</div>' +
    '</div></div>' +
    '<div class="sec"><div class="w"><h2>HELOC vs Home Equity Loan vs Cash-Out Refinance</h2><div class="tw"><table><thead><tr><th></th><th>HELOC</th><th>Home equity loan</th><th>Cash-out refinance</th></tr></thead><tbody>' +
    '<tr><td>Your first mortgage</td><td>Stays</td><td>Stays</td><td>Replaced</td></tr>' +
    '<tr><td>How you get the money</td><td>Draw as needed</td><td>One lump sum</td><td>One lump sum</td></tr>' +
    '<tr><td>Rate</td><td>Variable, tied to Prime</td><td>Fixed</td><td>Fixed or adjustable</td></tr>' +
    '<tr><td>Typical max borrowing</td><td>90% to 95% combined</td><td>Up to 90% combined</td><td>80% (VA higher)</td></tr>' +
    '<tr><td>Best when</td><td>Your mortgage rate is low and needs vary</td><td>Your rate is low and you need one amount</td><td>Today\'s rate is near or below yours</td></tr></tbody></table></div>' +
    '<h2 style="margin-top:28px!important">How a HELOC Works</h2><p>During the draw period, usually 10 years, you borrow as needed and many programs let you pay interest only on what you use. After that, the balance is repaid over the repayment period. Most HELOC rates are variable, set at the Prime Rate plus a margin based on your credit score, CLTV and loan amount, with caps on how much the rate can change. See today\'s Prime Rate and market moves on <a href="https://command.therateupdate.com" target="_blank" rel="noopener">MBS Pulse</a>.</p>' +
    '<h2 style="margin-top:28px!important">HELOC Questions</h2>' + HE_FAQ.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') +
    '<p class="eye" style="margin-top:24px">YOUR NEXT STEP</p><div class="ctas"><a class="c1" href="' + BOOK + 'heloc" target="_blank" rel="noopener" data-bl="homeowners" data-tru-cta="heloc-book">Talk to our team about a HELOC</a><a class="c2" href="/5-day-heloc" data-tru-cta="heloc-5day">Check my 5-Day HELOC offer</a><a class="c3" href="/wealth-builder" data-tru-cta="heloc-wb-bottom">See the Wealth Builder</a></div>' +
    '<p class="disc">For education only; not a loan offer or commitment to lend. Program limits shown are maximums and depend on credit score, CLTV, property type, loan amount and state; rates are variable unless stated and can change. Some programs are not available in every state. Not all borrowers qualify. Mortgage products are originated by PBT Bancorp, NMLS #257781. Dan Frio, NMLS #246527. 524 Main St, Hazard, KY 41701. Equal Housing Lender.</p>' +
    '</div></div>'; };

  function fullPage(mode) {
    var footer = document.querySelector('footer'); if (!footer || !document.body) return false;
    if (document.getElementById('tru-hp-page')) return true;
    addCss(); document.body.classList.add('tru-hp-on');
    var w = document.createElement('div'); w.id = 'tru-hp-page'; w.className = 'tru-hp';
    w.innerHTML = '<div class="tru-fb tru-open">' + (mode === 'co' ? CO() : HE()) + '</div>';
    footer.parentNode.insertBefore(w, footer);
    var faq = mode === 'co' ? CO_FAQ : HE_FAQ;
    var ld = document.createElement('script'); ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(function (q) { return { '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } }; }) });
    document.head.appendChild(ld);
    if (mode === 'co') {
      ['co-hv', 'co-bal', 'co-ty', 'co-cc'].forEach(function (id) {
        var el = document.getElementById(id);
        el.addEventListener('input', function () { coCalc(); if (!window.__truCOt) { window.__truCOt = 1; track('cash-out'); } });
        el.addEventListener('change', function () { if (el.tagName === 'INPUT') { var n = parseFloat(String(el.value).replace(/[^0-9.]/g, '')) || 0; el.value = Math.round(n).toLocaleString('en-US'); } coCalc(); });
      });
      coCalc();
    }
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 300); }
    return true;
  }

  var MENU = [['Wealth Builder (#1 program)', '/wealth-builder'], ['Start Here: Homeowner Guide', '/homeowners'], ['Lower My Rate / Switch to Fixed', '/refinance-rates#tru-rt'], ['Cash-Out Refinance', '/cash-out-refinance'], ['HELOC & Home Equity Options', '/heloc'], ['5-Day HELOC', '/5-day-heloc'], ['FHA Streamline Refinance', '/fha-refinance'], ['VA Refinance (IRRRL)', '/va-refinance'], ['Rate Watch: Free Rate Alerts', '/rate-watch'], ['Reverse Mortgage (62+)', '/reverse-mortgage']];
  function menu() {
    var li = [].slice.call(document.querySelectorAll('#navbar-top .navbar-nav > li')).filter(function (l) { var a = l.querySelector('a'); return a && /^\s*I Own a Home\s*$/i.test(a.textContent); })[0];
    if (!li || li.getAttribute('data-tru-hp')) return;
    var dd = li.querySelector('.dropdown-menu'); if (!dd) return;
    var tpl = dd.querySelector('a'); if (!tpl) return;
    var cls = tpl.className, wrapTag = tpl.parentNode !== dd ? tpl.parentNode.tagName : '';
    var wrapCls = wrapTag ? tpl.parentNode.className : '';
    dd.innerHTML = MENU.map(function (m, i) {
      var a = '<a class="' + cls + '" href="' + m[1] + '"' + (i === 0 ? ' style="font-weight:800"' : '') + '>' + m[0] + '</a>';
      return wrapTag ? '<' + wrapTag.toLowerCase() + ' class="' + wrapCls + '">' + a + '</' + wrapTag.toLowerCase() + '>' : a;
    }).join('');
    li.setAttribute('data-tru-hp', '1');
  }
  function openHash() {
    if (P !== '/heloc' || !location.hash) return;
    var c = document.getElementById(location.hash.slice(1)); if (!c || c.getAttribute('data-tru-op')) return;
    var d = c.querySelector('details.more'); if (d) d.open = true;
    c.setAttribute('data-tru-op', '1'); setTimeout(function () { c.scrollIntoView({ block: 'start' }); }, 50);
  }
  window.addEventListener('hashchange', function () { var c = document.getElementById(location.hash.slice(1)); if (c) { c.removeAttribute('data-tru-op'); openHash(); } });
  function links() {
    [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var h = a.getAttribute('href') || '';
      var eq = h.split('?')[0].match(/^https?:\/\/tru-equity-compass\.lovable\.app(\/[^#]*)?/);
      if (eq && !a.getAttribute('data-tru-eq')) {
        var path = (eq[1] || '/').replace(/\/+$/, ''), slug = path.split('/').pop();
        var MAP = { 'heloc-express': '/heloc#express', 'second-lien-heloc': '/heloc#second', 'wealth-builder-first-lien-heloc': '/wealth-builder', 'wealth-builder': '/wealth-builder', 'fixed-rate-home-equity-loan': '/heloc#fixed', 'renovation-heloc': '/heloc#reno', 'bridge-loan-heloc': '/heloc#bridge', 'investment-heloc': '/heloc#invest', 'land-loan': '/heloc#land', 'new-construction-heloc': '/heloc#newc', '5-day-heloc': '/5-day-heloc', 'five-day-heloc': '/5-day-heloc' };
        a.setAttribute('data-tru-eq', '1');
        if (slug === 'submit-scenario') { a.setAttribute('href', BOOK + 'heloc-scenario'); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); a.textContent = a.textContent.replace(/Submit a HELOC Scenario/i, 'Talk to our team about your HELOC'); }
        else { a.setAttribute('href', MAP[slug] || '/heloc'); a.removeAttribute('target'); a.removeAttribute('rel'); }
      }
      if (/^(https?:\/\/(www\.)?therateupdate\.com)?\/home-refinance\/?$/.test(h.split('?')[0])) a.setAttribute('href', '/refinance-rates');
    });
  }


  function homeCard() {
    if (P !== '/') return;
    var start = [].slice.call(document.querySelectorAll('a')).filter(function (a) { return /Start here: homeowners/i.test(a.textContent); })[0];
    if (!start) return;
    var card = start; for (var k = 0; k < 4 && card; k++) { card = card.parentElement; if (card && card.querySelector('a[href="/wealth-builder"]')) break; }
    if (!card || card.getAttribute('data-tru-hp')) return;
    var wb = card.querySelector('a[href="/wealth-builder"]'), h5 = card.querySelector('a[href="/5-day-heloc"]'), rw = card.querySelector('a[href="/rate-watch"]');
    if (!wb || !h5 || !rw) return;
    h5.setAttribute('href', '/refinance-rates#tru-rt'); h5.textContent = 'Lower my rate or switch to fixed'; h5.setAttribute('data-tru-cta', 'home-door-own-rt');
    rw.setAttribute('href', '/cash-out-refinance'); rw.textContent = 'Take cash out'; rw.setAttribute('data-tru-cta', 'home-door-own-co');
    var he = rw.cloneNode(true); he.setAttribute('href', '/heloc'); he.textContent = 'HELOC options (incl. 5-Day HELOC)'; he.setAttribute('data-tru-cta', 'home-door-own-heloc');
    var holder = rw.parentElement && rw.parentElement !== wb.parentElement.parentElement && rw.parentElement.children.length === 1 ? rw.parentElement : rw;
    var heHolder = holder === rw ? he : holder.cloneNode(false);
    if (heHolder !== he) heHolder.appendChild(he);
    holder.parentNode.insertBefore(heHolder, holder.nextSibling);
    card.setAttribute('data-tru-hp', '1');
  }
  var n = 0;
  (function poll() {
    try { menu(); } catch (e) {}
    try { homeCard(); } catch (e) {}
    try { links(); } catch (e) {}
    try { openHash(); } catch (e) {}
    try { hubDoors(); } catch (e) {}
    try { rateTerm(); } catch (e) {}
    var done = true;
    try { if (P === '/cash-out-refinance') done = fullPage('co'); if (P === '/heloc') done = fullPage('he'); } catch (e) {}
    if (++n < 35) setTimeout(poll, 400);
  })();
})();

}catch(e){try{console.warn('tru addon homeowner-path-v6.js',e)}catch(x){}}

;try{
/* TRU INVESTOR PATH v1 (Dec 13, 2026) - same pattern as the buyer and homeowner paths: an investor lands, sees "What's your deal?",
   picks one, and every tool stays on therateupdate.com.
   1) /investors  "What's your deal?" panel under the hero: qualify on rent (DSCR) | run my DSCR | Airbnb/short-term rental |
      cash out a rental (BRRRR) | 5-8 units | self-employed / no income docs
   2) Investors menu rebuilt in that order; adds the native DSCR calculator, /investment-property-loans (was in no menu) and the
      Investment Property HELOC (/heloc#invest)
   3) /no-income-documentation-mortgage  "3 ways to qualify without tax returns" section (CDFI no-doc primary home, bank statement,
      DSCR) above its FAQ, aimed at "no income verification mortgage" searches (Search Console, Dec 2026)
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truIP) return; window.__truIP = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var STR = '/blog/can-you-get-a-dscr-loan-on-an-airbnb-or-short-term-rental';

  var css = [
    '.tru-ip{font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;color:#13233a}',
    '.tru-ip *{box-sizing:border-box}',
    '.tru-ip .eye{font-size:12px;font-weight:900;letter-spacing:.12em;color:#13804a;margin:0 0 6px}',
    '.tru-ip h2{font-size:27px!important;font-weight:900!important;color:#103860!important;margin:0 0 10px!important;line-height:1.2!important}',
    '.tru-ip p,.tru-ip li{font-size:16.5px;line-height:1.6;color:#2b3b52}',
    '.tru-ip a{color:#103860;font-weight:700}',
    '.tru-ip .doors{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:6px 0 10px}',
    '.tru-ip .door{display:block;background:#fff;border:1px solid #dde3ea;border-radius:14px;padding:16px 15px;text-decoration:none!important;box-shadow:0 6px 18px rgba(16,56,96,.07);transition:transform .15s}',
    '.tru-ip .door:hover{transform:translateY(-2px)}',
    '.tru-ip .door .n{display:block;font-size:11.5px;font-weight:900;letter-spacing:.1em;color:#13804a;margin-bottom:6px}',
    '.tru-ip .door b{display:block;font-size:18px;color:#103860;line-height:1.25;margin-bottom:6px}',
    '.tru-ip .door span.d{display:block;font-size:14px;color:#4a5a70;line-height:1.45;font-weight:500}',
    '.tru-ip .door span.go{display:block;margin-top:10px;font-size:14px;font-weight:800;color:#103860}',
    '.tru-ip .door.star{background:#103860;border:0}',
    '.tru-ip .door.star .n{color:#D4A24A}.tru-ip .door.star b{color:#fff}.tru-ip .door.star span.d{color:#cfd9e6}.tru-ip .door.star span.go{color:#D4A24A}',
    '.tru-ip .small{font-size:14.5px;color:#4a5a70;text-align:center;margin:8px 0 0}',
    '.tru-ip .tw{overflow-x:auto;margin:10px 0 6px;border:1px solid #dde3ea;border-radius:12px}',
    '.tru-ip table{width:100%;border-collapse:collapse;font-size:15px;background:#fff}',
    '.tru-ip th{background:#103860;color:#fff;text-align:left;padding:10px 12px;font-size:13px;letter-spacing:.04em}',
    '.tru-ip td{padding:10px 12px;border-bottom:1px solid #eef1f5;vertical-align:top}',
    '.tru-ip tr:last-child td{border-bottom:0}.tru-ip td:first-child{font-weight:700;color:#103860}',
    '@media(max-width:900px){.tru-ip .doors{grid-template-columns:1fr 1fr}}',
    '@media(max-width:600px){.tru-ip .doors{grid-template-columns:1fr}.tru-ip h2{font-size:23px!important}}'
  ].join('');
  function addCss() { if (document.getElementById('tru-ip-css')) return; var s = document.createElement('style'); s.id = 'tru-ip-css'; s.textContent = css; document.head.appendChild(s); }

  function hubDoors() {
    if (P !== '/investors' || document.getElementById('tru-ip-doors')) return;
    var h1 = document.querySelector('h1'); if (!h1) return;
    addCss();
    var d = document.createElement('div'); d.id = 'tru-ip-doors'; d.className = 'tru-ip'; d.style.cssText = 'max-width:1040px;margin:14px auto 22px;padding:0 6px';
    d.innerHTML = '<p class="eye" style="text-align:center">WHAT IS YOUR DEAL?</p><div class="doors">' +
      '<a class="door star" href="/dscr-loans" data-tru-cta="inv-door-dscr"><span class="n">MOST POPULAR</span><b>Qualify on the rent, not my tax returns</b><span class="d">DSCR loans on 1 to 8 unit rentals. No personal income or tax returns.</span><span class="go">See DSCR loans &rarr;</span></a>' +
      '<a class="door" href="/dscr-calculator" data-tru-cta="inv-door-calc"><span class="n">RUN THE NUMBERS</span><b>Will my rental qualify?</b><span class="d">Rent, price and down payment in; your DSCR, the rent you need and the max loan out.</span><span class="go">Open the DSCR calculator &rarr;</span></a>' +
      '<a class="door" href="' + STR + '" data-tru-cta="inv-door-str"><span class="n">AIRBNB &amp; VRBO</span><b>Finance a short-term rental</b><span class="d">How DSCR lenders count Airbnb income, and what to have ready.</span><span class="go">Short-term rental DSCR &rarr;</span></a>' +
      '<a class="door" href="/dscr-cash-out-refinance" data-tru-cta="inv-door-co"><span class="n">BRRRR</span><b>Pull cash out of a rental</b><span class="d">DSCR cash-out refinance: seasoning, LTV and how fast you can do it.</span><span class="go">DSCR cash-out &rarr;</span></a>' +
      '<a class="door" href="/dscr-5-8-units" data-tru-cta="inv-door-58"><span class="n">5 TO 8 UNITS</span><b>Buy a 5 to 8 unit building</b><span class="d">Residential-style DSCR financing where most lenders stop at 4 units.</span><span class="go">5-8 unit guidelines &rarr;</span></a>' +
      '<a class="door" href="/bank-statement-loans" data-tru-cta="inv-door-bs"><span class="n">SELF-EMPLOYED</span><b>Qualify without tax returns</b><span class="d">Bank statement loans, plus a no income documentation option for a primary home.</span><span class="go">Bank statement loans &rarr;</span></a></div>' +
      '<p class="small">Also: <a href="/investment-property-loans">all investment property loans</a> &middot; <a href="/heloc#invest">tap equity in a rental with a HELOC</a> &middot; <a href="/no-income-documentation-mortgage">no income verification mortgage</a></p>';
    var after = h1.nextElementSibling && /\blead\b/.test(h1.nextElementSibling.className || '') ? h1.nextElementSibling : h1;
    after.parentNode.insertBefore(d, after.nextSibling);
  }

  var MENU = [['Start Here: Investor Guide', '/investors'], ['DSCR Loans, 1-8 Units', '/dscr-loans'], ['DSCR Calculator', '/dscr-calculator'], ['Short-Term Rental (Airbnb) DSCR', STR], ['DSCR Cash-Out Refinance', '/dscr-cash-out-refinance'], ['5-8 Unit DSCR Loans', '/dscr-5-8-units'], ['Investment Property Loans', '/investment-property-loans'], ['Investment Property HELOC', '/heloc#invest'], ['Bank Statement Loans', '/bank-statement-loans'], ['No Income Verification Mortgage', '/no-income-documentation-mortgage'], ['Distressed Property Resources', '/distressed-property-resources-for-agents-investors']];
  function menu() {
    var li = [].slice.call(document.querySelectorAll('#navbar-top .navbar-nav > li')).filter(function (l) { var a = l.querySelector('a'); return a && /^\s*Investors\s*$/i.test(a.textContent); })[0];
    if (!li || li.getAttribute('data-tru-ip')) return;
    var dd = li.querySelector('.dropdown-menu'); if (!dd) return;
    var tpl = dd.querySelector('a'); if (!tpl) return;
    var cls = tpl.className, wrapTag = tpl.parentNode !== dd ? tpl.parentNode.tagName.toLowerCase() : '', wrapCls = wrapTag ? tpl.parentNode.className : '';
    dd.innerHTML = MENU.map(function (m) { var a = '<a class="' + cls + '" href="' + m[1] + '">' + m[0] + '</a>'; return wrapTag ? '<' + wrapTag + ' class="' + wrapCls + '">' + a + '</' + wrapTag + '>' : a; }).join('');
    li.setAttribute('data-tru-ip', '1');
  }

  var NOINC = '<p class="eye">NO TAX RETURNS? THREE WAYS TO QUALIFY</p>' +
    '<h2>No Income Verification Mortgage: Which Path Fits You?</h2>' +
    '<p>"No income verification" means different things depending on the home you are buying and how you earn. These are the three ways we qualify borrowers without tax returns or pay stubs. One application lets us match you to the right one across 30+ lenders.</p>' +
    '<div class="tw"><table><thead><tr><th>Program</th><th>How you qualify</th><th>Property</th></tr></thead><tbody>' +
    '<tr><td>No income documentation (CDFI)</td><td>Income is not documented or calculated, and there is no debt-to-income ratio. Underwriting looks at credit, assets and the property.</td><td>Primary home</td></tr>' +
    '<tr><td><a href="/bank-statement-loans">Bank statement loan</a></td><td>Income is figured from 12 or 24 months of business or personal bank deposits instead of tax returns. Built for the self-employed.</td><td>Primary, second home or investment</td></tr>' +
    '<tr><td><a href="/dscr-loans">DSCR loan</a></td><td>No personal income at all: the property qualifies if its rent covers the payment. <a href="/dscr-calculator">Run the DSCR calculator</a>.</td><td>Investment property, 1 to 8 units</td></tr>' +
    '</tbody></table></div>' +
    '<p>Not sure which one you are? <a href="/investors">Start with the investor guide</a> or book a free call and we will tell you in one conversation.</p>';

  function noIncome() {
    if (P !== '/no-income-documentation-mortgage' || document.getElementById('tru-ip-noinc')) return;
    var h = [].slice.call(document.querySelectorAll('h2')).filter(function (x) { return /No Income Verification Mortgage Questions/i.test(x.textContent); })[0];
    if (!h) return;
    addCss();
    var s = document.createElement('section'); s.id = 'tru-ip-noinc'; s.className = 'tru-ip';
    s.innerHTML = '<div class="tru-fb tru-open" style="max-width:900px;margin:28px auto;padding:0 6px">' + NOINC + '</div>';
    var sec = h.closest('section'); var target = sec && sec.querySelector('h2') === h ? sec : h;
    target.parentNode.insertBefore(s, target);
  }

  var n = 0;
  (function poll() {
    try { menu(); } catch (e) {}
    try { hubDoors(); } catch (e) {}
    try { noIncome(); } catch (e) {}
    if (++n < 35) setTimeout(poll, 400);
  })();
})();

}catch(e){try{console.warn('tru addon investor-path-v1.js',e)}catch(x){}}

;try{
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

}catch(e){try{console.warn('tru addon funnel-v3.js',e)}catch(x){}}

;try{
/* TRU DAN TITLE v1 (Dec 22, 2026) - every page. Dan's public title is "Sr Mortgage Advisor" (was "Mortgage Advisor").
 The profile field in LenderHomePage is updated; this fixes the places the title is typed into page content, the header,
 the footer, image descriptions, page titles and schema. Only phrases that name Dan are touched (Alan's title is not).
 Undo: point the loader back at tru-site-v108.js.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truDanTitle) return; window.__truDanTitle = true;
  var RE = [
    [/(Dan Frio\s*(?:,|\||-|\u2013|\u00b7)\s*)Mortgage Advisor/g, '$1Sr Mortgage Advisor'],
    [/(Dan Frio is a )Mortgage Advisor/g, '$1Sr Mortgage Advisor'],
    [/(^|[^r] |[^ ])Mortgage Advisor(, PBT Bancorp\. Host of The Rate Update)/g, '$1Sr Mortgage Advisor$2'],
    [/("name"\s*:\s*"Dan Frio"\s*,\s*"jobTitle"\s*:\s*")Mortgage Advisor/g, '$1Sr Mortgage Advisor']
  ];
  function fix(s) { RE.forEach(function (r) { s = s.replace(r[0], r[1]); }); return s; }
  function run() {
    if (!document.body) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), t, v;
    while ((t = w.nextNode())) {
      if (t.nodeValue.indexOf('Mortgage Advisor') < 0) continue;
      var tag = t.parentNode && t.parentNode.nodeName;
      if (tag === 'STYLE' || (tag === 'SCRIPT' && t.parentNode.type !== 'application/ld+json')) continue;
      v = fix(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v;
    }
    [].forEach.call(document.querySelectorAll('[alt*="Mortgage Advisor"],[title*="Mortgage Advisor"],[aria-label*="Mortgage Advisor"],meta[content*="Mortgage Advisor"]'), function (e) {
      ['alt', 'title', 'aria-label', 'content'].forEach(function (a) { var o = e.getAttribute(a); if (o) { var n = fix(o); if (n !== o) e.setAttribute(a, n); } });
    });
    [].forEach.call(document.querySelectorAll('head script[type="application/ld+json"]'), function (e) { var n = fix(e.textContent); if (n !== e.textContent) e.textContent = n; });
    var d = fix(document.title); if (d !== document.title) document.title = d;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  [600, 2000, 4500].forEach(function (ms) { setTimeout(run, ms); });
})();

}catch(e){try{console.warn('tru addon dan-title-v1.js',e)}catch(x){}}

;try{
/* TRU APPLICATION CTAS v2 (Dec 22, 2026; v2 = the profile pages' own /loan-officer/<name>/apply-now buttons, which all
 opened Dan's application, open that loan officer's link) - every page. Dan: different application CTAs "based on where they are on the
 website": the visitor's topic picks the title, the button wording and whose ARIVE application link opens.
   ftb  first-time buyer   -> Alan   |  buy  buying a home        -> Alan
   refi refinance          -> Dan    |  vb   velocity banking     -> Chris
   heloc home equity       -> Chris  |  inv  investors / DSCR     -> Dan
   rev  reverse mortgage   -> Dan    |  everything else           -> /apply-now (Dan), unchanged
 1) The strip above the header shows the topic title and button.
 2) "Apply now" buttons (header, step tiles, calculators, phone bar) take the topic's wording.
 3) Links stay /apply-now in the page so the "Before you apply" panel (ux-fixes-dec13-v1) keeps working; the loan
    officer's link is put in at click time, and handed to that panel's "Start my application" button.
 Loan officer profile pages open that loan officer's own link. Not touched: /apply-now, /diy-mortgage and /5-day-heloc
 (own application paths), the homepage banner, and any link that is not /apply-now.
 PostHog: app_cta_click { topic, lo, label, from, page }. Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | Alan Platt NMLS #968792 | Chris Morrow NMLS #2871828 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truAppCtas) return; window.__truAppCtas = true;
  var P = location.pathname.replace(/\/+$/, '').toLowerCase() || '/';
  if (P === '/apply-now' || P === '/diy-mortgage' || P === '/5-day-heloc') return;
  var BASE = 'https://257781.my1003app.com/', LO = { dan: '246527', alan: '968792', chris: '2871828' };
  // tag + rest = title, btn = full button, s = short button for the header and phone bar
  var T = {
    ftb: { lo: 'alan', tag: 'First-Time Home Buyer?', rest: 'Start Your Mortgage Pre-Approval', btn: 'Start My Pre-Approval' },
    buy: { lo: 'alan', tag: 'Ready to Buy?', rest: 'Get Pre-Approved Before You Shop', btn: 'Get Pre-Approved' },
    refi: { lo: 'dan', tag: 'Thinking About Refinancing?', rest: 'Compare 30+ Lenders', btn: 'Start My Refinance' },
    vb: { lo: 'chris', tag: 'Velocity Banking', rest: 'Starts Here', btn: 'Start My Velocity Banking Application', s: 'Start Velocity Banking' },
    heloc: { lo: 'chris', tag: 'Put Your Home Equity to Work:', rest: 'Compare Your HELOC Options', btn: 'Start My HELOC Application', s: 'Start My HELOC' },
    inv: { lo: 'dan', tag: 'Qualify on Rental Income:', rest: 'DSCR Loans for Investors', btn: 'Start My Investor Loan' },
    rev: { lo: 'dan', tag: 'Is a Reverse Mortgage Right for You?', rest: '', btn: 'Start My Reverse Mortgage', s: 'Start Reverse Mortgage' }
  };
  var PAGES = {
    ftb: ['/first-time-home-buyer', '/get-pre-approved', '/how-to-get-preapproved-for-a-mortgage', '/pre-qualify', '/down-payment-assistance', '/down-payment-strategies', '/down-payment-gift-and-bank-statements', '/credit-score-to-buy-a-house', '/mortgage-basics/credit', '/home-buying-journey', '/how-much-house-can-i-afford', '/rent-vs-buy', '/rent-vs-buy-a-home', '/rent-vs-buy-calculator', '/loan-programs/fha-loans', '/loan-programs/usda-loans'],
    buy: ['/home-buyers', '/home-purchase', '/loan-programs', '/loan-programs/conventional-loans', '/loan-programs/va-loans', '/loan-programs/jumbo-loans', '/loan-programs/fixed-rate-mortgage', '/loan-programs/adjustable-rate-mortgage', '/buy-before-you-sell', '/renovation-loans', '/changing-jobs-while-buying-a-house', '/how-lenders-calculate-income-for-a-mortgage', '/mortgage-payment-calculator', '/payment-calculator', '/loan-process', '/find-homes-before-they-are-listed'],
    refi: ['/homeowners', '/refinance', '/home-refinance', '/refinance-rates', '/cash-out-refinance', '/mortgage-basics/refinance', '/fha-refinance', '/va-refinance', '/fha-streamline-calculator'],
    vb: ['/wealth-builder'],
    heloc: ['/heloc', '/homeowner-options'],
    inv: ['/investors', '/dscr-loans', '/dscr-calculator', '/dscr-5-8-units', '/dscr-cash-out-refinance', '/investment-property-loans', '/investor-playbook', '/distressed-property-resources-for-agents-investors'],
    rev: ['/reverse-mortgage', '/reverse-mortgage-illinois', '/reverse-mortgage-calculator']
  };
  // /bank-statement-loans and /no-income-documentation-mortgage stay general: the DSCR title is not true for them
  var BLOG = /^\/blog\/./.test(P), topic = '';
  for (var k in PAGES) if (PAGES[k].indexOf(P) > -1) topic = k;
  function blogTopic() {
    var r = [[/velocity|wealth-builder|first-lien/, 'vb'], [/reverse-mortgage/, 'rev'], [/heloc|home-equity/, 'heloc'], [/dscr|investor|investment-propert|rental|airbnb/, 'inv'],
      [/refinanc|streamline/, 'refi'], [/first-time|down-payment|pre-?approv|afford/, 'ftb'], [/home-?buyer|buy(ing)?-a-h/, 'buy']];
    for (var i = 0; i < r.length; i++) if (r[i][0].test(P)) return r[i][1];
    var b = document.getElementById('tru-bnext');
    return { buy: 'buy', inv: 'inv', own: 'refi', heloc: 'heloc' }[b ? b.getAttribute('data-topic') : ''] || '';
  }
  var m = P.match(/^(?:\/loan-officer)?\/(dan-frio|alan-platt|chris-morrow)$/), who = m ? { 'dan-frio': 'dan', 'alan-platt': 'alan', 'chris-morrow': 'chris' }[m[1]] : '';
  function cfg() { if (BLOG && !topic) topic = blogTopic(); return T[topic]; }
  function lo() { var c = cfg(); return who || (c ? c.lo : 'dan'); }
  var SLUG = { 'dan-frio': 'dan', 'alan-platt': 'alan', 'chris-morrow': 'chris' };
  var OWN = /^(?:https?:\/\/(?:www\.)?therateupdate\.com)?\/loan-officer\/([a-z-]+)\/apply-now\/?(?:\?.*)?$/;
  function own(a) { var x = (a.href || '').match(OWN); /* resolved: one button's href is relative */ return x && SLUG[x[1]] || ''; }
  function url(w) { return BASE + LO[w || lo()] + '/register?lang=en'; }

  var APPLY = /^(https?:\/\/(www\.)?therateupdate\.com)?\/apply-now\/?(\?.*)?$/;
  function isApply(a) { return a && APPLY.test(a.getAttribute('href') || ''); }
  function seen() { try { return sessionStorage.getItem('tru_apply_prep') === '1'; } catch (e) { return false; } }
  function log(a, w) {
    try { if (window.posthog && posthog.capture) posthog.capture('app_cta_click', { topic: topic || 'general', lo: w || lo(), label: a.textContent.replace(/\s+/g, ' ').trim().slice(0, 60), from: a.getAttribute('data-tru-cta') || '', page: P }); } catch (e) {}
  }
  function swap(a, w) { var o = a.getAttribute('href'); a.setAttribute('href', url(w)); setTimeout(function () { a.setAttribute('href', o); }, 1200); }
  function onClick(e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    var w = a && own(a);
    if (w) { if (e.type === 'auxclick' && e.button !== 1) return; if (e.type !== 'contextmenu') log(a, w); swap(a, w); return; }
    if (!isApply(a) || a.closest('#tru-prep')) return;
    if (e.type === 'contextmenu') { swap(a); return; }
    if (e.type === 'auxclick' && e.button !== 1) return;
    log(a);
    if (seen() || e.type === 'auxclick' || e.ctrlKey || e.metaKey || e.shiftKey) { swap(a); return; }
    // first apply click of the visit: the panel opens, then its button gets this page's link
    setTimeout(function () {
      var ov = document.getElementById('tru-prep-ov'); if (!ov) return;
      ov.setAttribute('data-href', url());
      var go = ov.querySelector('.go'); if (go) go.setAttribute('href', url());
    }, 0);
  }
  ['click', 'auxclick', 'contextmenu'].forEach(function (t) { window.addEventListener(t, onClick, true); });

  var WORDS = /^\s*(apply now|start my application|start my refinance application|apply once, compare 30\+ lenders)(\s*(→|:.*)?)\s*$/i;
  function label(a, txt) {
    if (a.getAttribute('data-tru-app')) return;
    var w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) if (WORDS.test(t.nodeValue)) { t.nodeValue = txt; a.setAttribute('data-tru-app', topic); if (a.getAttribute('aria-label')) a.setAttribute('aria-label', txt); return; }
  }
  function paint() {
    var c = cfg(); if (!c) return;
    [].forEach.call(document.querySelectorAll('a[href*="apply-now"]'), function (a) {
      if (!isApply(a) || a.closest('#tru-prep')) return;
      label(a, a.closest('#tru-fbar') || a.getAttribute('data-tru-cta') === 'hdr-apply' || a.closest('header') ? (c.s || c.btn) : c.btn);
    });
    var s = document.querySelector('a.tru5-strip');
    if (s && s.getAttribute('data-tru-app') !== topic) {
      s.innerHTML = '<b>' + c.tag + '</b>' + (c.rest ? ' ' + c.rest : '') + ' <u>' + (c.s || c.btn) + ' →</u>';
      s.setAttribute('href', '/apply-now'); s.removeAttribute('target');
      s.setAttribute('data-tru-cta', 'strip-apply-' + topic); s.setAttribute('data-tru-app', topic);
    }
    var h = document.querySelector('#tru-p4-end h2');
    if (h && !h.getAttribute('data-tru-app')) { h.textContent = c.tag + (c.rest ? ' ' + c.rest : ''); h.setAttribute('data-tru-app', topic); }
  }
  // phones: the strip is one short row, so the title wraps on the left and the button keeps its size
  var st = document.createElement('style'); st.id = 'tru-app-ctas-css';
  st.textContent = '@media(max-width:767px){body a.tru5-strip[data-tru-app]{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:10px!important;padding-left:12px!important;padding-right:12px!important;box-sizing:border-box!important;white-space:normal!important}' +
    'body a.tru5-strip[data-tru-app] b{background:none!important;color:#fff!important;padding:0!important;margin:0!important;font-size:14px!important;line-height:1.15!important;white-space:normal!important;text-align:left!important;flex:1 1 auto!important}' +
    'body a.tru5-strip[data-tru-app] u{flex:0 0 auto!important;font-size:13px!important;padding:6px 11px!important;margin:0!important;white-space:nowrap!important}}';
  (document.head || document.documentElement).appendChild(st);

  var n = 0;
  (function poll() { try { paint(); } catch (e) {} if (++n < 40) setTimeout(poll, n < 10 ? 250 : 500); })();
})();

}catch(e){try{console.warn('tru addon app-ctas-v2.js',e)}catch(x){}}

;try{
/* behavior-fixes-dec23-v1 (Dec 23, 2026) - sitewide fixes from 30 days of PostHog behavior data.
   1. Rate Watch: the full-screen popup (#tru-rw, LenderHomePage Custom Javascript) was closed in 90 sessions and
      clicked in 6. It is kept from opening and replaced with a small corner card that does not block the page
      (a slim bar on phones), shown once every 14 days after the visitor scrolls 45% or stays 40 seconds.
   2. /get-pre-approved: visitors arriving from the home buyer pages read for about 2 minutes but the first Apply
      button sat 1,200px down. Adds three balanced buttons under the intro and points the page's link to itself at /apply-now.
   3. Known dead URLs (old WordPress posts, old pages) send people to the live page instead of "Page Not Found".
   To undo: point the loader at the previous router version. */
(function () {
  'use strict';
  var P = (location.pathname || '/').replace(/\/+$/, '') || '/';
  function css(t) { var s = document.createElement('style'); s.textContent = t; (document.head || document.documentElement).appendChild(s); }
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- 3. dead URLs ---------- */
  var MOVED = {
    '/schedule-consultation': '/book-a-call',
    '/learn/reverse-mortgage': '/reverse-mortgage',
    '/conditional-approval-mortgage': '/get-pre-approved',
    '/mortgage-quotes': '/todays-rates',
    '/adjustable-rate-mortgage': '/loan-programs',
    '/podcast': '/blog',
    '/loansense': '/',
    '/mortgag': '/',
    '/dkmiec': '/loan-officer',
    '/dpiatek': '/loan-officer'
  };
  function rescue() {
    if (!/Page Not Found/i.test(document.title || '')) return false;
    var to = MOVED[P] || MOVED[P.toLowerCase()];
    if (!to && /30-year-fixed|mortgage-interest-rates|todays-.*mortgage-rate|mortgage-rates?-today/i.test(P)) to = '/todays-rates';
    if (to && to !== P) { location.replace(to + (location.search || '')); return true; }
    return false;
  }
  if (rescue()) return;
  ready(rescue);

  /* ---------- 1. Rate Watch: card instead of popup ---------- */
  var RW_SKIP = ['/rate-watch', '/apply-now', '/loan-estimate-review', '/5-day-heloc', '/wealth-builder', '/book-a-call', '/tru-pulse-survey', '/thank-you', '/get-pre-approved'];
  // the popup checks this key 18 seconds after load; keeping it fresh means it never opens
  ls('tru_rw_seen', String(Date.now()));
  var pv = 0; try { pv = (parseInt(sessionStorage.getItem('tru_bf_pv') || '0', 10) || 0) + 1; sessionStorage.setItem('tru_bf_pv', String(pv)); } catch (e) {}
  var last = parseInt(ls('tru_rws_seen') || '0', 10) || 0;
  var show = RW_SKIP.indexOf(P) < 0 && !/Page Not Found/i.test(document.title || '') && pv >= 2 && (Date.now() - last > 14 * 864e5);
  if (show) {
    css('#tru-rws{position:fixed;left:18px;bottom:18px;z-index:9990;max-width:330px;background:#103860;color:#fff;border-radius:14px;box-shadow:0 12px 32px rgba(16,56,96,.35);padding:14px 40px 14px 16px;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;transform:translateY(140%);transition:transform .35s ease;line-height:1.35}' +
      '#tru-rws.on{transform:none}#tru-rws b{display:block;font-size:16px;margin-bottom:3px}#tru-rws span{display:block;font-size:13.5px;color:#d7e2ef;margin-bottom:10px}' +
      '#tru-rws a.rws-go{display:inline-block;background:#e0b445;color:#103860!important;font-weight:800;font-size:14.5px;padding:9px 14px;border-radius:9px;text-decoration:none!important}' +
      '#tru-rws button{position:absolute;top:6px;right:8px;background:none;border:0;color:#c9d6e6;font-size:22px;line-height:1;cursor:pointer;padding:4px 6px}' +
      '@media(max-width:767px){#tru-rws{left:0;right:0;bottom:0;max-width:none;border-radius:12px 12px 0 0;padding:10px 40px 10px 14px;display:flex;align-items:center;gap:10px}#tru-rws span{display:none}#tru-rws b{font-size:14.5px;margin:0;flex:1}#tru-rws a.rws-go{white-space:nowrap;font-size:13.5px;padding:8px 11px}}');
    var shown = false, card;
    var open = function () {
      if (shown || !document.body) return; shown = true;
      var a = document.activeElement; if (a && /INPUT|SELECT|TEXTAREA/.test(a.tagName)) { shown = false; setTimeout(open, 8000); return; }
      card = document.createElement('div'); card.id = 'tru-rws'; card.setAttribute('role', 'complementary'); card.setAttribute('aria-label', 'Rate Watch');
      var b = document.createElement('b'); b.textContent = 'Get a free alert when rates drop';
      var s = document.createElement('span'); s.textContent = 'Rate Watch tracks your rate and tells you when a refinance would save you money.';
      var g = document.createElement('a'); g.className = 'rws-go'; g.href = '/rate-watch'; g.textContent = 'Start My Free Rate Alert \u2192'; g.setAttribute('data-tru-cta', 'rw-slide');
      var x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'Close'); x.textContent = '\u00d7'; x.setAttribute('data-tru-cta', 'rw-slide-x');
      x.addEventListener('click', function () { card.classList.remove('on'); setTimeout(function () { card.remove(); }, 400); });
      card.appendChild(b); card.appendChild(s); card.appendChild(g); card.appendChild(x);
      document.body.appendChild(card);
      ls('tru_rws_seen', String(Date.now()));
      requestAnimationFrame(function () { requestAnimationFrame(function () { card.classList.add('on'); }); });
    };
    var onScroll = function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      if (h > 0 && scrollY / h >= 0.45) { removeEventListener('scroll', onScroll); open(); }
    };
    ready(function () { addEventListener('scroll', onScroll, { passive: true }); setTimeout(open, 40000); });
  }

  /* ---------- 2. /get-pre-approved buttons ---------- */
  if (P === '/get-pre-approved') {
    css('#tru-gpa{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:760px;margin:18px auto 26px;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif}' +
      '#tru-gpa a{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border-radius:12px;padding:14px 10px;text-decoration:none!important;font-weight:800;font-size:17px;line-height:1.2;box-shadow:0 6px 16px rgba(16,56,96,.18);transition:transform .15s}' +
      '#tru-gpa a:hover{transform:translateY(-2px)}#tru-gpa a small{display:block;font-weight:500;font-size:12.5px;margin-top:4px;opacity:.92}' +
      '#tru-gpa .g1{background:#13804a;color:#fff!important}#tru-gpa .g2{background:#c8102e;color:#fff!important}#tru-gpa .g3{background:#e0b445;color:#103860!important}' +
      '@media(max-width:640px){#tru-gpa{grid-template-columns:1fr;gap:9px;margin:14px 12px 20px}#tru-gpa a{font-size:16px;padding:12px}}');
    var gpa = function () {
      [].forEach.call(document.querySelectorAll('a[href="/get-pre-approved"], a[href="https://www.therateupdate.com/get-pre-approved"]'), function (a) {
        if (/Start My Pre-Approval/i.test(a.textContent)) { a.setAttribute('href', '/apply-now'); if (!a.getAttribute('data-tru-cta')) a.setAttribute('data-tru-cta', 'gpa-apply-self'); }
      });
      if (document.getElementById('tru-gpa')) return true;
      var h = document.querySelector('h1'); if (!h || !h.textContent.trim()) return false;
      var after = h.nextElementSibling && h.nextElementSibling.tagName === 'P' ? h.nextElementSibling : h;
      var d = document.createElement('div'); d.id = 'tru-gpa';
      [['g1', '/apply-now', 'Start My Pre-Approval', 'One application, 30+ lenders', 'gpa-apply'],
       ['g2', '/book-a-call', 'Book a Free Call', 'Talk it through with our team', 'gpa-book'],
       ['g3', '/how-much-house-can-i-afford', 'How Much Can I Afford?', 'Free calculator, no credit pull', 'gpa-afford']].forEach(function (r) {
        var a = document.createElement('a'); a.className = r[0]; a.href = r[1]; a.setAttribute('data-tru-cta', r[4]);
        a.appendChild(document.createTextNode(r[2])); var sm = document.createElement('small'); sm.textContent = r[3]; a.appendChild(sm); d.appendChild(a);
      });
      after.parentNode.insertBefore(d, after.nextSibling);
      return true;
    };
    var gn = 0; (function poll() { var ok = false; try { ok = gpa(); } catch (e) {} if (++gn < 40) setTimeout(poll, ok ? 1000 : 300); })();
  }
})();

}catch(e){try{console.warn('tru addon behavior-fixes-dec23-v1.js',e)}catch(x){}}
