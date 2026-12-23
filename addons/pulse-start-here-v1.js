/* TRU PULSE START HERE v1 (Dec 23, 2026) - /tru-pulse-survey only.
   After the survey is sent, anyone who answered "Yes, help me buy a home" or "Yes, help me
   refinance or use my equity" gets a START HERE panel (Chris Morrow) on the thank-you screen with
   three steps, each a working button:
     1. Book a one-on-one consultation  -> /book-a-call
     2. Get started (create your account) -> Chris's secure application (my1003app, LO 2871828)
     3. Review your numbers -> the tool that fits what they want:
          buying a home       -> /how-much-house-can-i-afford (+ First-Time Home Buyer guide)
          refinance or HELOC  -> heloc.therateupdate.com/find-my-options (+ /wealth-builder)
          investment property -> /dscr-calculator (+ DSCR loans page)
   The survey answer picks the starting choice; a switch lets them change it (investors are not
   asked in the survey). Nothing is sent anywhere by this add-on; it only shows links.
   Chris Morrow NMLS #2871828 | PBT Bancorp NMLS #257781 | Equal Housing Lender */
(function () {
  if (window.__truPulseStart) return;
  window.__truPulseStart = 1;

  var UTM = 'utm_source=tru-pulse&utm_medium=website&utm_campaign=start-here';
  function u(href) { return href + (href.indexOf('?') > -1 ? '&' : '?') + UTM; }
  var PHOTO = 'https://cdn.jsdelivr.net/gh/danfrio-TRU/therateupdate-site@386c5f6677ef9a76452043c89115b5390b5d4375/team/chris-morrow.jpg';
  var BOOK = u('https://www.therateupdate.com/book-a-call');
  var APPLY = 'https://257781.my1003app.com/2871828/register';
  var TOOLS = {
    buy: {
      label: 'Buying a home',
      title: 'See what you can afford',
      sub: 'Price range, payment and cash to close',
      btn: 'Open the affordability calculator',
      href: u('https://www.therateupdate.com/how-much-house-can-i-afford'),
      more: [['First-time home buyer guide', u('https://www.therateupdate.com/first-time-home-buyer')]]
    },
    refi: {
      label: 'Refinance or HELOC',
      title: 'Find your best equity option',
      sub: 'Refinance vs. HELOC, keep your low rate if it pays',
      btn: 'Compare my refinance and HELOC options',
      href: u('https://heloc.therateupdate.com/find-my-options'),
      more: [['Wealth Builder: pay off your home sooner', u('https://www.therateupdate.com/wealth-builder')]]
    },
    inv: {
      label: 'Investment property',
      title: 'Run your DSCR numbers',
      sub: 'Qualify on the rent, not your tax returns',
      btn: 'Open the DSCR calculator',
      href: u('https://www.therateupdate.com/dscr-calculator'),
      more: [['DSCR loans for 1 to 8 units', u('https://www.therateupdate.com/dscr-loans')]]
    }
  };

  var CSS = '' +
    '#truStart{margin:28px auto 8px;max-width:980px;display:flex;border-radius:14px;overflow:hidden;background:#0b1d3a;box-shadow:0 10px 30px rgba(11,29,58,.25);text-align:left;font-family:inherit}' +
    '#truStart .ts-photo{flex:0 0 36%;background:#0b1d3a center top/cover no-repeat;border-right:5px solid #c9a227;min-height:420px}' +
    '#truStart .ts-body{flex:1;padding:28px 30px 22px;color:#fff}' +
    '#truStart .ts-h{font-size:40px;line-height:1;font-weight:900;letter-spacing:1px;color:#c9a227;text-align:center;margin:0}' +
    '#truStart .ts-sub{text-align:center;font-size:19px;margin:10px 0 16px;color:#fff}' +
    '#truStart .ts-sw{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:0 0 16px}' +
    '#truStart .ts-sw button{border:1px solid #3a5684;background:#12284b;color:#cfd8e6;border-radius:999px;padding:6px 14px;font-size:14px;cursor:pointer}' +
    '#truStart .ts-sw button[aria-pressed="true"]{background:#c9a227;border-color:#c9a227;color:#0b1d3a;font-weight:700}' +
    '#truStart a.ts-card{display:flex;align-items:center;gap:16px;background:#14294d;border:1px solid #2c4a7a;border-radius:12px;padding:14px 16px;margin:0 0 12px;color:#fff;text-decoration:none;transition:border-color .15s,transform .15s}' +
    '#truStart a.ts-card:hover,#truStart a.ts-card:focus{border-color:#c9a227;transform:translateY(-1px);color:#fff;text-decoration:none}' +
    '#truStart .ts-n{flex:0 0 44px;height:44px;border-radius:50%;background:#c9a227;color:#0b1d3a;font-weight:900;font-size:22px;display:flex;align-items:center;justify-content:center}' +
    '#truStart .ts-t{font-size:21px;font-weight:800;line-height:1.2}' +
    '#truStart .ts-d{font-size:15px;color:#cfd8e6;margin-top:2px}' +
    '#truStart .ts-go{margin-left:auto;flex:0 0 auto;background:#c9a227;color:#0b1d3a;font-weight:800;font-size:14px;border-radius:8px;padding:9px 12px;white-space:nowrap}' +
    '#truStart .ts-more{font-size:14px;margin:-4px 0 12px 60px}' +
    '#truStart .ts-more a{color:#c9a227;text-decoration:underline}' +
    '#truStart .ts-tag{color:#c9a227;font-weight:700;text-align:center;font-size:18px;margin:14px 0 8px}' +
    '#truStart .ts-lo{text-align:center;font-size:16px;margin:0 0 6px}' +
    '#truStart .ts-lo a{color:#fff;text-decoration:none}' +
    '#truStart .ts-legal{text-align:center;font-size:12.5px;color:#aab6c8;line-height:1.5}' +
    '@media(max-width:760px){#truStart{flex-direction:column}#truStart .ts-photo{min-height:260px;flex-basis:auto;border-right:0;border-bottom:5px solid #c9a227}' +
    '#truStart .ts-body{padding:22px 16px}#truStart .ts-h{font-size:32px}#truStart .ts-go{display:none}#truStart .ts-t{font-size:18px}#truStart .ts-more{margin-left:0}}';

  function radio(name) {
    var el = document.querySelector('#tpForm [name="' + name + '"]:checked');
    return el ? el.value : '';
  }

  function card(n, title, desc, href, go, newTab) {
    return '<a class="ts-card" href="' + href + '"' + (newTab ? ' target="_blank" rel="noopener"' : '') + '>' +
      '<span class="ts-n" aria-hidden="true">' + n + '</span>' +
      '<span><span class="ts-t">' + title + '</span><span class="ts-d" style="display:block">' + desc + '</span></span>' +
      '<span class="ts-go">' + go + ' &rarr;</span></a>';
  }

  function build(start) {
    var box = document.createElement('section');
    box.id = 'truStart';
    box.setAttribute('aria-label', 'Start here: next steps with Chris Morrow');
    box.innerHTML =
      '<div class="ts-photo" role="img" aria-label="Chris Morrow, loan officer" style="background-image:url(' + PHOTO + ')"></div>' +
      '<div class="ts-body">' +
      '<p class="ts-h">START HERE</p>' +
      '<p class="ts-sub">Buy, refinance or tap your equity. Pick your next step.</p>' +
      '<div class="ts-sw" role="group" aria-label="What are you looking for?">' +
        ['buy', 'refi', 'inv'].map(function (k) {
          return '<button type="button" data-k="' + k + '" aria-pressed="' + (k === start) + '">' + TOOLS[k].label + '</button>';
        }).join('') +
      '</div>' +
      card(1, 'Schedule a one-on-one consultation', 'Pick a time that works for you. Free, no obligation.', BOOK, 'Book a call', false) +
      card(2, 'Get started: create your account', 'Secure login, saved as you go. One application, one credit pull.', APPLY, 'Get started', true) +
      '<div id="tsStep3"></div>' +
      '<p class="ts-tag">One application. One credit pull. 30+ lenders.</p>' +
      '<p class="ts-lo">Chris Morrow &nbsp;|&nbsp; NMLS #2871828 &nbsp;|&nbsp; <a href="tel:+18447755626">844-775-5626</a></p>' +
      '<p class="ts-legal">PBT Bancorp, NMLS #257781 &nbsp;|&nbsp; Equal Housing Lender<br>524 Main St, Hazard, KY 41701</p>' +
      '</div>';
    function show(k) {
      var t = TOOLS[k];
      box.querySelector('#tsStep3').innerHTML =
        card(3, 'Review your numbers: ' + t.title.toLowerCase(), t.sub, t.href, t.btn.indexOf('calculator') > -1 ? 'Open calculator' : 'Compare options', true) +
        '<p class="ts-more">' + t.more.map(function (m) { return '<a href="' + m[1] + '">' + m[0] + '</a>'; }).join(' &nbsp;&middot;&nbsp; ') + '</p>';
      [].forEach.call(box.querySelectorAll('.ts-sw button'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-k') === k)); });
    }
    box.querySelector('.ts-sw').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-k]');
      if (b) show(b.getAttribute('data-k'));
    });
    show(start);
    return box;
  }

  function maybeShow() {
    var done = document.getElementById('tpDone');
    if (!done || done.classList.contains('hide') || document.getElementById('truStart')) return;
    var help = radio('help');
    if (help !== 'buy' && help !== 'refi') return;
    if (!document.getElementById('truStartCss')) {
      var st = document.createElement('style'); st.id = 'truStartCss'; st.textContent = CSS; document.head.appendChild(st);
    }
    var start = help === 'buy' ? 'buy' : 'refi';
    var box = build(start);
    var back = done.querySelector('a.btn');
    done.insertBefore(box, back || null);
  }

  function init() {
    var done = document.getElementById('tpDone');
    if (!done) return;
    new MutationObserver(maybeShow).observe(done, { attributes: true, attributeFilter: ['class'] });
    maybeShow();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  /* for checks: window.truPulseStartPreview('buy'|'refi'|'inv') returns the panel without the survey */
  window.truPulseStartPreview = function (k) {
    if (!document.getElementById('truStartCss')) { var st = document.createElement('style'); st.id = 'truStartCss'; st.textContent = CSS; document.head.appendChild(st); }
    return build(TOOLS[k] ? k : 'buy');
  };
})();
