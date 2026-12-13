/* TRU DAILY RATES v2 (Dec 13, 2026; v2: /todays-rates date re-applied after the page's own script runs, shorter demo line) - Dan: "use for demonstration purposes only and change daily".
   1) Rates now come from data/rates.json in this repo, refreshed every weekday by a GitHub Action
      (.github/workflows/daily-rates.yml) from the Mortgage News Daily Rate Index. No more hand edits on /todays-rates.
   2) The calculators (afford, payment, DSCR) still ask for '/todays-rates'; that request is answered from rates.json,
      so they pick up the new numbers without changing their code. Falls back to the old page if rates.json can't load.
   3) /todays-rates: the snapshot table and "as of" date are rebuilt from rates.json.
   4) Every rate a calculator shows gets the line: "For demonstration purposes only..." with apply / book-a-call links.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truRD) return; window.__truRD = true;
  var SRC = 'https://raw.githubusercontent.com/danfrio-TRU/therateupdate-site/main/data/rates.json';
  var SRC2 = 'https://cdn.jsdelivr.net/gh/danfrio-TRU/therateupdate-site@main/data/rates.json';
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var cached = null;
  function load() {
    if (cached) return cached;
    var key = 'tru_rates_v1', hit = null;
    try { hit = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch (e) {}
    if (hit && hit.t > Date.now() - 30 * 60 * 1000 && hit.j && hit.j.ROWS) { cached = Promise.resolve(hit.j); return cached; }
    var of = window.__truOrigFetch || window.fetch;
    cached = of(SRC, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .catch(function () { return of(SRC2).then(function (r) { return r.json(); }); })
      .then(function (j) {
        if (!j || !j.ROWS) throw 0;
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), j: j })); } catch (e) {}
        return j;
      });
    cached.catch(function () { cached = null; });
    return cached;
  }
  window.truRates = load;

  // Answer the calculators' '/todays-rates' request from rates.json.
  if (window.fetch && !window.__truOrigFetch) {
    var orig = window.fetch; window.__truOrigFetch = orig;
    window.fetch = function (u, o) {
      var s = typeof u === 'string' ? u : (u && u.url) || '';
      if (/^(https?:\/\/(www\.)?therateupdate\.com)?\/todays-rates\/?$/.test(s)) {
        return load().then(function (j) {
          var body = '<script>var ASOF = "' + j.asof + '"; var ROWS = "' + j.ROWS + '";<\/script>';
          return new Response(body, { status: 200, headers: { 'Content-Type': 'text/html' } });
        }).catch(function () { return orig.call(window, u, o); });
      }
      return orig.apply(window, arguments);
    };
  }

  var DEMO = 'For demonstration purposes only. Rates change daily. ' +
    '<a href="/apply-now" data-tru-cta="demo-rate-apply">Apply</a> or <a href="/book-a-call" data-tru-cta="demo-rate-book">book a free call</a> for your rate.';
  var css = '.tru-demo{display:block;margin-top:6px;font-size:12px;line-height:1.45;opacity:.92;font-style:italic}.tru-demo a{color:#D4A24A!important;font-weight:700;text-decoration:underline}' +
    '#tru-rp-demo{margin:10px 0 0;font-size:13px;color:#4a5b70;font-style:italic}#tru-rp-demo a{color:#103860;font-weight:700}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  function tag(el) {
    if (!el || el.querySelector('.tru-demo')) return;
    var s = document.createElement('span'); s.className = 'tru-demo'; s.innerHTML = DEMO; el.appendChild(s);
  }
  function scan() {
    [].forEach.call(document.querySelectorAll('.ratenote'), function (n) { if (/^\s*Rate used/i.test(n.textContent)) tag(n); });
    var sr = document.getElementById('af-salrate'); if (sr && sr.parentElement) tag(sr.parentElement);
  }

  function ratesPage() {
    if (P !== '/todays-rates') return;
    var n = 0;
    (function go() {
      var b = document.getElementById('tru-rp-body');
      if (!b) { if (++n < 30) setTimeout(go, 300); return; }
      load().then(function (j) { apply(j); [600, 1500, 3000, 6000].forEach(function (ms) { setTimeout(function () { apply(j); }, ms); }); window.addEventListener('load', function () { apply(j); }); }).catch(function () {});
      function apply(j) {
        if (b.getAttribute('data-tru-asof') === j.asof && b.rows.length === j.rows.length && (document.getElementById('tru-rp-asof') || {}).textContent === j.asof) return;
        while (b.firstChild) b.removeChild(b.firstChild);
        j.rows.forEach(function (r) {
          var tr = document.createElement('tr');
          var cells = [['tru-rp-prog', r.program], ['tru-rp-rate', r.rate.toFixed(2) + '%']];
          [r.day, r.week, r.month].forEach(function (c) { cells.push(['tru-rp-chg ' + (c < 0 ? 'tru-rp-dn' : c > 0 ? 'tru-rp-up' : ''), (c > 0 ? '+' : '') + c.toFixed(2) + '%']); });
          cells.forEach(function (c) { var td = document.createElement('td'); td.className = c[0]; td.textContent = c[1]; tr.appendChild(td); });
          b.appendChild(tr);
        });
        b.setAttribute('data-tru-asof', j.asof);
        [].forEach.call(document.querySelectorAll('#tru-rp-asof'), function (a) { a.textContent = j.asof; });
        var tbl = b.closest('table');
        if (tbl && !document.getElementById('tru-rp-demo')) {
          var p = document.createElement('p'); p.id = 'tru-rp-demo';
          p.innerHTML = 'National averages for demonstration purposes only, updated every business day (as of ' + j.asof + '). Not a quote or a commitment to lend. ' +
            '<a href="/apply-now" data-tru-cta="rates-demo-apply">Apply</a> or <a href="/book-a-call" data-tru-cta="rates-demo-book">book a free call</a> for your actual rate.';
          (tbl.parentElement.classList.contains('tru-rp-wrap') ? tbl.parentElement : tbl).insertAdjacentElement('afterend', p);
        }
      }
    })();
  }

  function start() {
    ratesPage(); scan();
    var t = 0;
    new MutationObserver(function () { if (t) return; t = setTimeout(function () { t = 0; scan(); }, 120); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  load();
})();
