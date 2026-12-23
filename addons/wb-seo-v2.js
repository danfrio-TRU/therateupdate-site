/* TRU WB SEO v2 (Dec 23, 2026; v2: adds a "Watch the full documentary" link to /wealth-builder-documentary under the video and in Learn More, so Google finds the new watch page) - /wealth-builder only. Search Console (90 days): "wealth builder mortgage" 135 impressions at
   position 13.9, "wealth builder heloc" 5.3, "wealth builder loan" 8.6, "wealth builder program" 18.2 - but the page never used
   the phrase "Wealth Builder Mortgage". This:
   1) meta description + og/twitter descriptions lead with "Wealth Builder mortgage" (title itself is set in site-fixes-dec12-v6)
   2) H1 reads "The Wealth Builder Mortgage: ..." (was "The Wealth Builder Program: ...")
   3) the old calculator heading inside the folded full calculator becomes an H3 with its own wording, so the page no longer
      has two "Run Your Numbers" H2s
   4) the "30-Second Answer" moves out of its fold to the top of Learn More, visible - a short, snippet-ready answer
   5) hidden template headings ("How Can We Help You Today?", "Your Next Step", hidden final CTA) stop being H2s
   No features, forms, calculators or links are changed. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truWbSeoV2) return; window.__truWbSeoV2 = true;
  if ((location.pathname || '/').replace(/\/+$/, '') !== '/wealth-builder') return;

  var DESC = 'The Wealth Builder mortgage is a first-lien HELOC that can pay off a home in about 9 years. Run your numbers free, no credit pull, then apply or book a call.';
  var H1 = 'The Wealth Builder Mortgage: A First-Lien HELOC That Pays Off Your Home Faster';

  function meta() {
    [['name', 'description'], ['property', 'og:description'], ['name', 'twitter:description']].forEach(function (a) {
      var m = document.querySelector('meta[' + a[0] + '="' + a[1] + '"]');
      if (!m) { m = document.createElement('meta'); m.setAttribute(a[0], a[1]); document.head.appendChild(m); }
      if (m.getAttribute('content') !== DESC) m.setAttribute('content', DESC);
    });
  }
  function h1() {
    var h = document.querySelector('#tru-wblean h1') || document.querySelector('h1');
    if (h && /Wealth Builder Program/.test(h.textContent) && h.textContent.trim() !== H1) h.textContent = H1;
  }
  function swap(el, tag) {
    var n = document.createElement(tag);
    for (var i = 0; i < el.attributes.length; i++) n.setAttribute(el.attributes[i].name, el.attributes[i].value);
    while (el.firstChild) n.appendChild(el.firstChild);
    el.parentNode.replaceChild(n, el);
    return n;
  }
  function headings() {
    var c = document.getElementById('wb-calc');
    if (c && c.tagName === 'H2') {
      c = swap(c, 'h3');
      c.textContent = 'Full Calculator: Add Car Loans, Credit Cards and Other Debts';
    }
    [].forEach.call(document.querySelectorAll('h2'), function (h) {
      var t = h.textContent.trim();
      var hidden = !h.offsetParent && !h.closest('details');
      if (hidden && (/^How Can We Help You Today/.test(t) || /^Your Next Step$/.test(t) || h.closest('.wbl-final'))) {
        swap(h, 'p').setAttribute('data-tru-was', 'h2');
      }
    });
  }
  function quick() {
    var learn = document.getElementById('wb3-learn'), q = document.querySelector('.wbl-quick');
    if (!learn || !q || q.getAttribute('data-wb-seo')) return !!(learn && q);
    q.setAttribute('data-wb-seo', '1');
    q.style.cssText += ';background:#f4f7fb;border:1px solid #dfe6ef;border-radius:12px;padding:16px 20px;margin:12px 0 18px';
    var head = learn.querySelector('h2');
    learn.insertBefore(q, head ? head.nextSibling : learn.firstChild);
    return true;
  }

  function docLink() {
    var DOC = '/wealth-builder-documentary';
    if (document.querySelector('a[data-wb-doc]')) return true;
    var v = document.getElementById('wbl-video') || document.getElementById('wb3-watch');
    if (!v) return false;
    var p = document.createElement('p');
    p.style.cssText = 'margin:12px 0 0;font-size:15px';
    p.innerHTML = '<a data-wb-doc="1" data-tru-cta="wb-doc-link" href="' + DOC + '" style="color:#0f2a4a;font-weight:700">Watch the full Wealth Builder documentary on its own page, with chapters and a written summary &rarr;</a>';
    v.parentNode.insertBefore(p, v.nextSibling);
    var learn = document.getElementById('wb3-learn');
    if (learn) {
      var q = document.createElement('p');
      q.style.cssText = 'margin:6px 0 14px;font-size:15px';
      q.innerHTML = '<a data-wb-doc="2" data-tru-cta="wb-doc-link2" href="' + DOC + '" style="color:#0f2a4a;font-weight:700">Wealth Builder Mortgage Documentary: chapters, key numbers and risks &rarr;</a>';
      var h = learn.querySelector('h2'); learn.insertBefore(q, h ? h.nextSibling : learn.firstChild);
    }
    return true;
  }

  var n = 0;
  (function poll() {
    try { meta(); } catch (e) {}
    try { h1(); } catch (e) {}
    try { headings(); } catch (e) {}
    try { quick(); } catch (e) {}
    try { docLink(); } catch (e) {}
    if (++n < 40) setTimeout(poll, 400);
  })();
})();
