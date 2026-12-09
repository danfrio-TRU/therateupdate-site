/* TRU NAV PROGRAMS v1 (Dec 9, 2026): the four featured programs - Wealth Builder, HELOCs, Rate Watch and TRU Indicators - lead the top menu as one matching highlighted group (Wealth Builder filled gold as the flagship, the other three gold-outlined), followed by a thin divider and the regular menus: Buy a Home, Refinance & Equity, Investors, Free Tools, Learn & About. Reorders with CSS flex order, so the LenderHomePage menu (Design > Navigation) and every link stay as they are. On phones the four programs sit at the top of the opened menu as a 2 x 2 button grid. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truNavProgramsV1) return;
  window.__truNavProgramsV1 = true;

  var css = [
    /* desktop: tidy spacing instead of space-around */
    '@media (min-width: 992px){',
    '#navbar-top .navbar-nav.tru-np{justify-content:center!important;align-items:center;gap:2px}',
    '#navbar-top .navbar-nav.tru-np > li{order:20}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-1{order:1}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-2{order:2}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-3{order:3}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-4{order:4;margin-right:14px!important;padding-right:16px!important;border-right:1px solid rgba(255,255,255,.28)}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-m1{order:11}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-m2{order:12}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-m3{order:13}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-m4{order:14}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-m5{order:15}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-prog{margin:0 3px}',
    '}',
    /* the four program pills (all widths) */
    '#navbar-top .navbar-nav.tru-np > li.tru-np-prog > a.nav-link{border-radius:999px!important;border:1.5px solid #d4a24a!important;background:rgba(212,162,74,.14)!important;color:#fff!important;font-weight:700!important;padding:7px 15px!important;line-height:1.2;animation:none!important;box-shadow:none;transition:background .15s,color .15s,transform .15s}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-prog > a.nav-link:hover,#navbar-top .navbar-nav.tru-np > li.tru-np-prog > a.nav-link:focus,#navbar-top .navbar-nav.tru-np > li.tru-np-prog.show > a.nav-link{background:#e6b85e!important;border-color:#e6b85e!important;color:#0b2744!important;transform:translateY(-1px)}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-1 > a.nav-link{background:#d4a24a!important;color:#0b2744!important;box-shadow:0 2px 10px rgba(212,162,74,.45)}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-1 > a.nav-link:hover{background:#e6b85e!important}',
    '#navbar-top .tru-np-tag{display:inline-block;margin-left:6px;padding:1px 6px;border-radius:999px;background:#0b2744;color:#f3d28d;font-size:10px;font-weight:800;letter-spacing:.06em;vertical-align:1px}',
    '#navbar-top .tru-np-dot{display:inline-block;width:7px;height:7px;margin-right:7px;border-radius:50%;background:#3ddc84;box-shadow:0 0 0 0 rgba(61,220,132,.7);animation:truNpLive 2s infinite;vertical-align:1px}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-prog > a.nav-link:hover .tru-np-tag{background:#0b2744;color:#f3d28d}',
    '@keyframes truNpLive{0%{box-shadow:0 0 0 0 rgba(61,220,132,.65)}70%{box-shadow:0 0 0 7px rgba(61,220,132,0)}100%{box-shadow:0 0 0 0 rgba(61,220,132,0)}}',
    '@media (prefers-reduced-motion: reduce){#navbar-top .tru-np-dot{animation:none}}',
    /* laptops: tighten so everything stays on one line */
    '@media (min-width: 992px) and (max-width: 1399px){#navbar-top .navbar-nav.tru-np > li > a.nav-link{padding-left:9px!important;padding-right:9px!important;font-size:15px}#navbar-top .navbar-nav.tru-np > li.tru-np-prog > a.nav-link{padding:6px 12px!important}#navbar-top .navbar-nav.tru-np > li.tru-np-4{margin-right:8px!important;padding-right:10px!important}#navbar-top .tru-np-tag{display:none}}',
    /* phones and tablets: programs first, as a 2 x 2 grid */
    '@media (max-width: 991.98px){',
    '#navbar-top .navbar-nav.tru-np{display:flex!important;flex-direction:row!important;flex-wrap:wrap!important}',
    '#navbar-top .navbar-nav.tru-np > li{order:20;width:100%}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-1{order:1}#navbar-top .navbar-nav.tru-np > li.tru-np-2{order:2}#navbar-top .navbar-nav.tru-np > li.tru-np-3{order:3}#navbar-top .navbar-nav.tru-np > li.tru-np-4{order:4}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-m1{order:11}#navbar-top .navbar-nav.tru-np > li.tru-np-m2{order:12}#navbar-top .navbar-nav.tru-np > li.tru-np-m3{order:13}#navbar-top .navbar-nav.tru-np > li.tru-np-m4{order:14}#navbar-top .navbar-nav.tru-np > li.tru-np-m5{order:15}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-prog{width:calc(50% - 6px);margin:4px 3px}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-prog.show,#navbar-top .navbar-nav.tru-np > li.tru-np-prog.tru-open{width:100%}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-prog > a.nav-link{display:block;text-align:center;white-space:nowrap;position:relative}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-4{margin-bottom:10px!important}',
    '#navbar-top .navbar-nav.tru-np > li.tru-np-m1{border-top:1px solid rgba(255,255,255,.2);padding-top:6px}',
    '#navbar-top .tru-np-tag{display:none}',
    '}'
  ].join('\n');

  var st = document.createElement('style');
  st.id = 'tru-nav-programs-v1';
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function linkOf(li) { return li.querySelector(':scope > a'); }
  function txt(a) { return (a && a.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase(); }

  function run() {
    var ul = document.querySelector('#navbar-top .navbar-nav');
    if (!ul || ul.classList.contains('tru-np')) return !!ul;
    var lis = [].slice.call(ul.children);
    var map = {
      'tru-np-1': function (a, t) { return /wealth-builder\/?$/.test(a.getAttribute('href') || '') || t === 'wealth builder'; },
      'tru-np-2': function (a, t) { return t === 'helocs' || t === 'heloc'; },
      'tru-np-3': function (a, t) { return /\/rate-watch\/?$/.test(a.getAttribute('href') || '') || t === 'rate watch'; },
      'tru-np-4': function (a, t) { return /tru-pulse-survey/.test(a.getAttribute('href') || '') || /tru indicators/.test(t); },
      'tru-np-m1': function (a, t) { return t === 'buy a home'; },
      'tru-np-m2': function (a, t) { return /^refinance/.test(t); },
      'tru-np-m3': function (a, t) { return t === 'investors'; },
      'tru-np-m4': function (a, t) { return t === 'free tools'; },
      'tru-np-m5': function (a, t) { return /^learn/.test(t); }
    };
    var found = 0;
    lis.forEach(function (li) {
      var a = linkOf(li); if (!a) return;
      var t = txt(a);
      for (var k in map) {
        if (map.hasOwnProperty(k) && map[k](a, t)) {
          li.classList.add(k);
          if (/^tru-np-\d$/.test(k)) { li.classList.add('tru-np-prog'); found++; }
          break;
        }
      }
    });
    if (found < 3) return true; /* menu changed shape: leave it alone */

    /* TRU Indicators: swap the chart emoji for a small live dot */
    var ind = ul.querySelector('li.tru-np-4 > a');
    if (ind && !ind.querySelector('.tru-np-dot')) {
      for (var i = 0; i < ind.childNodes.length; i++) {
        var n = ind.childNodes[i];
        if (n.nodeType === 3 && /📊/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/📊\s*/, '');
      }
      var dot = document.createElement('span');
      dot.className = 'tru-np-dot'; dot.setAttribute('aria-hidden', 'true');
      ind.insertBefore(dot, ind.firstChild);
    }
    /* Wealth Builder: small "#1" tag on wide screens */
    var wb = ul.querySelector('li.tru-np-1 > a');
    if (wb && !wb.querySelector('.tru-np-tag')) {
      var tag = document.createElement('span');
      tag.className = 'tru-np-tag'; tag.textContent = '#1';
      tag.setAttribute('aria-hidden', 'true');
      wb.appendChild(tag);
    }
    ul.classList.add('tru-np');
    return true;
  }

  if (!run()) {
    var tries = 0;
    var iv = setInterval(function () { if (run() || ++tries > 40) clearInterval(iv); }, 50);
    document.addEventListener('DOMContentLoaded', run);
  }
})();
