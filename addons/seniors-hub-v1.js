/* TRU SENIORS HUB v1 (Dec 30, 2026) - /reverse-mortgage becomes hub 7 of Dan's 8 situation hubs ("Age 62 and up").
 Kept deliberately small (Dan, Dec 30: too much information creates confusion): the page already carries the full guide,
 so v1 only adds (under the existing intro, which already answers the question) three "Which one fits you?" cards (HECM, private/jumbo
 reverse for higher-value homes, HELOC for seniors). No new FAQs, no lender names, no numbers that change yearly.
 data-tru-cta snh-*; PostHog event seniors_hub_click {cta}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/reverse-mortgage') return;
  if (window.__truSnh) return; window.__truSnh = 1;

  var CSS = '' +
    '.snh{color:#33475b;font-family:inherit}' +
    '.snh h2{color:#103860;font-size:22px;line-height:1.3;margin:14px 0 10px;font-weight:700}' +
    '.snh .sub{font-size:16px;margin:0 0 14px}' +
    '.snh-ans{background:#f4f8fc;border-left:5px solid #D4A24A;border-radius:10px;padding:16px 18px;margin:8px 0 18px}' +
    '.snh-ans b.k{display:block;font-size:12px;letter-spacing:.08em;color:#D4A24A;margin-bottom:6px}' +
    '.snh-ans p{margin:0;font-size:16.5px;line-height:1.6}' +
    '.snh-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:0 0 22px}' +
    '.snh-g .c{display:block;background:#fff;border:1px solid #cfe0f2;border-radius:12px;padding:14px 16px;color:#33475b;box-shadow:0 2px 6px rgba(16,56,96,.06);text-decoration:none!important}' +
    '.snh-g a.c:hover{border-color:#D4A24A}' +
    '.snh-g .t{display:block;color:#103860;font-weight:700;font-size:16.5px;margin-bottom:4px}' +
    '.snh-g .d{display:block;font-size:14.5px;line-height:1.45}' +
    '.snh-g .go{display:inline-block;margin-top:8px;color:#103860;font-weight:700;font-size:14px;border-bottom:2px solid #D4A24A}' +
    '@media(max-width:760px){.snh-g{grid-template-columns:1fr}.snh h2{font-size:21px}}';

  var ANS = '<div class="snh-ans"><b class="k">THE 30-SECOND ANSWER</b><p>At 62 or older you can turn home equity into cash with no monthly mortgage payment required. You keep the title, and your heirs keep whatever equity is left. Most homeowners fit one of three options below, and we will tell you honestly if downsizing or a regular loan would cost you less.</p></div>';

  function card(href, cta, t, d, go) {
    return '<a class="c" href="' + href + '" data-tru-cta="snh-' + cta + '"><span class="t">' + t + '</span><span class="d">' + d + '</span><span class="go">' + go + ' &rarr;</span></a>';
  }
  var MORE = '<h2>Which one fits you?</h2>' +
    '<div class="snh-g">' +
    card('#tru-rm-toc', 'hecm', 'HECM reverse mortgage', 'The FHA-insured standard. Best for most homes, with the most protections.', 'How it works') +
    card('/book-a-call', 'jumbo', 'Higher-value home', 'A private (jumbo) reverse mortgage can unlock more cash when your home is worth more than FHA limits.', 'Ask Dan') +
    card('/book-a-call', 'heloc', 'Want a line of credit instead', 'A HELOC built for seniors: draw when you need it, with simpler costs than a full reverse mortgage.', 'Ask Dan') +
    '</div>';

  function track(e) {
    var a = e.target.closest && e.target.closest('a[data-tru-cta^="snh-"]');
    if (!a) return;
    try { if (window.posthog && posthog.capture) posthog.capture('seniors_hub_click', { cta: a.getAttribute('data-tru-cta') }); } catch (x) {}
  }

  function build() {
    if (document.getElementById('snh-more')) return;
    var h1 = document.querySelector('h1');
    if (!h1) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var m = document.createElement('div'); m.id = 'snh-more'; m.className = 'snh tru-fb tru-open'; m.innerHTML = MORE;
    var ref = (h1.nextElementSibling && h1.nextElementSibling.tagName === 'P') ? h1.nextElementSibling : h1;
    ref.parentNode.insertBefore(m, ref.nextSibling);
    document.addEventListener('click', track, true);
  }

  var tries = 0;
  (function wait() {
    if (document.querySelector('h1') || tries > 40) { build(); return; }
    tries++; setTimeout(wait, 150);
  })();
})();
