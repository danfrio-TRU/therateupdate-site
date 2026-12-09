/* TRU WB VIDEO END v1 (Dec 9, 2026), /wealth-builder only: when the 17-minute Wealth Builder documentary (Vimeo 1251136538) finishes, the player is covered by a "What's next?" card instead of Vimeo's end screen: Run my numbers (step 2), Apply or book a call (step 3) and Watch again. Uses the Vimeo player postMessage API; buttons carry data-wb3 tags for PostHog. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truWbVidEndV1) return;
  window.__truWbVidEndV1 = true;
  var p = (location.pathname || '/').replace(/\/+$/, '');
  if (p !== '/wealth-builder') return;

  var css = [
    '.tcv-frame.tru-ve{position:relative}',
    '.tru-ve-card{position:absolute;inset:0;z-index:5;display:none;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;text-align:center;border-radius:inherit;background:linear-gradient(180deg,rgba(11,39,68,.93),rgba(16,56,96,.96));color:#fff}',
    '.tru-ve-card.on{display:flex}',
    '.tru-ve-card .tve-k{font:800 12px/1 Roboto,Arial,sans-serif;letter-spacing:.14em;color:#d4a24a;text-transform:uppercase}',
    '.tru-ve-card .tve-h{font:800 26px/1.2 Roboto,Arial,sans-serif;margin:0;color:#fff}',
    '.tru-ve-card .tve-p{margin:0;max-width:520px;font-size:15px;color:#d9e3ee}',
    '.tru-ve-card .tve-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}',
    '.tru-ve-card a,.tru-ve-card button{display:inline-block;padding:12px 20px;border-radius:10px;font:700 15px/1.2 Roboto,Arial,sans-serif;text-decoration:none!important;border:0;cursor:pointer}',
    '.tru-ve-card .tve-run{background:#d4a24a;color:#0b2744!important}',
    '.tru-ve-card .tve-next{background:#1f8a4c;color:#fff!important}',
    '.tru-ve-card .tve-again{background:transparent;color:#fff;border:1.5px solid rgba(255,255,255,.55)}',
    '.tru-ve-card a:hover,.tru-ve-card button:hover{filter:brightness(1.08)}',
    '@media (max-width: 575.98px){.tru-ve-card{gap:8px;padding:12px}.tru-ve-card .tve-h{font-size:18px}.tru-ve-card .tve-p{display:none}.tru-ve-card a,.tru-ve-card button{padding:9px 13px;font-size:13px}}'
  ].join('\n');

  function setup() {
    var f = document.querySelector('iframe[src*="player.vimeo.com/video/1251136538"]');
    if (!f) return false;
    var frame = f.parentElement;
    if (frame.classList.contains('tru-ve')) return true;
    if (!document.getElementById('tru-wb-vidend-v1')) {
      var st = document.createElement('style'); st.id = 'tru-wb-vidend-v1'; st.textContent = css;
      document.head.appendChild(st);
    }
    frame.classList.add('tru-ve');
    if (!/[?&]api=1/.test(f.src)) {
      f.src = f.src + (f.src.indexOf('?') > -1 ? '&' : '?') + 'api=1&player_id=tru-wb-doc';
    }
    var card = document.createElement('div');
    card.className = 'tru-ve-card';
    card.setAttribute('role', 'region');
    card.setAttribute('aria-label', 'What to do next');
    card.innerHTML =
      '<span class="tve-k">You watched it. Now see your numbers.</span>' +
      '<p class="tve-h">What would the Wealth Builder do for your loan?</p>' +
      '<p class="tve-p">Takes 30 seconds, no credit pull. Then apply or book a call to get your TRU Rate.</p>' +
      '<div class="tve-row">' +
      '<a class="tve-run" href="#wb3-run" data-wb3="video-end-run">Run my numbers →</a>' +
      '<a class="tve-next" href="#wb3-next" data-wb3="video-end-next">Apply or book a call</a>' +
      '<button type="button" class="tve-again" data-wb3="video-end-replay">↻ Watch again</button>' +
      '</div>';
    frame.appendChild(card);

    function post(method, value) {
      try {
        var m = { method: method };
        if (value !== undefined) m.value = value;
        f.contentWindow.postMessage(JSON.stringify(m), 'https://player.vimeo.com');
      } catch (e) {}
    }
    function listen() { post('addEventListener', 'ended'); post('addEventListener', 'play'); }

    window.addEventListener('message', function (ev) {
      if (!/^https:\/\/player\.vimeo\.com$/.test(ev.origin) || ev.source !== f.contentWindow) return;
      var d = ev.data;
      if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
      if (!d) return;
      if (d.event === 'ready') listen();
      else if (d.event === 'ended' || d.event === 'finish') card.classList.add('on');
      else if (d.event === 'play') card.classList.remove('on');
    });
    f.addEventListener('load', function () { setTimeout(listen, 300); });
    setTimeout(listen, 1500);

    card.querySelector('.tve-again').addEventListener('click', function () {
      card.classList.remove('on');
      post('setCurrentTime', 0);
      post('play');
    });
    card.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      var t = document.getElementById(a.getAttribute('href').slice(1));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    return true;
  }

  if (!setup()) {
    var n = 0;
    var iv = setInterval(function () { if (setup() || ++n > 80) clearInterval(iv); }, 150);
  }
})();
