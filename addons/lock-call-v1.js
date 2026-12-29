/* TRU LOCK CALL v1 (Dec 29, 2026) - the TRU Lock Call and TRU-10Y Levels card.
 Data: data/levels.json in this repo, rebuilt every weekday evening by the "Daily 10-year levels" GitHub Action from
 the U.S. Treasury daily par yield curve only (no Mortgage News Daily / MBS Live data). Read live from
 raw.githubusercontent.com (fallback jsDelivr @main).
 Where it shows:
  - /todays-rates: under the H1.
  - any page with a <div data-tru-lockcall></div> placeholder (the daily Opening Bell blog posts carry one at the top).
 Card: call badge (LOCK / MONITOR / FLOAT WATCH), the plain-English why, a level ladder (ceilings above, today's
 10-year, floors below), the 2/5/10/30 curve, and Lock-now / Rate Watch next steps. data-tru-cta lockcall-*;
 PostHog event lockcall_viewed {page, call}.
 Educational market commentary only - not a rate quote, rate lock or commitment to lend.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var spots = [].slice.call(document.querySelectorAll('[data-tru-lockcall], .tru-lockcall-spot, #tru-lockcall'));
  if (P !== '/todays-rates' && !spots.length) {
    // placeholders in blog bodies can render after this script runs; look again shortly
    var n = 0, iv = setInterval(function () {
      n++; spots = [].slice.call(document.querySelectorAll('[data-tru-lockcall], .tru-lockcall-spot, #tru-lockcall'));
      if (spots.length) { clearInterval(iv); go(); } else if (n > 20) clearInterval(iv);
    }, 300);
    return;
  }
  go();

  function go() {
    var css = [
      '.tru-lc{display:block!important;max-width:980px;margin:14px auto 22px;background:#103860;color:#fff;border-radius:16px;padding:18px 20px;box-shadow:0 8px 24px rgba(16,56,96,.18);font-family:inherit;box-sizing:border-box}',
      '.tru-lc .top{display:flex;align-items:center;gap:12px;flex-wrap:wrap}',
      '.tru-lc .eb{font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#D4A24A}',
      '.tru-lc .badge{font-size:22px;font-weight:900;padding:6px 14px;border-radius:10px;line-height:1.1}',
      '.tru-lc .b-lock{background:#c0392b;color:#fff}.tru-lc .b-mon{background:#D4A24A;color:#103860}.tru-lc .b-float{background:#1e8449;color:#fff}',
      '.tru-lc .ty{font-size:15px;color:#cfe0f2}.tru-lc .ty b{color:#fff;font-size:18px}',
      '.tru-lc .why{font-size:16px;line-height:1.45;margin:10px 0 12px;color:#fff}',
      '.tru-lc .wrap{display:grid;grid-template-columns:1.2fr 1fr;gap:14px}',
      '.tru-lc .lad{background:#fff;border-radius:12px;padding:10px 12px;color:#103860}',
      '.tru-lc .row{display:flex;justify-content:space-between;align-items:center;padding:6px 8px;border-radius:8px;font-size:14px;font-weight:700}',
      '.tru-lc .c{color:#c0392b}.tru-lc .f{color:#1e8449}.tru-lc .now{background:#103860;color:#fff;font-size:15px}',
      '.tru-lc .row small{font-weight:600;color:#5b6b7b;font-size:12px}.tru-lc .now small{color:#cfe0f2}',
      '.tru-lc .side{display:flex;flex-direction:column;gap:10px}',
      '.tru-lc .curve{background:rgba(255,255,255,.08);border-radius:12px;padding:10px 12px;font-size:13px;color:#cfe0f2}',
      '.tru-lc .curve div{display:flex;justify-content:space-between;padding:2px 0}.tru-lc .curve b{color:#fff}',
      '.tru-lc .btns{display:flex;gap:8px;flex-wrap:wrap}',
      '.tru-lc .btns a{flex:1 1 140px;text-align:center;text-decoration:none;font-weight:800;font-size:14px;border-radius:10px;padding:11px 10px;min-height:44px;box-sizing:border-box}',
      '.tru-lc .a1{background:#D4A24A;color:#103860}.tru-lc .a2{background:#fff;color:#103860}',
      '.tru-lc .fine{font-size:11px;color:#cfe0f2;margin-top:10px;line-height:1.4}',
      '@media (max-width:767px){.tru-lc{margin:10px 8px 18px;padding:15px 13px}.tru-lc .wrap{grid-template-columns:1fr}.tru-lc .badge{font-size:19px}.tru-lc .why{font-size:15px}}'
    ].join('');
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

    var urls = ['https://raw.githubusercontent.com/danfrio-TRU/therateupdate-site/main/data/levels.json',
      'https://cdn.jsdelivr.net/gh/danfrio-TRU/therateupdate-site@main/data/levels.json'];
    (function get(i) {
      if (i >= urls.length) return;
      fetch(urls[i], { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(render).catch(function () { get(i + 1); });
    })(0);
  }

  function pct(v) { return (Math.round(v * 100) / 100).toFixed(2) + '%'; }
  function fmtDate(iso) {
    try { var p = iso.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }); } catch (e) { return iso; }
  }

  function render(d) {
    if (!d || !d.call) return;
    var cls = d.call === 'LOCK' ? 'b-lock' : d.call === 'FLOAT WATCH' ? 'b-float' : 'b-mon';
    var chg = d.change_bp ? (d.change_bp > 0 ? '+' : '') + d.change_bp + 'bp' : 'unch';
    var rows = '';
    (d.ceilings || []).slice(0, 3).reverse().forEach(function (c) {
      rows += '<div class="row c"><span>Ceiling ' + pct(c.level) + '</span><small>' + (c.round ? 'round number' : (c.touches > 1 ? 'tested ' + c.touches + 'x' : 'high ' + fmtDate(c.date))) + '</small></div>';
    });
    rows += '<div class="row now"><span>10-year today ' + pct(d.ten_year) + '</span><small>' + chg + '</small></div>';
    (d.floors || []).slice(0, 3).forEach(function (f) {
      rows += '<div class="row f"><span>Floor ' + pct(f.level) + '</span><small>' + (f.round ? 'round number' : (f.touches > 1 ? 'tested ' + f.touches + 'x' : 'low ' + fmtDate(f.date))) + '</small></div>';
    });
    var cv = d.curve || {};
    var curve = '<div class="curve"><div><span>2-year</span><b>' + (cv['2y'] != null ? pct(cv['2y']) : '-') + '</b></div><div><span>5-year</span><b>' + (cv['5y'] != null ? pct(cv['5y']) : '-') + '</b></div><div><span>10-year</span><b>' + pct(d.ten_year) + '</b></div><div><span>30-year</span><b>' + (cv['30y'] != null ? pct(cv['30y']) : '-') + '</b></div></div>';
    var html =
      '<div class="top"><span class="eb">TRU Lock Call &middot; ' + fmtDate(d.asof) + ' close</span><span class="badge ' + cls + '">' + d.call + '</span><span class="ty">10-year <b>' + pct(d.ten_year) + '</b> (' + chg + ')</span></div>' +
      '<div class="why">' + d.why + '</div>' +
      '<div class="wrap"><div class="lad">' + rows + '</div><div class="side">' + curve +
      '<div class="btns"><a class="a1" href="/apply-now" data-tru-cta="lockcall-apply">Lock in my rate</a><a class="a2" href="/rate-watch" data-tru-cta="lockcall-ratewatch">Rate Watch (free)</a></div></div></div>' +
      '<div class="fine">TRU-10Y Levels are drawn from U.S. Treasury closing yields (swing highs and lows plus round numbers). Mortgage rates follow mortgage bonds, which usually move with the 10-year. Educational commentary only, not a rate quote, rate lock or commitment to lend. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781.</div>';

    var targets = spots.length ? spots : [];
    if (!targets.length && P === '/todays-rates') {
      var h1 = document.querySelector('h1');
      if (!h1) return;
      var ph = document.createElement('div');
      h1.parentNode.insertBefore(ph, h1.nextSibling);
      targets = [ph];
    }
    targets.forEach(function (t) {
      if (t.getAttribute('data-tru-lc-done')) return;
      t.setAttribute('data-tru-lc-done', '1');
      var box = document.createElement('section');
      box.className = 'tru-lc';
      box.setAttribute('aria-label', 'TRU Lock Call');
      box.innerHTML = html;
      t.appendChild(box);
    });
    try { if (window.posthog && posthog.capture) posthog.capture('lockcall_viewed', { page: P, call: d.call }); } catch (e) {}
  }
})();
