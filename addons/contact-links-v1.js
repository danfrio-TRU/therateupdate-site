/* TRU CONTACT LINKS v1 (Dec 13, 2026) - Dan: "will these work on a cell where they can just click the phone number or
   email and it calls or emails". Every page:
   1) Any phone number shown as plain text (the footer's (844) 775-5626 on every page) becomes a tap-to-call link.
   2) All tel: links use one clean format: tel:+18447755626.
   3) Dan's direct (630) 360-3490 is shown as the public line (844) 775-5626 instead (Dan, Dec 10: post the 844 number).
   Email links (mailto:) are left as they are.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truCL) return; window.__truCL = true;
  var PUB = '+18447755626', PUBTXT = '(844) 775-5626';
  var RE = /\(?\b(844|630)\)?[ .-]?(775|360)[ .-](5626|3490)\b|844-775-LOAN/g;
  function fixLinks() {
    [].forEach.call(document.querySelectorAll('a[href^="tel:"]'), function (a) {
      if (a.getAttribute('data-tru-cl')) return;
      var raw = a.getAttribute('href'); try { raw = decodeURIComponent(raw); } catch (e) {} var d = raw.replace(/[^0-9]/g, '');
      if (/6303603490$/.test(d)) { a.setAttribute('href', 'tel:' + PUB); if (/360[ .-]?3490/.test(a.textContent)) a.textContent = a.textContent.replace(/\(?630\)?[ .-]?360[ .-]?3490/, PUBTXT); }
      else if (/8447755626$/.test(d)) a.setAttribute('href', 'tel:' + PUB);
      a.setAttribute('data-tru-cl', '1');
    });
  }
  function wrapText() {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement; if (!p || p.closest('a,script,style,noscript,textarea,input,select,button,[contenteditable]')) return NodeFilter.FILTER_REJECT;
        RE.lastIndex = 0; return RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var list = [], n; while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var s = t.nodeValue, frag = document.createDocumentFragment(), last = 0; RE.lastIndex = 0; var m;
      while ((m = RE.exec(s))) {
        if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
        var a = document.createElement('a'); a.href = 'tel:' + PUB; a.setAttribute('data-tru-cl', '1'); a.setAttribute('data-tru-cta', 'tap-to-call');
        a.textContent = /630|360|3490/.test(m[0]) ? PUBTXT : m[0];
        a.style.color = 'inherit'; a.style.textDecoration = 'underline';
        frag.appendChild(a); last = m.index + m[0].length;
      }
      if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
      t.parentNode.replaceChild(frag, t);
    });
  }
  var k = 0;
  (function go() {
    try { fixLinks(); wrapText(); } catch (e) {}
    if (++k < 8) setTimeout(go, 1000);
  })();
})();
