/* TRU HC BLOG GATE Start - on the "Housing Market Crash Debunked / Velocity Banking" blog post, show a premiere card in place of the YouTube player until the video goes public (Dec 8, 2026 1:00 PM CT); after that the normal player shows (added Dec 7, 2026) */
(function(){
  var LIVE = Date.UTC(2026, 11, 8, 19, 0, 0);
  if (Date.now() >= LIVE) return;
  var path = (location.pathname.replace(/\/+$/, "") || "/").toLowerCase();
  if (path !== "/blog/housing-market-crash-debunked-velocity-banking") return;
  var ID = "KRAJQfPnMQU";
  function gate(){
    var fr = document.querySelector('iframe[src*="' + ID + '"]'); if (!fr) return false;
    var box = fr.parentNode; if (box.getAttribute("data-tru-gate")) return true;
    box.setAttribute("data-tru-gate", "1");
    var src = fr.getAttribute("src"); fr.remove();
    var c = document.createElement("div");
    c.style.cssText = "position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;background:linear-gradient(135deg,rgba(11,42,74,.82),rgba(16,56,96,.9)),url(https://i.ytimg.com/vi/" + ID + "/hqdefault.jpg) center/cover;color:#fff;font-family:Roboto,Arial,sans-serif";
    c.innerHTML = '<div style="font:700 13px Oswald,Arial,sans-serif;letter-spacing:.14em;color:#D4A24A;margin:0 0 8px">PREMIERES</div><div style="font:700 30px/1.2 Oswald,Arial,sans-serif;margin:0 0 8px">Tuesday, Dec 8 · 1:00 PM CT</div><div style="font:400 15px/1.5 Roboto,Arial,sans-serif;color:#dbe4ef;max-width:520px;margin:0 0 14px">The full show plays right here. Until then, read the breakdown below or run your own numbers.</div><a href="/wealth-builder" style="display:inline-block;background:#D4A24A;color:#103860;font:700 15px Roboto,Arial,sans-serif;padding:11px 18px;border-radius:10px;text-decoration:none">Run My Numbers →</a>';
    box.appendChild(c);
    var wait = LIVE - Date.now();
    if (wait > 0 && wait < 2147483647) setTimeout(function(){ c.remove(); var f = document.createElement("iframe"); f.src = src; f.title = "Housing Market Crash DEBUNKED...Now Velocity Banking"; f.style.cssText = "position:absolute;top:0;left:0;width:100%;height:100%;border:0"; f.setAttribute("allow","accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"); f.setAttribute("allowfullscreen",""); box.appendChild(f); }, wait + 60000);
    return true;
  }
  var tries = 0;
  function go(){ if (gate() || ++tries > 40) return; setTimeout(go, 250); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
})();
/* TRU HC BLOG GATE End */
