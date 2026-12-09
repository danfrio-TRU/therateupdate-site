/* TRU HOME CARD PHOTOS v1 (Dec 9, 2026), homepage only: photo banners on the "Have an Offer, or Waiting on the Right Rate?" cards (TRU Test: Loan Estimate with calculator and keys; Rate Watch: phone alert on a porch table) and photo backgrounds under a navy tint on the three investor card headers (DSCR: brick fourplex; Bank Statement: home office; No-Doc: brick home at dusk). Photos are AI-generated, people-free, in the LenderHomePage media library. Text, links and buttons are unchanged. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truHomeCardPhotosV1) return;
  window.__truHomeCardPhotosV1 = true;
  var p = (location.pathname || '/').replace(/\/+$/, '');
  if (p !== '' && p !== '/index') return;

  var B = 'https://d2vfmc14ehtaht.cloudfront.net/1a8007e60e0d27a133/';
  var IMG = {
    le: [B + 'c6469333f1862698619d05045574f1c6746eae39.jpg', 'A Loan Estimate on a kitchen table with a calculator, pen and house keys'],
    rw: [B + 'e86516dae52bf95d92030b8812ad0358e3eb77ad.jpg', 'A phone showing a rate alert on a porch table in front of a house'],
    dscr: B + '0bf2269aa0e6b90e295f72d70a0f66fe8acfc97b.jpg',
    bank: B + 'ff9486be5d90049f7904de407cc69da60b26073c.jpg',
    nodoc: B + '9e3fb7e4c24a8b6694c249cb06676d2a530adce4.jpg'
  };

  var css = [
    '#tru-rows-own .rw-c .tru-hcp-ban{display:block;overflow:hidden;background:#0b2744}',
    '#tru-rows-own .rw-c .tru-hcp-ban img{display:block;width:100%;height:170px;object-fit:cover;transition:transform .3s}',
    '#tru-rows-own .rw-c:hover .tru-hcp-ban img{transform:scale(1.03)}',
    '#tru-rows-inv article.iv .iv-h.tru-hcp{background-size:cover!important;background-position:center!important;position:relative}',
    '#tru-rows-inv article.iv .iv-h.tru-hcp > *{position:relative;z-index:1}',
    '#tru-rows-inv article.iv .iv-h.tru-hcp h3{text-shadow:0 1px 3px rgba(0,0,0,.55)}',
    '@media (max-width: 575.98px){#tru-rows-own .rw-c .tru-hcp-ban img{height:140px}}'
  ].join('\n');

  function addStyle() {
    if (document.getElementById('tru-home-card-photos-v1')) return;
    var st = document.createElement('style'); st.id = 'tru-home-card-photos-v1'; st.textContent = css;
    document.head.appendChild(st);
  }

  function banner(card, img) {
    if (card.querySelector('.tru-hcp-ban')) return;
    var cs = getComputedStyle(card);
    var pt = cs.paddingTop, pl = cs.paddingLeft, pr = cs.paddingRight;
    var a = card.querySelector('.rw-act a.rw-b');
    var wrap = document.createElement(a ? 'a' : 'div');
    wrap.className = 'tru-hcp-ban';
    if (a) { wrap.href = a.getAttribute('href'); if (a.target) wrap.target = a.target; if (a.rel) wrap.rel = a.rel; wrap.setAttribute('tabindex', '-1'); wrap.setAttribute('aria-hidden', 'true'); }
    wrap.style.cssText = 'margin:-' + pt + ' -' + pr + ' 16px -' + pl + ';border-radius:' + cs.borderTopLeftRadius + ' ' + cs.borderTopRightRadius + ' 0 0';
    wrap.innerHTML = '<img src="' + img[0] + '" width="960" height="540" loading="lazy" decoding="async" alt="' + img[1] + '">';
    card.insertBefore(wrap, card.firstChild);
  }

  function run() {
    var own = document.querySelectorAll('#tru-rows-own .rw-2 > .rw-c');
    var inv = document.querySelectorAll('#tru-rows-inv article.iv .iv-h');
    if (!own.length && !inv.length) return false;
    addStyle();
    for (var i = 0; i < own.length; i++) {
      var t = (own[i].textContent || '').toLowerCase();
      if (/tru test|loan estimate|mortgage offer/.test(t)) banner(own[i], IMG.le);
      else if (/rate watch|target rate/.test(t)) banner(own[i], IMG.rw);
    }
    for (var j = 0; j < inv.length; j++) {
      var h = inv[j], ht = (h.textContent || '').toLowerCase(), url = null;
      if (/dscr/.test(ht)) url = IMG.dscr;
      else if (/bank statement/.test(ht)) url = IMG.bank;
      else if (/no-doc|no doc/.test(ht)) url = IMG.nodoc;
      if (url && !h.classList.contains('tru-hcp')) {
        h.classList.add('tru-hcp');
        h.style.backgroundImage = 'linear-gradient(180deg,rgba(11,39,68,.80) 0%,rgba(11,39,68,.90) 100%),url("' + url + '")';
      }
    }
    return own.length > 0 && inv.length > 0;
  }

  if (!run()) {
    var n = 0;
    var iv = setInterval(function () { if (run() || ++n > 80) clearInterval(iv); }, 120);
    document.addEventListener('DOMContentLoaded', run);
  }
})();
