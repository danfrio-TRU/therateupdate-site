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
