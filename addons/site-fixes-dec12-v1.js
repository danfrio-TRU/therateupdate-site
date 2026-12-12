/* TRU SITE FIXES DEC12 v1 (Dec 12, 2026) - /in-the-news only.
 Dan's rule (Nov 28, 2026): AOL is not to be claimed as a media outlet. On this page:
 - intro: "...Homes.com, AOL and The Hill." -> "...Homes.com and The Hill."
 - the "AOL" outlet pill is hidden
 - NewsNation card: "Also published by The Hill, Yahoo Finance and AOL." -> "Also published by The Hill and Yahoo Finance."
 Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/in-the-news') return;
  function fix() {
    var root = document.getElementById('tru-news'); if (!root) return false;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) {
      if (/,\s*AOL and The Hill/.test(t.nodeValue)) t.nodeValue = t.nodeValue.replace(/,\s*AOL and The Hill/, ' and The Hill');
    }
    [].forEach.call(root.querySelectorAll('span, a'), function (e) {
      if (e.textContent.trim() !== 'AOL') return;
      if (e.tagName === 'A' && e.parentElement) {
        var p = e.parentElement, prev = e.previousSibling;
        if (prev && prev.nodeType === 3 && /\s+and\s+$/.test(prev.nodeValue)) prev.nodeValue = prev.nodeValue.replace(/\s+and\s+$/, '');
        p.removeChild(e);
        var texts = [].filter.call(p.childNodes, function (n) { return n.nodeType === 3 && /^,\s*$/.test(n.nodeValue); });
        if (texts.length) texts[texts.length - 1].nodeValue = ' and ';
      } else e.style.display = 'none';
    });
    return true;
  }
  var n = 0; (function poll() { if (fix() || ++n > 50) return; setTimeout(poll, 200); })();
})();
