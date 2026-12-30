/* TRU ASSUME ASSIST v1 (Dec 30, 2026) - the TRU Assume Assist HELOC on the FHA, VA and USDA loan pages
 (/loan-programs/fha-loans, /loan-programs/va-loans, /loan-programs/usda-loans). These loans can be assumable, and the
 Assume Assist HELOC is a second-lien line that closes with the purchase and covers the gap between the seller's balance
 and the price. Purchase only (refinances are not eligible), so it is not placed on /fha-refinance or /va-refinance.
 Facts from the TRU Home Equity app program page (heloc.therateupdate.com/programs/assume-assist-heloc): lines up to
 $500,000, up to 95% CLTV, scores from 640, 10-year interest-only, 3-year draw, 20-year repayment, primary or second
 home, at least 5% down from own funds. No lender names, no rates.
 One section placed before the page's questions/FAQ heading. data-tru-cta aah-*; PostHog event assume_assist_click {cta}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  var MAP = {
    '/loan-programs/fha-loans': 'FHA',
    '/loan-programs/va-loans': 'VA',
    '/loan-programs/usda-loans': 'USDA'
  };
  var T = MAP[P];
  if (!T) return;
  if (window.__truAah) return; window.__truAah = 1;

  var APP = 'https://heloc.therateupdate.com/programs/assume-assist-heloc';

  var CSS = '' +
    '.aah{color:#33475b;font-family:inherit;background:linear-gradient(180deg,#f4f8fc,#fff);border:1px solid #cfe0f2;border-top:5px solid #D4A24A;border-radius:14px;padding:22px 22px 18px;margin:26px 0;box-shadow:0 4px 14px rgba(16,56,96,.08)}' +
    '.aah .ey{display:block;font-size:12px;letter-spacing:.09em;font-weight:700;color:#D4A24A;margin-bottom:6px}' +
    '.aah h2{color:#103860;font-size:23px;line-height:1.3;margin:0 0 10px;font-weight:700}' +
    '.aah p{font-size:16px;line-height:1.6;margin:0 0 12px}' +
    '.aah-f{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin:14px 0 16px}' +
    '.aah-f div{background:#103860;color:#fff;border-radius:10px;padding:12px 10px;text-align:center}' +
    '.aah-f b{display:block;color:#D4A24A;font-size:18px;line-height:1.2}' +
    '.aah-f span{display:block;font-size:13px;margin-top:4px;color:#e6eef7}' +
    '.aah ol{margin:0 0 14px 20px;padding:0}.aah li{font-size:15.5px;line-height:1.55;margin-bottom:6px}' +
    '.aah-b{display:flex;flex-wrap:wrap;gap:10px;margin:6px 0 12px}' +
    '.aah-b a{display:inline-block;padding:12px 18px;border-radius:8px;font-weight:700;font-size:15.5px;text-decoration:none!important}' +
    '.aah-b a.p{background:#D4A24A;color:#103860!important}.aah-b a.s{background:#fff;color:#103860!important;border:2px solid #103860}' +
    '.aah small{display:block;font-size:12.5px;line-height:1.5;color:#5b6b7b}' +
    '@media(max-width:760px){.aah{padding:18px 14px}.aah h2{font-size:21px}.aah-f{grid-template-columns:repeat(2,minmax(0,1fr))}.aah-b a{display:block;text-align:center}}';

  var VA_NOTE = T === 'VA' ? ' If the buyer is not a veteran, the seller\'s VA entitlement can stay tied to the loan until it is paid off, so sellers should ask about that first.' : '';

  var HTML = '<span class="ey">TRU ASSUME ASSIST HELOC &middot; FOR HOME BUYERS</span>' +
    '<h2>Buying a Home With an Assumable ' + T + ' Loan? Keep the Seller\'s Low Rate</h2>' +
    '<p>Many ' + T + ' mortgages can be taken over by the buyer at the seller\'s original rate. The catch is the gap: the seller\'s balance is usually well below the price. The TRU Assume Assist HELOC is a second-lien line that closes with your purchase and covers part of that gap, so you keep the low-rate first mortgage instead of replacing it with a new loan at today\'s rates.</p>' +
    '<div class="aah-f">' +
      '<div><b>Up to $500K</b><span>line amount</span></div>' +
      '<div><b>Up to 95%</b><span>combined loan-to-value</span></div>' +
      '<div><b>640+</b><span>credit score</span></div>' +
      '<div><b>10 years</b><span>interest-only</span></div>' +
    '</div>' +
    '<ol>' +
      '<li><b>Find a home with an assumable ' + T + ' loan</b> and get the seller\'s balance, rate and years left.</li>' +
      '<li><b>Put at least 5% down</b> from your own funds. The HELOC covers the rest of the gap.</li>' +
      '<li><b>Close everything together:</b> the purchase, the assumption and the HELOC. Draw for 3 years, interest-only for 10, then 20-year repayment.</li>' +
    '</ol>' +
    '<div class="aah-b">' +
      '<a class="p" href="' + APP + '" data-tru-cta="aah-numbers-' + T.toLowerCase() + '">Run My Assume + HELOC Numbers</a>' +
      '<a class="s" href="/book-a-call" data-tru-cta="aah-call-' + T.toLowerCase() + '">Book a Free Call</a>' +
    '</div>' +
    '<small>For home purchases only; refinances are not eligible. Primary residences and second homes. The assumption itself needs the loan servicer\'s approval and the buyer must qualify.' + VA_NOTE + ' Rates are variable and not shown here; this is not a rate quote or a commitment to lend.</small>';

  function track(e) {
    var a = e.target.closest && e.target.closest('a[data-tru-cta^="aah-"]');
    if (!a) return;
    try { if (window.posthog && posthog.capture) posthog.capture('assume_assist_click', { cta: a.getAttribute('data-tru-cta') }); } catch (x) {}
  }

  function anchor() {
    var hs = document.querySelectorAll('h2');
    var i, t;
    for (i = 0; i < hs.length; i++) { t = hs[i].textContent || ''; if (/questions|faq/i.test(t) && hs[i].offsetParent !== null) return hs[i]; }
    for (i = 0; i < hs.length; i++) { t = hs[i].textContent || ''; if (/your next step/i.test(t) && hs[i].offsetParent !== null) return hs[i]; }
    return null;
  }

  function build() {
    if (document.getElementById('tru-aah')) return;
    var h1 = document.querySelector('h1');
    if (!h1) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var m = document.createElement('section'); m.id = 'tru-aah'; m.className = 'aah tru-fb tru-open'; m.innerHTML = HTML;
    var a = anchor();
    var ref = a;
    if (ref) {
      // place before the heading's own block wrapper when the heading sits alone in one
      while (ref.parentNode && ref.parentNode !== document.body && ref.parentNode.children.length === 1) ref = ref.parentNode;
      ref.parentNode.insertBefore(m, ref);
    } else {
      var box = h1.parentNode;
      box.appendChild(m);
    }
    document.addEventListener('click', track, true);
  }

  var tries = 0;
  (function wait() {
    var ready = document.querySelector('h1') && (anchor() || document.readyState === 'complete');
    if (ready || tries > 60) { build(); return; }
    tries++; setTimeout(wait, 200);
  })();
})();
