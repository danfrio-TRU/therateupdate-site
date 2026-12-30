/* TRU BUILD HUB v1 (Dec 30, 2026) - /renovation-loans becomes hub 8 of Dan's 8 situation hubs ("Renovate, build or buy
 land"). Kept small on purpose (Dan, Dec 30: too much information creates confusion): three "Which one fits you?" cards
 under the intro: fix up a home (to the page's own comparison), build a new home (one-time close), buy land.
 Products behind the cards: HomeStyle/203(k) (on the page), One-Time Close conventional/VA/USDA, land loans
 (TRU Product Finder sections 24 and 26). No lender names, no rates, no numbers.
 data-tru-cta rbh-*; PostHog event build_hub_click {cta}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/renovation-loans') return;
  if (window.__truRbh) return; window.__truRbh = 1;

  var CSS = '' +
    '.rbh{color:#33475b;font-family:inherit}' +
    '.rbh h2{color:#103860;font-size:22px;line-height:1.3;margin:14px 0 10px;font-weight:700}' +
    '.rbh .sub{font-size:16px;margin:0 0 14px}' +
    '.rbh-ans{background:#f4f8fc;border-left:5px solid #D4A24A;border-radius:10px;padding:16px 18px;margin:8px 0 18px}' +
    '.rbh-ans b.k{display:block;font-size:12px;letter-spacing:.08em;color:#D4A24A;margin-bottom:6px}' +
    '.rbh-ans p{margin:0;font-size:16.5px;line-height:1.6}' +
    '.rbh-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:0 0 22px}' +
    '.rbh-g .c{display:block;background:#fff;border:1px solid #cfe0f2;border-radius:12px;padding:14px 16px;color:#33475b;box-shadow:0 2px 6px rgba(16,56,96,.06);text-decoration:none!important}' +
    '.rbh-g a.c:hover{border-color:#D4A24A}' +
    '.rbh-g .t{display:block;color:#103860;font-weight:700;font-size:16.5px;margin-bottom:4px}' +
    '.rbh-g .d{display:block;font-size:14.5px;line-height:1.45}' +
    '.rbh-g .go{display:inline-block;margin-top:8px;color:#103860;font-weight:700;font-size:14px;border-bottom:2px solid #D4A24A}' +
    '@media(max-width:760px){.rbh-g{grid-template-columns:1fr}.rbh h2{font-size:21px}}';

  var ANS = '<div class="rbh-ans"><b class="k">THE 30-SECOND ANSWER</b><p>At 62 or older you can turn home equity into cash with no monthly mortgage payment required. You keep the title, and your heirs keep whatever equity is left. Most homeowners fit one of three options below, and we will tell you honestly if downsizing or a regular loan would cost you less.</p></div>';

  function card(href, cta, t, d, go) {
    return '<a class="c" href="' + href + '" data-tru-cta="rbh-' + cta + '"><span class="t">' + t + '</span><span class="d">' + d + '</span><span class="go">' + go + ' &rarr;</span></a>';
  }
  var MORE = '<h2>Which one fits you?</h2>' +
    '<div class="rbh-g">' +
    card('#tru-rn-deep', 'reno', 'Fix up a home', 'Buy or refinance and roll the repairs into one loan with HomeStyle or FHA 203(k).', 'Compare renovation loans') +
    card('/book-a-call', 'build', 'Build a new home', 'One loan, one closing for the lot and the build, with as little as 0% down for veterans.', 'Ask Dan') +
    card('/book-a-call', 'land', 'Buy land', 'Loans for a lot or acreage, whether you build now or later.', 'Ask Dan') +
    '</div>';

  function track(e) {
    var a = e.target.closest && e.target.closest('a[data-tru-cta^="rbh-"]');
    if (!a) return;
    try { if (window.posthog && posthog.capture) posthog.capture('build_hub_click', { cta: a.getAttribute('data-tru-cta') }); } catch (x) {}
  }

  function build() {
    if (document.getElementById('rbh-more')) return;
    var h1 = document.querySelector('h1');
    if (!h1) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var m = document.createElement('div'); m.id = 'rbh-more'; m.className = 'rbh tru-fb tru-open'; m.innerHTML = MORE;
    var ref = h1.nextElementSibling && /renovation loan/i.test(h1.nextElementSibling.textContent) ? h1.nextElementSibling : h1;
    ref.parentNode.insertBefore(m, ref.nextSibling);
    document.addEventListener('click', track, true);
  }

  var tries = 0;
  (function wait() {
    if (document.querySelector('h1') || tries > 40) { build(); return; }
    tries++; setTimeout(wait, 150);
  })();
})();
