/* TRU RVB PHOTOS v1 (Dec 9, 2026), homepage only: the "Rent vs Buy" card's line drawing becomes two photo tiles (a single-family home for BUY, an apartment building with a FOR RENT sign for RENT) with a round "vs" badge between them, the same look as the Solvit Mortgage site. The "Run My ZIP Code" button runs full width under the photos with a "Free. Just your ZIP code. No credit pull." line above it. Photos are in the LenderHomePage media library (AI-generated, no people). Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truRvbPhotosV1) return;
  window.__truRvbPhotosV1 = true;
  var p = (location.pathname || '/').replace(/\/+$/, '');
  if (p !== '' && p !== '/index') return;

  var BASE = 'https://d2vfmc14ehtaht.cloudfront.net/1a8007e60e0d27a133/';
  var BUY = BASE + '1055fb0e2cd06d764925694c956429eadaa99b4d.jpg';
  var RENT = BASE + '200ea305d03a82408dc236fe4a7d504e1f2295d6.jpg';

  var css = [
    '.rw-c a.rw-artw.tru-rvp{display:block;background:rgba(255,255,255,.06)!important;border:1px solid rgba(212,162,74,.35)!important;border-radius:14px;padding:12px!important;text-decoration:none!important;height:auto!important}',
    '.tru-rvp-row{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:12px}',
    '.tru-rvp-tile{margin:0;position:relative}',
    '.tru-rvp-tile img{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;border-radius:10px;box-shadow:0 4px 14px rgba(0,0,0,.35);transition:transform .2s}',
    '.rw-c a.rw-artw.tru-rvp:hover .tru-rvp-tile img{transform:scale(1.02)}',
    '.tru-rvp-tile figcaption{margin-top:8px;text-align:center;font:800 13px/1 Roboto,Arial,sans-serif;letter-spacing:.12em;color:#d4a24a}',
    '.tru-rvp-tile.rent figcaption{color:#c9d6e5}',
    '.tru-rvp-vs{position:absolute;left:50%;top:calc(50% - 10px);transform:translate(-50%,-50%);width:44px;height:44px;border-radius:50%;background:#fff;color:#0b2744;display:flex;align-items:center;justify-content:center;font:italic 700 18px/1 Georgia,serif;box-shadow:0 2px 10px rgba(0,0,0,.4);border:3px solid #d4a24a;z-index:2}',
    '.tru-rvp-note{margin:14px 0 8px;text-align:center;font-size:13px;color:#c9d6e5}',
    '.rw-c .rw-act.tru-rvp-act{display:block}',
    '.rw-c .rw-act.tru-rvp-act a.rw-b{display:block;width:100%;text-align:center}',
    '@media (max-width: 575.98px){.tru-rvp-row{gap:8px}.tru-rvp-vs{width:36px;height:36px;font-size:15px}.tru-rvp-tile figcaption{font-size:12px}}'
  ].join('\n');

  function run() {
    var art = null;
    var as = document.querySelectorAll('.rw-c a.rw-artw');
    for (var i = 0; i < as.length; i++) { if (as[i].querySelector('svg')) { art = as[i]; break; } }
    if (!art) return false;
    if (art.classList.contains('tru-rvp')) return true;
    if (!document.getElementById('tru-rvb-photos-v1')) {
      var st = document.createElement('style'); st.id = 'tru-rvb-photos-v1'; st.textContent = css;
      document.head.appendChild(st);
    }
    art.innerHTML =
      '<div class="tru-rvp-row">' +
      '<figure class="tru-rvp-tile buy"><img src="' + BUY + '" width="640" height="480" loading="lazy" decoding="async" alt="Single-family home with a front lawn"><figcaption>BUY</figcaption></figure>' +
      '<span class="tru-rvp-vs" aria-hidden="true">vs</span>' +
      '<figure class="tru-rvp-tile rent"><img src="' + RENT + '" width="640" height="480" loading="lazy" decoding="async" alt="Apartment building with a FOR RENT sign"><figcaption>RENT</figcaption></figure>' +
      '</div>';
    art.classList.add('tru-rvp');
    art.setAttribute('aria-label', 'Rent vs buy: compare buying a home with renting');
    var card = art.closest('.rw-c');
    var act = card && card.querySelector('.rw-act');
    if (act && !card.querySelector('.tru-rvp-note')) {
      act.classList.add('tru-rvp-act');
      var note = document.createElement('p');
      note.className = 'tru-rvp-note';
      note.textContent = 'Free. Just your ZIP code. No credit pull.';
      act.parentNode.insertBefore(note, act);
    }
    return true;
  }

  if (!run()) {
    var n = 0;
    var iv = setInterval(function () { if (run() || ++n > 60) clearInterval(iv); }, 100);
    document.addEventListener('DOMContentLoaded', run);
  }
})();
