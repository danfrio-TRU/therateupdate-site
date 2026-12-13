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
