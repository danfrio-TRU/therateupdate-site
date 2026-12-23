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
