/* rm-condo-age-v1 (Dec 23, 2026) - /reverse-mortgage: two short sections under "Who Qualifies for a Reverse Mortgage?"
   for searches the page shows up for but did not answer (Search Console, 28 days): "reverse mortgage condo" and its
   variants (~180 impressions at positions 25-32) and "reverse mortgage under 62" (position 12.8). Facts: a HECM needs an
   FHA-approved condo project or FHA Single-Unit Approval (HUD form 9991); private (proprietary) reverse mortgages do not
   need FHA condo approval and some start at 55 in select states, with higher minimums in others; HECM youngest borrower 62.
   Nationwide wording (no state names). Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  'use strict';
  var P = (location.pathname || '').replace(/\/+$/, '');
  if (P !== '/reverse-mortgage') return;
  var CSS = '#tru-rmca{margin:26px 0 8px}#tru-rmca .rx{background:#f6f8fb;border:1px solid #dde3ea;border-left:5px solid #C9A227;border-radius:12px;padding:18px 20px;margin:0 0 16px}' +
    '#tru-rmca h2{font-size:24px;line-height:1.25;color:#103860;margin:0 0 8px}#tru-rmca p,#tru-rmca li{font-size:16px;line-height:1.6;color:#2b3b52}#tru-rmca ol{margin:8px 0 8px 20px;padding:0}#tru-rmca li{margin:0 0 6px}' +
    '#tru-rmca .go{display:flex;flex-wrap:wrap;gap:10px;margin-top:10px}#tru-rmca .go a{display:inline-block;border-radius:9px;padding:10px 16px;font-weight:800;text-decoration:none!important;font-size:15px}' +
    '#tru-rmca .g1{background:#103860;color:#fff!important}#tru-rmca .g2{background:#e0b445;color:#103860!important}@media(max-width:600px){#tru-rmca h2{font-size:21px}#tru-rmca .rx{padding:14px}}';
  function el(t, h) { var e = document.createElement(t); if (h != null) e.innerHTML = h; return e; }
  function build() {
    if (document.getElementById('tru-rmca')) return true;
    var q = document.getElementById('rm-qualify'); if (!q) return false;
    var anchor = q.nextElementSibling && q.nextElementSibling.tagName === 'UL' ? q.nextElementSibling : q;
    var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    var w = el('div'); w.id = 'tru-rmca';
    w.innerHTML =
      '<div class="rx" id="rm-condo"><h2>Can You Get a Reverse Mortgage on a Condo?</h2>' +
      '<p>Yes. There are three ways a condo can qualify:</p><ol>' +
      '<li><b>The condo project is FHA-approved.</b> This is the simplest path for an FHA-insured reverse mortgage (HECM). We check the approval list for your building before anything else.</li>' +
      '<li><b>FHA Single-Unit Approval.</b> If the building is not FHA-approved, your unit can still be approved on its own. The complex must be finished, have at least five units, and not be manufactured housing, and the association fills out FHA\'s condo questionnaire (HUD form 9991) covering things like owner-occupancy, reserves and insurance.</li>' +
      '<li><b>A private (proprietary) reverse mortgage.</b> These are not FHA loans, so the building does not need FHA approval at all. They are often the best fit for higher-value condos.</li></ol>' +
      '<p>Either way, the condo is still appraised, and you must live there as your main home and keep up the HOA dues, taxes and insurance.</p></div>' +
      '<div class="rx" id="rm-under-62"><h2>Can You Get a Reverse Mortgage Under 62?</h2>' +
      '<p>For an FHA-insured HECM, the youngest borrower on the loan must be 62. Two situations still work for younger homeowners:</p><ol>' +
      '<li><b>A spouse under 62.</b> If one spouse is 62 or older, the younger spouse can be named on the loan as an eligible non-borrowing spouse, which protects their right to stay in the home. The amount you can get is based on the younger spouse\'s age.</li>' +
      '<li><b>A private reverse mortgage starting at 55.</b> Some proprietary reverse mortgages are available from age 55 in select states, with a higher minimum age in others. They usually need more home equity and a higher home value than a HECM.</li></ol>' +
      '<p>Tell us your age, your home\'s value and your state, and we will tell you which options you can actually get.</p>' +
      '<div class="go"><a class="g1" href="/reverse-mortgage-calculator" data-tru-cta="rmx-calc">See How Much You Could Get</a><a class="g2" href="/book-a-call" data-tru-cta="rmx-book">Book a Free Call</a></div></div>';
    anchor.parentNode.insertBefore(w, anchor.nextSibling);
    return true;
  }
  var n = 0; (function poll() { var ok = false; try { ok = build(); } catch (e) {} if (!ok && ++n < 30) setTimeout(poll, 400); })();
})();
