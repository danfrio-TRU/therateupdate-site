/* TRU TEAM LIST v1 (Dec 22, 2026) - /loan-officer and /about-us.
 LenderHomePage has only 2 website seats (Dan, Alan), so the rest of the team is listed here.
 /loan-officer: adds Chris Morrow (loan officer, Apply Now -> his ARIVE application) under Alan, then a
   "Loan Processing Team" heading with Dawn Ivkovich and Patrick Frio (no Apply button).
 /about-us: adds the three names to the "Meet the team" links.
 To add a photo: put it in /team, set photo:'file.jpg' and bump IMG to that commit. No photo = initials circle.
 If Chris gets his own LenderHomePage seat, his card here is skipped automatically.
 Undo: point the loader back at tru-site-v106.js.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truTeamList) return; window.__truTeamList = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var IMG = 'https://cdn.jsdelivr.net/gh/danfrio-TRU/therateupdate-site@6114e73f4ecda7327dc71da3aacc235220a36245/team/';
  var TEAM = [
    { id: 'chris-morrow', name: 'Chris Morrow', first: 'Chris', ini: 'CM', title: 'Loan Officer', nmls: '2871828', email: 'cmorrow@pbtbmortgage.com', apply: 'https://257781.my1003app.com/2871828/register' },
    { id: 'dawn-ivkovich', name: 'Dawn Ivkovich', first: 'Dawn', ini: 'DI', title: 'Lead Processor', email: 'divkovich@pbtbmortgage.com', support: 1 },
    { id: 'patrick-frio', name: 'Patrick Frio', first: 'Patrick', ini: 'PF', title: 'Loan Setup & Processing', email: 'pfrio@pbtbmortgage.com', photo: 'patrick-frio.jpg', support: 1 }
  ];
  function row(m) {
    var pic = m.photo
      ? '<img class="img-fluid rounded-circle" src="' + IMG + m.photo + '" alt="' + m.name + ', ' + m.title.replace('&', '&amp;') + '" width="192" height="192">'
      : '<span class="tru-team-ini" aria-hidden="true">' + m.ini + '</span>';
    var d = document.createElement('div');
    d.className = 'row mb-3 tru-team-row'; d.id = m.id;
    d.innerHTML =
      '<div class="col col-xl-auto d-flex justify-content-center justify-content-xl-start"><div class="lo-image-wrapper">' + pic + '</div></div>' +
      '<div class="col-xl d-flex align-self-center align-items-center align-items-xl-start flex-column">' +
        '<h5 class="text-primary font-bold">' + m.name + '</h5><label>' + m.title.replace('&', '&amp;') + '</label>' +
        (m.nmls ? '<label>NMLS: ' + m.nmls + '</label>' : '') + '</div>' +
      '<div class="col-xl d-flex align-self-center justify-content-center justify-content-xl-start"><ul class="list-unstyled mt-4">' +
        '<li><i class="fa-solid fa-phone text-primary mr-2"></i> <a href="tel:+18447755626">(844) 775-5626</a></li>' +
        '<li><i class="fa-solid fa-envelope-open-text text-primary mr-2"></i> <a href="mailto:' + m.email + '">Email ' + m.first + '</a></li></ul></div>' +
      '<div class="col col-xl-auto align-self-center tru-team-act">' +
        (m.apply ? '<div><a class="btn btn-primary rounded-pill text-uppercase font-bold px-5 m-1 w-100" href="' + m.apply + '">Apply Now</a></div>' : '') + '</div>';
    return d;
  }
  function list() {
    var f = document.getElementById('loan-officer-search'); if (!f) return;
    var box = f.parentElement;
    if (location.search.length > 1) return; // a search was run: show only its results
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
      if (m.support && !head) { head = true; var h = document.createElement('h2'); h.className = 'tru-team-h'; h.textContent = 'Loan Processing Team'; put(h); }
      put(row(m));
    });
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }
  function about(n) {
    var a = [].filter.call(document.querySelectorAll('a[href$="/loan-officer/alan-platt"]'), function (e) { return /^Meet Alan Platt$/.test(e.textContent.trim()); })[0];
    if (!a) { if (n < 20) setTimeout(function () { about(n + 1); }, 250); return; }
    var at = a;
    TEAM.forEach(function (m) {
      var c = a.cloneNode(false); c.removeAttribute('id'); c.href = '/loan-officer#' + m.id; c.textContent = 'Meet ' + m.name;
      at.parentNode.insertBefore(c, at.nextSibling); at = c;
    });
  }
  function go() { if (P === '/loan-officer') list(); else if (P === '/about-us') about(0); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
