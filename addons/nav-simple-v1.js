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
