/* TRU TEAM LIST v10 (Dec 28, 2026: v9 + photo of Dawn) v9 (Dec 28, 2026: v8 + links with tracking codes, e.g. ?fbclid=, still show the whole team on /loan-officer; only a filled-in search or state hides them) v8 (Dec 28, 2026: v7 + /about-us "Meet the team" buttons become a "Meet the Staff" section, id meet-the-staff, with a photo card for all five; a photo that fails to load falls back to initials) v7 (v6 + About Me buttons for Chris, Dawn and Patrick linking to their own pages /chris-morrow, /dawn-ivkovich, /patrick-frio (LenderHomePage custom pages, Dec 22, 2026); /about-us links go there too; v5 + highlighted FEDERAL MORTGAGE LOAN ORIGINATOR badge for all five; NMLS calls it a registration, so the badge says "registered", never "licensed"; v4 + Dawn Ivkovich registration line, NMLS record confirmed Active Dec 22; Dec 22, 2026; v3 + Chris Morrow registration line, NMLS record confirmed Active with PBT Bancorp Dec 22) - /loan-officer, /about-us, /loan-officer/dan-frio and /loan-officer/alan-platt.
 v2: Dawn = Operations Manager, Patrick = Operations / Velocity Banking, NMLS numbers for both, heading "Operations Team",
   and "Federally registered mortgage loan originator" for Dan and Alan (list + profile pages, in place of the
   "Licensed in: <states>" line). For Chris, Dawn or Patrick: once their record is confirmed on NMLS Consumer Access, set reg:1.
 LenderHomePage has only 2 website seats (Dan, Alan), so the rest of the team is listed here.
 /loan-officer: adds Chris Morrow (loan officer, Apply Now -> his ARIVE application) under Alan, then a
   "Operations Team" heading with Dawn Ivkovich and Patrick Frio (no Apply button).
 /about-us: adds the three names to the "Meet the team" links.
 To add a photo: put it in /team, set photo:'file.jpg' and bump IMG to that commit. No photo = initials circle.
 If Chris gets his own LenderHomePage seat, his card here is skipped automatically.
 Undo: point the loader back at tru-site-v132.js.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truTeamList) return; window.__truTeamList = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var IMG = 'https://cdn.jsdelivr.net/gh/danfrio-TRU/therateupdate-site@23d822eb63e140bab45dc30bced8426cbb457c0c/team/';
  var TEAM = [
    { id: 'chris-morrow', name: 'Chris Morrow', first: 'Chris', ini: 'CM', title: 'Loan Officer', nmls: '2871828', email: 'cmorrow@pbtbmortgage.com', apply: 'https://257781.my1003app.com/2871828/register', photo: 'chris-morrow.jpg', reg: 1 },
    { id: 'dawn-ivkovich', name: 'Dawn Ivkovich', first: 'Dawn', ini: 'DI', title: 'Operations Manager', nmls: '2430017', email: 'divkovich@pbtbmortgage.com', photo: 'dawn-ivkovich.jpg', support: 1, reg: 1 },
    { id: 'patrick-frio', name: 'Patrick Frio', first: 'Patrick', ini: 'PF', title: 'Operations / Velocity Banking', nmls: '2088669', email: 'pfrio@pbtbmortgage.com', photo: 'patrick-frio.jpg', support: 1, reg: 1 }
  ];
  var REG = 'Federally registered mortgage loan originator';
  var BADGE = '<b><u>FEDERAL</u> Mortgage Loan Originator</b><i>Federally registered in NMLS</i>';
  function badge() { var x = document.createElement('span'); x.className = 'tru-fed'; x.innerHTML = BADGE; return x; }
  function badgeCss() {
    var c = document.createElement('style');
    c.textContent = '.tru-fed{display:inline-flex;flex-direction:column;background:#103860;border:2px solid #D4A24A;border-radius:10px;padding:6px 14px;margin:4px 0 6px;line-height:1.3;max-width:100%}' +
      '.tru-fed b{color:#fff;font-size:14px;font-weight:700}.tru-fed u{color:#D4A24A;text-decoration:none;letter-spacing:.06em}.tru-fed i{color:#F3D391;font-size:12px;font-style:normal;font-weight:500}' +
      '@media(max-width:1199px){.tru-team-row .tru-fed,.row.mb-3 .tru-fed{text-align:center;align-items:center}}';
    document.head.appendChild(c);
  }
  var LHP = 'https://di1v4rx98wr59.cloudfront.net/';
  var STAFF = [
    { id: 'loan-officer/dan-frio', name: 'Dan Frio', first: 'Dan', ini: 'DF', title: 'Sr Mortgage Advisor', nmls: '246527', src: LHP + '9e5ea0ad-440c-46cf-be1d-350a9bbdc580/c3faa39da3427e8797214f0236d3876beca49060.jpg', apply: '/loan-officer/dan-frio/apply-now' },
    { id: 'loan-officer/alan-platt', name: 'Alan Platt', first: 'Alan', ini: 'AP', title: 'Team Lead', nmls: '968792', src: LHP + '6445912ffec47/091022d6b6a55a4942094f2f622218f7e61a2169.jpg', apply: '/loan-officer/alan-platt/apply-now' }
  ].concat(TEAM);
  function initials(root) {
    [].forEach.call(root.querySelectorAll('img[data-ini]'), function (i) {
      function sw() { var x = document.createElement('span'); x.className = 'tru-team-ini'; x.setAttribute('aria-hidden', 'true'); x.textContent = i.getAttribute('data-ini'); if (i.parentNode) i.parentNode.replaceChild(x, i); }
      i.addEventListener('error', sw); if (i.complete && !i.naturalWidth && i.src) sw();
    });
  }
  function row(m) {
    var pic = m.photo
      ? '<img class="img-fluid rounded-circle" data-ini="' + m.ini + '" src="' + IMG + m.photo + '" alt="' + m.name + ', ' + m.title.replace('&', '&amp;') + '" width="192" height="192">'
      : '<span class="tru-team-ini" aria-hidden="true">' + m.ini + '</span>';
    var d = document.createElement('div');
    d.className = 'row mb-3 tru-team-row'; d.id = m.id;
    d.innerHTML =
      '<div class="col col-xl-auto d-flex justify-content-center justify-content-xl-start"><div class="lo-image-wrapper">' + pic + '</div></div>' +
      '<div class="col-xl d-flex align-self-center align-items-center align-items-xl-start flex-column">' +
        '<h5 class="text-primary font-bold">' + m.name + '</h5><label>' + m.title.replace('&', '&amp;') + '</label>' +
        (m.nmls ? '<label>NMLS: ' + m.nmls + '</label>' : '') + (m.reg ? '<span class="tru-fed">' + BADGE + '</span>' : '') + '</div>' +
      '<div class="col-xl d-flex align-self-center justify-content-center justify-content-xl-start"><ul class="list-unstyled mt-4">' +
        '<li><i class="fa-solid fa-phone text-primary mr-2"></i> <a href="tel:+18447755626">(844) 775-5626</a></li>' +
        '<li><i class="fa-solid fa-envelope-open-text text-primary mr-2"></i> <a href="mailto:' + m.email + '">Email ' + m.first + '</a></li></ul></div>' +
      '<div class="col col-xl-auto align-self-center tru-team-act">' +
        (m.apply ? '<div><a class="btn btn-primary rounded-pill text-uppercase font-bold px-5 m-1 w-100" href="' + m.apply + '">Apply Now</a></div>' : '') +
        '<div><a class="btn btn-outline-primary rounded-pill text-uppercase font-bold px-5 m-1 w-100" href="/' + m.id + '" aria-label="About Me: ' + m.name + '">About Me</a></div></div>';
    return d;
  }
  function list() {
    var f = document.getElementById('loan-officer-search'); if (!f) return;
    var box = f.parentElement;
    if (/[?&](search|state|page)=[^&]/.test(location.search)) return; // a real search was run: show only its results (tracking codes like fbclid or utm_source do not count)
    var css = document.createElement('style');
    css.textContent = '.tru-team-row{scroll-margin-top:120px}.tru-team-row .lo-image-wrapper img{width:192px;height:192px;object-fit:cover}' +
      '.tru-team-ini{display:flex;align-items:center;justify-content:center;width:192px;height:192px;border-radius:50%;background:#103860;border:4px solid #D4A24A;color:#fff;font-size:60px;font-weight:700}' +
      '.tru-team-h{color:#103860;font-size:1.6rem;font-weight:700;text-align:center;margin:2.5rem 0 1.5rem}' +
      '@media(min-width:1200px){.tru-team-act{min-width:209px}.tru-team-h{text-align:left}}';
    document.head.appendChild(css);
    var rows = box.querySelectorAll(':scope > .row.mb-3'), at = rows[rows.length - 1] || f, head = false;
    function put(e) { at.parentNode.insertBefore(e, at.nextSibling); at = e; }
    TEAM.forEach(function (m) {
      if (box.querySelector('a[href*="/loan-officer/' + m.id + '"]')) return;
      if (m.support && !head) { head = true; var h = document.createElement('h2'); h.className = 'tru-team-h'; h.textContent = 'Operations Team'; put(h); }
      var r = row(m); put(r); initials(r);
    });
    ['246527', '968792'].forEach(function (n) {
      [].forEach.call(box.querySelectorAll('label'), function (l) {
        if (l.textContent.trim() !== 'NMLS: ' + n) return;
        l.parentNode.insertBefore(badge(), l.nextSibling);
      });
    });
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }
  function about(n) {
    var a = [].filter.call(document.querySelectorAll('a[href$="/loan-officer/alan-platt"]'), function (e) { return /^Meet Alan Platt$/.test(e.textContent.trim()); })[0];
    if (!a) { if (n < 20) setTimeout(function () { about(n + 1); }, 250); return; }
    var box = a.parentElement.parentElement, areas = [].filter.call(box.querySelectorAll('a'), function (e) { return /areas-we-serve$/.test(e.getAttribute('href') || ''); })[0];
    var css = document.createElement('style');
    css.textContent = '#meet-the-staff{scroll-margin-top:90px}#meet-the-staff h2{color:#103860;font-size:1.75rem;font-weight:700;margin:0 0 4px;text-align:center}' +
      '#meet-the-staff .tru-ms-sub{text-align:center;color:#3d4d5f;margin:0 0 22px}' +
      '#meet-the-staff .tru-ms-grid{display:flex;flex-wrap:wrap;justify-content:center;gap:18px}' +
      '#meet-the-staff .tru-ms-card{flex:0 1 300px;min-width:0;background:#fff;border:1px solid #d6dfea;border-top:4px solid #D4A24A;border-radius:14px;padding:22px 16px 18px;text-align:center;display:flex;flex-direction:column;align-items:center}' +
      '#meet-the-staff .tru-ms-card img,#meet-the-staff .tru-team-ini{width:140px;height:140px;border-radius:50%;object-fit:cover;border:3px solid #D4A24A;box-sizing:border-box}' +
      '#meet-the-staff .tru-team-ini{display:flex;align-items:center;justify-content:center;background:#103860;color:#fff;font-size:44px;font-weight:700}' +
      '#meet-the-staff h3{color:#103860;font-size:1.2rem;font-weight:700;margin:14px 0 2px}#meet-the-staff p{margin:0;font-size:15px;line-height:1.45;color:#0B1B2B}' +
      '#meet-the-staff .tru-ms-btns{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-top:auto;padding-top:14px}' +
      '#meet-the-staff .tru-ms-btns a{border:2px solid #103860;border-radius:999px;padding:9px 16px;font-size:14px;font-weight:700;color:#103860;background:#fff;text-decoration:none;line-height:1.3}' +
      '#meet-the-staff .tru-ms-btns a.p{background:#103860;color:#fff}#meet-the-staff .tru-ms-foot{text-align:center;margin-top:18px}' +
      '@media(max-width:640px){#meet-the-staff .tru-ms-card{flex-basis:100%}}';
    document.head.appendChild(css);
    var h = '<h2>Meet the Staff</h2><p class="tru-ms-sub">The people who work on your loan at PBT Bancorp, NMLS #257781.</p><div class="tru-ms-grid">';
    STAFF.forEach(function (m) {
      var u = m.src || (m.photo ? IMG + m.photo : '');
      h += '<div class="tru-ms-card">' + (u ? '<img data-ini="' + m.ini + '" src="' + u + '" alt="' + m.name + ', ' + m.title + '" width="140" height="140" loading="lazy">' : '<span class="tru-team-ini" aria-hidden="true">' + m.ini + '</span>') +
        '<h3>' + m.name + '</h3><p>' + m.title + '</p><p>NMLS #' + m.nmls + '</p><div class="tru-ms-btns">' +
        (m.apply ? '<a class="p" href="' + m.apply + '" aria-label="Apply with ' + m.name + '">Apply Now</a>' : '<a class="p" href="mailto:' + m.email + '">Email ' + m.first + '</a>') +
        '<a href="/' + m.id + '" aria-label="About ' + m.name + '">About ' + m.first + '</a></div></div>';
    });
    box.id = 'meet-the-staff'; box.innerHTML = h + '</div>';
    if (areas) { var f = document.createElement('p'); f.className = 'tru-ms-foot'; f.appendChild(areas); box.appendChild(f); }
    initials(box);
    if (location.hash === '#meet-the-staff') { box.scrollIntoView(); setTimeout(function () { box.scrollIntoView(); }, 900); }
  }
  function profile() {
    [].forEach.call(document.querySelectorAll('p'), function (p) {
      if (/^\s*Licensed in:/.test(p.textContent)) { p.textContent = REG + ' with PBT Bancorp, NMLS #257781'; p.parentNode.insertBefore(badge(), p); }
    });
  }
  function go() { badgeCss(); if (P === '/loan-officer') list(); else if (P === '/about-us') about(0); else profile(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
