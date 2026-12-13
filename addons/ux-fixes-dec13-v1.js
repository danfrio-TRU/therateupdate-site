/* TRU UX FIXES Dec 13 v1 - from the PostHog review of real visitors (Dec 3-13):
   1) /rate-watch (55 landings, 6 sign-up clicks): right under "Start My Free Rate Alert" a short "how it works" (3 steps)
      and a second option for people who don't want alerts (free refinance review / today's rates).
   2) "Before you apply" (every page): the first click on an /apply-now link in a visit opens a short panel - what to have
      ready, ~15 minutes, one credit pull, what happens next - with "Start my application" (continues to /apply-now) and
      "Talk to us first". Shown once per visit; later clicks go straight through. PostHog: apply_prep (shown/continue/book).
   3) /tru-pulse-survey: the email consent checkbox had no size on screen (rage clicks) - it now shows as a normal box.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truUX13) return; window.__truUX13 = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  function track(e, p) { try { if (window.posthog) posthog.capture(e, p); } catch (x) {} }
  function css(t) { var s = document.createElement('style'); s.textContent = t; (document.head || document.documentElement).appendChild(s); }
  var BOOKOWN = 'https://go.oncehub.com/pbtb-refinance-heloc?utm_source=therateupdate&utm_medium=website&utm_campaign=refinance-heloc&utm_content=';

  // 3) Pulse survey consent checkbox
  if (P === '/tru-pulse-survey') {
    css('#q-consent{display:flex!important;gap:10px;align-items:flex-start}#q-consent input[type=checkbox]{-webkit-appearance:checkbox!important;appearance:auto!important;display:inline-block!important;position:static!important;opacity:1!important;visibility:visible!important;width:22px!important;height:22px!important;min-width:22px;margin:2px 0 0!important;flex:none;accent-color:#103860;cursor:pointer;clip:auto!important}#q-consent label{cursor:pointer}');
  }

  // 1) Rate Watch
  if (P === '/rate-watch') {
    css('#tru-rwx{max-width:640px;margin:14px auto 18px;text-align:left;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif}' +
      '#tru-rwx ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}' +
      '#tru-rwx li{background:#f4f7fb;border:1px solid #dde3ea;border-radius:12px;padding:10px 12px;font-size:14px;line-height:1.4;color:#2b3b52}' +
      '#tru-rwx li b{display:block;color:#103860;font-size:14.5px;margin-bottom:2px}#tru-rwx li i{font-style:normal;display:inline-block;width:22px;height:22px;border-radius:50%;background:#D4A24A;color:#103860;font-weight:900;text-align:center;line-height:22px;font-size:13px;margin-right:6px}' +
      '#tru-rwx p{text-align:center;font-size:14.5px;color:#4a5a70;margin:10px 0 0}#tru-rwx p a{color:#103860;font-weight:800;text-decoration:underline}' +
      '@media(max-width:600px){#tru-rwx ol{grid-template-columns:1fr}}');
    var n1 = 0;
    (function go() {
      if (document.getElementById('tru-rwx')) return;
      var b = [].slice.call(document.querySelectorAll('a')).filter(function (a) { return /Start My Free Rate Alert/i.test(a.textContent) && a.offsetParent; })[0];
      if (!b) { if (++n1 < 30) setTimeout(go, 400); return; }
      var after = b, nx = b.parentElement;
      // place after the button's own line (and its "Free. Takes about a minute" note if it follows)
      var blk = b; while (blk.parentElement && blk.parentElement.children.length === 1) blk = blk.parentElement;
      after = blk.nextElementSibling && /Takes about a minute/i.test(blk.nextElementSibling.textContent) ? blk.nextElementSibling : blk;
      var d = document.createElement('div'); d.id = 'tru-rwx';
      d.innerHTML = '<ol><li><i>1</i><b>Tell us your loan</b>Your current rate and balance, plus the rate or monthly savings you want.</li>' +
        '<li><i>2</i><b>We watch 30+ lenders</b>Rates are checked every day. No application, no credit pull.</li>' +
        '<li><i>3</i><b>One alert when it hits</b>You hear from us once, when your target is reachable. Stop anytime.</li></ol>' +
        '<p>Want an answer now instead? <a href="' + BOOKOWN + 'rate-watch-review" target="_blank" rel="noopener" data-tru-cta="rw-book-review">Book a free refinance review</a> or <a href="/todays-rates" data-tru-cta="rw-todays-rates">see today\'s rates</a>.</p>';
      after.parentNode.insertBefore(d, after.nextSibling);
    })();
  }

  // 2) Before you apply
  var KEY = 'tru_apply_prep';
  function seen() { try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; } }
  function mark() { try { sessionStorage.setItem(KEY, '1'); } catch (e) {} }
  var ov;
  function prep(href, src) {
    if (!ov) {
      css('#tru-prep-ov{position:fixed;inset:0;z-index:100001;background:rgba(8,24,44,.62);display:flex;align-items:flex-start;justify-content:center;padding:5vh 12px;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif}' +
        '#tru-prep-ov *{box-sizing:border-box;font-family:inherit!important}#tru-prep{width:100%;max-width:560px;max-height:90vh;overflow:auto;background:#fff;border-radius:16px;padding:22px 22px 18px;box-shadow:0 20px 50px rgba(0,0,0,.3);color:#13233a;position:relative}' +
        '#tru-prep .x{position:absolute;top:10px;right:10px;border:0;background:#eef2f7;color:#103860;font-size:22px;width:38px;height:38px;border-radius:10px;cursor:pointer}' +
        '#tru-prep .k{font-size:12px;font-weight:900;letter-spacing:.12em;color:#13804a;margin:0 0 4px}#tru-prep h2{font-size:24px!important;font-weight:900!important;color:#103860!important;margin:0 0 6px!important;line-height:1.2!important;padding:0!important;border:0!important}#tru-prep h2::before,#tru-prep h2::after{display:none!important;content:none!important}' +
        '#tru-prep .meta{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 12px}#tru-prep .meta span{background:#f4f7fb;border:1px solid #dde3ea;border-radius:999px;padding:5px 10px;font-size:13px;font-weight:700;color:#103860}' +
        '#tru-prep h3{font-size:15.5px!important;font-weight:900!important;color:#103860!important;margin:10px 0 6px!important}#tru-prep ul{margin:0 0 6px 18px;padding:0}#tru-prep li{font-size:14.5px;line-height:1.5;margin:2px 0;color:#2b3b52}' +
        '#tru-prep .b{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}#tru-prep .b a{flex:1;min-width:200px;text-align:center;padding:13px 16px;border-radius:12px;font-weight:900;font-size:16px;text-decoration:none!important}' +
        '#tru-prep .go{background:#D4A24A;color:#103860!important}#tru-prep .bk{background:#103860;color:#fff!important}#tru-prep .f{font-size:12px;color:#5a6a80;margin:12px 0 0}');
      ov = document.createElement('div'); ov.id = 'tru-prep-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Before you apply');
      ov.innerHTML = '<div id="tru-prep"><button class="x" aria-label="Close">&times;</button><p class="k">BEFORE YOU APPLY</p><h2>Here is what to have ready</h2>' +
        '<div class="meta"><span>About 15 minutes</span><span>One credit pull</span><span>30+ lenders compared</span><span>Save and finish later</span></div>' +
        '<h3>Helpful to have handy</h3><ul><li>Photo ID and your Social Security number</li><li>Your last 30 days of pay stubs, or your last 2 years of tax returns if self-employed</li><li>Last 2 years of W-2s</li><li>Last 2 months of bank and retirement statements</li><li>If you own a home: your mortgage statement and homeowners insurance</li></ul>' +
        '<h3>What happens next</h3><ul><li>Our loan team is alerted the moment you submit and reviews your file</li><li>We compare your options across 30+ lenders</li><li>We reach out to walk you through your best options. No commitment until you choose.</li></ul>' +
        '<div class="b"><a class="go" href="/apply-now" data-tru-cta="apply-prep-continue">Start my application &rarr;</a><a class="bk" href="/book-a-call" data-tru-cta="apply-prep-book">Talk to us first</a></div>' +
        '<p class="f">Don\'t have everything? Start anyway: you can upload documents later. Questions? Call <a href="tel:+18447755626">(844) 775-5626</a>. Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781 | Equal Housing Lender</p></div>';
      document.body.appendChild(ov);
      ov.addEventListener('click', function (e) { if (e.target === ov || e.target.classList.contains('x')) { ov.style.display = 'none'; document.documentElement.style.overflow = ''; } });
      ov.querySelector('.go').addEventListener('click', function (e) { e.preventDefault(); track('apply_prep', { step: 'continue', from: ov.getAttribute('data-src'), page: P }); location.href = ov.getAttribute('data-href') || '/apply-now'; });
      ov.querySelector('.bk').addEventListener('click', function () { track('apply_prep', { step: 'book', from: ov.getAttribute('data-src'), page: P }); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.style.display !== 'none') { ov.style.display = 'none'; document.documentElement.style.overflow = ''; } });
    }
    ov.setAttribute('data-href', href); ov.setAttribute('data-src', src || '');
    ov.style.display = 'flex'; document.documentElement.style.overflow = 'hidden';
    mark(); track('apply_prep', { step: 'shown', from: src, page: P });
  }
  if (P !== '/apply-now') {
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null; if (!a) return;
      var h = a.getAttribute('href') || '';
      if (!/^(https?:\/\/(www\.)?therateupdate\.com)?\/apply-now\/?(\?.*)?$/.test(h)) return;
      if (a.closest('#tru-prep')) return;
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
      if (seen()) return;
      e.preventDefault(); e.stopPropagation();
      prep(h, a.getAttribute('data-tru-cta') || a.textContent.trim().slice(0, 40));
    }, true);
  }
})();
