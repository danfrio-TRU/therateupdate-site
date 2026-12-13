/* TRU REVIEWS NEAR CTA v1 (Dec 13, 2026) - Dan: "you choose the reviews". Real client reviews from
   facebook.com/TheRateUpdateWithDanFrio/reviews (word for word, first name + last initial), shown where people decide:
   inside the "Your next step" box under each calculator (#tru-cnext) and in the "Before you apply" panel (#tru-prep).
   One review per box, rotated by page. Link to all reviews on Facebook.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truRV) return; window.__truRV = true;
  var R = [
    ['Thorough, to the point information. He gives Easy to follow / understand explanations about the mortgage, loan process.', 'Carol D.'],
    ['Very honest which is the most important to me. He also doesnt have a problem taking phone calls or calling you back. Just a great guy and is easy to do business with.', 'Doug C.'],
    ['Dan provides accurate and timely information.', 'Robert O.']
  ];
  var FB = 'https://www.facebook.com/TheRateUpdateWithDanFrio/reviews';
  var h = 0, p = location.pathname; for (var i = 0; i < p.length; i++) h = (h * 31 + p.charCodeAt(i)) >>> 0;
  var css = '.tru-rv{display:flex;gap:10px;align-items:flex-start;margin:14px 0 0;padding:10px 12px;border-radius:12px;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif}' +
    '.tru-rv .st{color:#D4A24A;font-size:26px;flex:none;line-height:1;font-family:Georgia,serif!important}.tru-rv q{font-style:italic;font-size:14px;line-height:1.45;quotes:"\\201C" "\\201D"}' +
    '.tru-rv .by{display:block;font-size:12.5px;font-weight:700;margin-top:3px;font-style:normal}.tru-rv .by a{text-decoration:underline;font-weight:700}' +
    '#tru-cnext .tru-rv{background:rgba(255,255,255,.08);color:#e6edf6}#tru-cnext .tru-rv .by,#tru-cnext .tru-rv .by a{color:#D4A24A!important}' +
    '#tru-prep .tru-rv{background:#f4f7fb;border:1px solid #dde3ea;color:#2b3b52}#tru-prep .tru-rv .by,#tru-prep .tru-rv .by a{color:#103860!important}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  function el(k) {
    var r = R[k % R.length], d = document.createElement('div'); d.className = 'tru-rv';
    d.innerHTML = '<span class="st" aria-hidden="true">&#10077;</span><div><q></q><span class="by"></span></div>';
    d.querySelector('q').textContent = r[0];
    d.querySelector('.by').innerHTML = '&mdash; ' + r[1] + ', recommends The Rate Update on Facebook &middot; <a href="' + FB + '" target="_blank" rel="noopener" data-tru-cta="reviews-facebook">See reviews</a>';
    return d;
  }
  function place() {
    var c = document.getElementById('tru-cnext');
    if (c && !c.querySelector('.tru-rv')) { var b = c.querySelector('.b'); if (b) b.parentNode.insertBefore(el(h), b.nextSibling); }
    var pr = document.getElementById('tru-prep');
    if (pr && !pr.querySelector('.tru-rv')) { var bb = pr.querySelector('.b'); if (bb) bb.parentNode.insertBefore(el(h + 1), bb.nextSibling); }
  }
  var n = 0; (function go() { place(); if (++n < 40) setTimeout(go, 500); })();
  document.addEventListener('click', function () { setTimeout(place, 50); }, true);
})();
