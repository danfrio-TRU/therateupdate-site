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
