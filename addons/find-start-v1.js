/* TRU FIND + START v1 (Dec 13, 2026) - Dan: "a site that if someone knows what they are looking for they can find it very
   easily, and also for those that don't have any idea and are coming just to see how to start with any of these funnels."
   1) Search: a "Search" button in the header on every page + a search bar in the homepage hero. Instant results as you
      type from a built-in index of every program, calculator, guide and top article (plus every menu link), with
      everyday words understood (refi, home equity, veteran, airbnb, self-employed, 62+...). Press Enter = top result.
   2) "Not sure where to start?" guide (in the same panel, and linked under the homepage choices): pick a goal
      (buy / own / invest / just exploring), then a situation, and it opens the right starting page.
   PostHog: site_search (query, results, clicked) and start_guide (goal, choice); links carry data-tru-cta find-* / start-*.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truFind) return; window.__truFind = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  function track(e, p) { try { if (window.posthog) posthog.capture(e, p); } catch (x) {} }

  // title | url | type | extra words people use
  var IDX = [
    ['Home Buyer Guide: Start Here', '/home-buyers', 'Buying', 'buy purchase buyer start new home house'],
    ['First-Time Home Buyer Loans & Programs', '/first-time-home-buyer', 'Buying', 'first time first-time ftb ftHB starter beginner program'],
    ['Get Pre-Approved Online', '/get-pre-approved', 'Buying', 'preapproval pre approved preapproved prequalify pre-qualify letter approval'],
    ['How Much House Can I Afford? (calculator)', '/how-much-house-can-i-afford', 'Calculator', 'afford affordability budget income salary price calculator'],
    ['Mortgage Payment Calculator', '/mortgage-payment-calculator', 'Calculator', 'payment monthly piti calculator estimate taxes insurance pmi'],
    ["Today's Mortgage Rates", '/todays-rates', 'Rates', 'rates rate today current interest mortgage rates 30 year 15 year'],
    ['Down Payment Assistance Programs', '/down-payment-assistance', 'Buying', 'down payment assistance dpa grant help closing cost help'],
    ['Down Payment Strategies', '/down-payment-strategies', 'Buying', 'down payment save gift low down 3% 5% 20%'],
    ['Gift Letters & Bank Statements', '/down-payment-gift-and-bank-statements', 'Buying', 'gift letter bank statements large deposit family money'],
    ['Changing Jobs While Buying a House', '/changing-jobs-while-buying-a-house', 'Buying', 'job change new job employment work history'],
    ['Credit Score Needed to Buy a House', '/mortgage-basics/credit', 'Buying', 'credit score fico minimum 580 620 640 bad credit'],
    ['How to Raise Your Credit Score', '/credit-score-to-buy-a-house', 'Buying', 'credit improve raise fix repair score'],
    ['Rent vs Buy Calculator', '/rent-vs-buy-a-home', 'Calculator', 'rent renting vs buy calculator compare'],
    ['Buy Before You Sell', '/buy-before-you-sell', 'Buying', 'buy before sell move up next home contingent bridge'],
    ['All Loan Programs', '/loan-programs', 'Programs', 'loan programs types options compare'],
    ['FHA Loans: 3.5% Down', '/loan-programs/fha-loans', 'Programs', 'fha 3.5 low down mip limits'],
    ['VA Home Loans: Zero Down', '/loan-programs/va-loans', 'Programs', 'va veteran veterans military service member zero down funding fee'],
    ['Conventional Loans: 3% Down', '/loan-programs/conventional-loans', 'Programs', 'conventional fannie freddie 3% down pmi'],
    ['USDA Loans: Zero Down (rural)', '/loan-programs/usda-loans', 'Programs', 'usda rural zero down'],
    ['Homeowner Guide: Start Here', '/homeowners', 'Homeowners', 'homeowner own owner refinance equity start'],
    ['Wealth Builder (#1 program): Pay Off Your Home Faster', '/wealth-builder', 'Homeowners', 'wealth builder first lien heloc all in one pay off faster velocity banking'],
    ['Lower My Rate or Switch to a Fixed Rate', '/refinance-rates#tru-rt', 'Homeowners', 'refinance refi lower rate payment rate and term fixed arm switch'],
    ['Refinance Rates', '/refinance-rates', 'Rates', 'refinance refi rates today'],
    ['Should I Refinance? (break-even calculator)', '/mortgage-basics/refinance', 'Calculator', 'should i refinance break even breakeven worth it refi'],
    ['Cash-Out Refinance (calculator)', '/cash-out-refinance', 'Homeowners', 'cash out cashout equity take cash refinance debt consolidation'],
    ['HELOC & Home Equity Options', '/heloc', 'Homeowners', 'heloc home equity line credit loan second mortgage borrow equity'],
    ['5-Day HELOC', '/5-day-heloc', 'Homeowners', '5 day five day fast heloc quick cash'],
    ['HELOC Express (fastest)', '/heloc#express', 'Homeowners', 'heloc express fast quick'],
    ['Fixed-Rate Home Equity Loan', '/heloc#fixed', 'Homeowners', 'home equity loan fixed lump sum'],
    ['Renovation HELOC', '/heloc#reno', 'Homeowners', 'renovation remodel repair improvement'],
    ['Land Loans', '/heloc#land', 'Programs', 'land lot vacant acreage'],
    ['New Construction Line', '/heloc#newc', 'Programs', 'new construction build building custom home'],
    ['FHA Streamline Refinance (calculator)', '/fha-streamline-calculator', 'Calculator', 'fha streamline refinance refi'],
    ['Rate Watch: Free Rate Alerts', '/rate-watch', 'Homeowners', 'rate watch alert notify track monitor'],
    ['Reverse Mortgage (62+)', '/reverse-mortgage', 'Homeowners', 'reverse mortgage hecm senior seniors 62 retirement retire'],
    ['Reverse Mortgage Calculator', '/reverse-mortgage-calculator', 'Calculator', 'reverse mortgage calculator hecm how much 62'],
    ['Investor Guide: Start Here', '/investors', 'Investors', 'investor investing invest rental real estate'],
    ['DSCR Loans (1-8 units)', '/dscr-loans', 'Investors', 'dscr debt service coverage rental investor no income'],
    ['DSCR Calculator', '/dscr-calculator', 'Calculator', 'dscr calculator rent qualify ratio'],
    ['DSCR Cash-Out Refinance (BRRRR)', '/dscr-cash-out-refinance', 'Investors', 'dscr cash out brrrr refinance rental'],
    ['5-8 Unit DSCR Loans', '/dscr-5-8-units', 'Investors', '5 unit 6 unit 8 unit multifamily apartment 5-8'],
    ['Airbnb & Short-Term Rental DSCR', '/blog/can-you-get-a-dscr-loan-on-an-airbnb-or-short-term-rental', 'Investors', 'airbnb vrbo short term str vacation rental'],
    ['Investment Property Loans', '/investment-property-loans', 'Investors', 'investment property rental second home'],
    ['Investment Property HELOC', '/heloc#invest', 'Investors', 'investment heloc rental equity'],
    ['Bank Statement Loans', '/bank-statement-loans', 'Investors', 'bank statement self employed self-employed 1099 business owner no tax returns'],
    ['No Income Verification Mortgage', '/no-income-documentation-mortgage', 'Programs', 'no income no doc stated income no tax returns verification'],
    ['Free Loan Estimate Review (TRU Test)', '/loan-estimate-review', 'Tools', 'loan estimate le review tru test check fees second opinion'],
    ['Compare Loan Estimates', '/compare-loan-estimates', 'Tools', 'compare loan estimates offers lenders'],
    ['Are My Closing Costs Too High?', '/blog/are-my-closing-costs-too-high-how-to-tell', 'Article', 'closing costs fees too high'],
    ['No Closing Cost Mortgage', '/no-closing-cost-mortgage', 'Programs', 'no closing cost lender credit'],
    ['All Calculators & Tools', '/mortgage-calculators', 'Tools', 'calculators tools calculator'],
    ['Mortgage Basics', '/mortgage-basics', 'Learn', 'learn basics how mortgages work education'],
    ["Dan's Mortgage Videos", '/mortgage-rate-videos', 'Learn', 'videos video youtube watch dan show'],
    ['Blog & Daily Updates', '/blog', 'Learn', 'blog news daily update market'],
    ['Book a Free One-on-One', '/book-a-call', 'Contact', 'book call consultation talk someone appointment schedule meeting speak human person loan officer help'],
    ['Apply Now', '/apply-now', 'Contact', 'apply application start loan'],
    ['DIY Mortgage (self-serve)', '/diy-mortgage', 'Programs', 'diy self serve do it yourself online'],
    ['Contact Us', '/contact', 'Contact', 'contact phone email address'],
    ['About Dan Frio', '/loan-officer/dan-frio', 'Contact', 'dan frio about loan officer nmls bio'],
    ['Realtor Referral Network', '/realtor-referral-network', 'Partners', 'realtor agent referral partner']
  ];
  var SYN = { refi: 'refinance', refis: 'refinance', heloc: 'heloc', equity: 'equity', vet: 'veteran', vets: 'veteran', military: 'veteran', selfemployed: 'self employed', airbnb: 'airbnb', str: 'short term', senior: 'senior', seniors: 'senior', retired: 'retirement', fico: 'credit', preapproval: 'preapproval', 'pre-approval': 'preapproval', prequal: 'prequalify', calc: 'calculator', calculators: 'calculator', rates: 'rate', loans: 'loan', mortgages: 'mortgage', homes: 'home', houses: 'house' };
  var STOP = { a: 1, an: 1, the: 1, i: 1, my: 1, me: 1, to: 1, for: 1, of: 1, and: 1, or: 1, how: 1, do: 1, can: 1, is: 1, what: 1, get: 1, on: 1, in: 1, with: 1, want: 1, need: 1 };

  function mergeMenu() {
    var have = {}; IDX.forEach(function (r) { have[r[1].split('?')[0]] = 1; });
    [].forEach.call(document.querySelectorAll('li.dropdown.nav-item .dropdown-menu a[href]'), function (a) {
      var h = a.getAttribute('href'); if (!h || !/^\//.test(h)) return;
      var k = h.split('?')[0]; if (have[k]) return; have[k] = 1;
      IDX.push([a.textContent.replace(/\s+/g, ' ').trim(), h, 'Page', '']);
    });
  }
  function norm(s) { return (s || '').toLowerCase().replace(/[^a-z0-9%+.\- ]/g, ' '); }
  function search(q) {
    var toks = norm(q).split(/\s+/).filter(function (t) { return t && !STOP[t]; }).map(function (t) { return SYN[t] || t; });
    if (!toks.length) return [];
    return IDX.map(function (r) {
      var title = norm(r[0]), all = title + ' ' + norm(r[3]) + ' ' + norm(r[1]).replace(/[\/#-]/g, ' '), s = 0, hit = 0;
      toks.forEach(function (t) {
        var tt = t.split(' ');
        var ok = tt.every(function (w) { return all.indexOf(w) > -1; });
        if (ok) { hit++; s += 2; if (title.indexOf(t) > -1) s += 3; if (new RegExp('(^| )' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).test(title)) s += 2; }
      });
      if (hit < Math.min(toks.length, 2) && !(toks.length === 1 && hit === 1)) s = 0;
      if (s > 0 && /start here/i.test(r[0])) s += 0.5;
      return { r: r, s: s };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s; }).slice(0, 8).map(function (x) { return x.r; });
  }

  var GUIDE = {
    buy: { q: 'Where are you in buying?', o: [
      ['This is my first home', 'Programs, low down payment and how it works', '/first-time-home-buyer'],
      ['I want to know what I can afford', 'Run your numbers in 1 minute', '/how-much-house-can-i-afford'],
      ['I am ready to get pre-approved', 'One application, 30+ lenders', '/get-pre-approved'],
      ['I am moving up to my next home', 'Buy before you sell, step-by-step guide', '/home-buyers']] },
    own: { q: 'What would you like to do?', o: [
      ['Pay my home off faster', 'The Wealth Builder, our #1 program', '/wealth-builder'],
      ['Lower my rate or payment', 'Rate-and-term refinance or switch to fixed', '/refinance-rates#tru-rt'],
      ['Get cash from my equity', 'HELOCs, home equity loans, cash-out', '/heloc'],
      ['I am 62 or older', 'Reverse mortgage: no monthly payment', '/reverse-mortgage'],
      ['Just watch rates for me', 'Free alert when your rate is available', '/rate-watch']] },
    inv: { q: 'What kind of deal?', o: [
      ['Buy a rental (1-8 units)', 'Qualify on the rent, not your tax returns', '/dscr-loans'],
      ['See if my rental qualifies', 'DSCR calculator, 1 minute', '/dscr-calculator'],
      ['Airbnb or short-term rental', 'How STR income qualifies', '/blog/can-you-get-a-dscr-loan-on-an-airbnb-or-short-term-rental'],
      ['Pull cash out of a rental', 'DSCR cash-out refinance', '/dscr-cash-out-refinance'],
      ['I am self-employed', 'Bank statement loans, no tax returns', '/bank-statement-loans']] },
    look: { q: 'Where would you like to start?', o: [
      ["See today's rates", 'National averages, updated daily', '/todays-rates'],
      ['Learn the basics', 'How mortgages work, in plain English', '/mortgage-basics'],
      ["Watch Dan's videos", 'Short explainers and the daily show', '/mortgage-rate-videos'],
      ['Talk to a person', 'Free one-on-one, no obligation', '/book-a-call']] }
  };
  var GOALS = [['buy', 'Buy a home', 'First home or next home'], ['own', 'I own a home', 'Refinance, equity, pay off faster'], ['inv', 'Invest in real estate', 'Rentals, DSCR, 1-8 units'], ['look', 'Just looking', 'Rates, basics, videos']];

  var css = '#tru-find-ov{position:fixed;inset:0;z-index:100000;background:rgba(8,24,44,.62);display:none;align-items:flex-start;justify-content:center;padding:6vh 12px 12px;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif}' +
    '#tru-find-ov.on{display:flex}#tru-find-ov *{box-sizing:border-box;font-family:inherit!important}' +
    '#tru-find{width:100%;max-width:680px;max-height:88vh;overflow:auto;background:#fff;border-radius:16px;box-shadow:0 20px 50px rgba(0,0,0,.3);padding:18px 18px 16px;color:#13233a}' +
    '#tru-find .top{display:flex;gap:8px;align-items:center}#tru-find .x{border:0;background:#eef2f7;color:#103860;font-size:22px;width:40px;height:40px;border-radius:10px;cursor:pointer;flex:none}' +
    '.tru-fi{flex:1;display:flex;align-items:center;gap:8px;border:2px solid #D4A24A;border-radius:12px;padding:0 12px;background:#fffdf7}' +
    '.tru-fi input{flex:1;border:0!important;outline:0!important;background:transparent!important;font-size:17px!important;padding:12px 0!important;color:#13233a!important;box-shadow:none!important;min-width:0}' +
    '.tru-fi svg{flex:none}#tru-find .chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 4px}#tru-find .chips button{border:1px solid #cfd8e3;background:#f6f8fb;color:#103860;border-radius:999px;padding:6px 12px;font-size:13.5px;font-weight:700;cursor:pointer}' +
    '.tru-fres{list-style:none;margin:8px 0 0;padding:0}.tru-fres li a{display:flex;justify-content:space-between;gap:10px;align-items:center;padding:11px 12px;border-radius:10px;text-decoration:none!important;color:#103860!important;font-weight:700;font-size:15.5px}' +
    '.tru-fres li a:hover,.tru-fres li a.sel{background:#eef3fa}.tru-fres li a span{font-size:11.5px;font-weight:800;letter-spacing:.06em;color:#13804a;text-transform:uppercase;flex:none}' +
    '.tru-fnone{padding:10px 12px;color:#4a5a70;font-size:14.5px}.tru-fnone a{color:#103860;font-weight:800}' +
    '#tru-find .gd{margin-top:14px;border-top:1px solid #e3e9f0;padding-top:14px}#tru-find .gd h3{font-size:18px!important;font-weight:900!important;color:#103860!important;margin:0 0 4px!important}' +
    '#tru-find .gd p.s{font-size:14px;color:#4a5a70;margin:0 0 10px}#tru-find .gg{display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '#tru-find .gg button,#tru-find .gg a{display:block;text-align:left;border:1px solid #dde3ea;background:#fff;border-radius:12px;padding:11px 12px;cursor:pointer;text-decoration:none!important;color:#103860!important;font-weight:800;font-size:15px;line-height:1.25}' +
    '#tru-find .gg button small,#tru-find .gg a small{display:block;font-weight:600;font-size:12.5px;color:#4a5a70;margin-top:3px}#tru-find .gg button:hover,#tru-find .gg a:hover{border-color:#D4A24A;background:#fffaf0}' +
    '#tru-find .bk{background:none;border:0;color:#4a5a70;font-size:13.5px;font-weight:700;cursor:pointer;padding:8px 0 0}#tru-find .alt{font-size:13.5px;color:#4a5a70;margin:10px 0 0}#tru-find .alt a{color:#103860;font-weight:800}' +
    '.tru-fbtn{display:inline-flex;align-items:center;gap:6px;border:1px solid #103860;background:#fff;color:#103860;border-radius:999px;padding:5px 12px;font:700 13px/1.2 Roboto,Arial,sans-serif;cursor:pointer;margin-right:8px;white-space:nowrap}' +
    '.tru-fbtn:hover{background:#103860;color:#fff}.tru-fbtn:hover svg{stroke:#fff}' +
    '#tru-hsearch{display:block;width:100%;max-width:600px;margin:8px auto 2px;position:relative;align-self:center}#tru-hsearch .tru-fi{display:flex;width:100%;background:#fff;cursor:text;box-shadow:0 4px 14px rgba(0,0,0,.18)}#tru-hsearch .tru-fi input{font-size:16px!important;padding:9px 0!important;cursor:text}' +
    '#tru-hsearch .hint{font-size:13px;color:#e6edf6;margin:6px 0 0;text-align:center}#tru-hsearch .hint a{color:#D4A24A;font-weight:800;text-decoration:underline}' +
    '#tru-nsure{text-align:center;margin:12px 0 0;font-size:15px;font-weight:700;color:#103860}#tru-nsure a{color:#103860;text-decoration:underline;cursor:pointer}' +
    '#tru-fmob{display:none}@media(max-width:991px){#tru-fmob{display:flex;position:fixed;right:12px;top:auto;bottom:86px;z-index:9997;width:48px;height:48px;border-radius:50%;background:#103860;border:2px solid #D4A24A;align-items:center;justify-content:center;box-shadow:0 6px 16px rgba(0,0,0,.25);cursor:pointer}}' +
    '@media(max-width:560px){#tru-find .gg{grid-template-columns:1fr}#tru-find{padding:14px 12px}#tru-find-ov{padding-top:3vh}}';
  var ICON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#103860" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';

  var ov, inp, res, gd, sel = -1, cur = [], lastQ = '', tq;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function build() {
    if (ov) return;
    if (!document.getElementById('tru-find-css0')) { var st = document.createElement('style'); st.id = 'tru-find-css0'; st.textContent = css; document.head.appendChild(st); }
    ov = document.createElement('div'); ov.id = 'tru-find-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Search the site');
    ov.innerHTML = '<div id="tru-find"><div class="top"><label class="tru-fi">' + ICON + '<input type="search" placeholder="What are you looking for? e.g. FHA, HELOC, DSCR, rates" aria-label="Search the site" autocomplete="off"></label><button class="x" aria-label="Close">&times;</button></div>' +
      '<div class="chips">' + ['Rates', 'Pre-approval', 'FHA', 'VA', 'HELOC', 'Refinance', 'DSCR', 'Reverse mortgage', 'Calculators'].map(function (c) { return '<button type="button">' + c + '</button>'; }).join('') + '</div>' +
      '<ul class="tru-fres"></ul><div class="gd"></div></div>';
    document.body.appendChild(ov);
    inp = ov.querySelector('input'); res = ov.querySelector('.tru-fres'); gd = ov.querySelector('.gd');
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('.x').addEventListener('click', close);
    [].forEach.call(ov.querySelectorAll('.chips button'), function (b) { b.addEventListener('click', function () { inp.value = b.textContent; run(); inp.focus(); }); });
    inp.addEventListener('input', run);
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, cur.length - 1); paintSel(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); paintSel(); e.preventDefault(); }
      else if (e.key === 'Enter') { var r = cur[sel > -1 ? sel : 0]; if (r) go(r, 'enter'); e.preventDefault(); }
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('on')) close(); });
    guide();
  }
  function paintSel() { [].forEach.call(res.querySelectorAll('a'), function (a, i) { a.classList.toggle('sel', i === sel); }); }
  function go(r, how) { track('site_search', { query: inp.value, results: cur.length, clicked: r[1], how: how, page: P }); location.href = r[1]; }
  function run() {
    var q = inp.value.trim(); cur = q ? search(q) : []; sel = -1;
    if (!q) { res.innerHTML = ''; gd.style.display = ''; return; }
    gd.style.display = 'none';
    res.innerHTML = cur.length ? cur.map(function (r, i) { return '<li><a href="' + esc(r[1]) + '" data-i="' + i + '" data-tru-cta="find-result">' + esc(r[0]) + '<span>' + esc(r[2]) + '</span></a></li>'; }).join('') :
      '<li class="tru-fnone">No exact match for "' + esc(q) + '". Try a simpler word, <a href="/book-a-call" data-tru-cta="find-none-book">ask us on a free call</a>, or call <a href="tel:+18447755626">(844) 775-5626</a>.</li>';
    [].forEach.call(res.querySelectorAll('a[data-i]'), function (a) { a.addEventListener('click', function (e) { e.preventDefault(); go(cur[+a.getAttribute('data-i')], 'click'); }); });
    clearTimeout(tq); tq = setTimeout(function () { if (q !== lastQ) { lastQ = q; track('site_search', { query: q, results: cur.length, page: P }); } }, 1200);
  }
  function guide(goal) {
    if (!goal) {
      gd.innerHTML = '<h3>Not sure where to start?</h3><p class="s">Pick the one that fits. We will take you to the right first step.</p><div class="gg">' +
        GOALS.map(function (g) { return '<button type="button" data-g="' + g[0] + '" data-tru-cta="start-goal-' + g[0] + '">' + g[1] + '<small>' + g[2] + '</small></button>'; }).join('') + '</div>';
      [].forEach.call(gd.querySelectorAll('button[data-g]'), function (b) { b.addEventListener('click', function () { guide(b.getAttribute('data-g')); }); });
      return;
    }
    var G = GUIDE[goal];
    gd.innerHTML = '<h3>' + G.q + '</h3><div class="gg">' + G.o.map(function (o, i) { return '<a href="' + esc(o[2]) + '" data-o="' + i + '" data-tru-cta="start-' + goal + '-' + i + '">' + o[0] + '<small>' + o[1] + '</small></a>'; }).join('') + '</div>' +
      '<p class="alt">Rather talk it through? <a href="/book-a-call" data-tru-cta="start-' + goal + '-book">Book a free one-on-one</a> or call <a href="tel:+18447755626">(844) 775-5626</a>.</p><button type="button" class="bk">&larr; Back</button>';
    gd.querySelector('.bk').addEventListener('click', function () { guide(); });
    [].forEach.call(gd.querySelectorAll('a[data-o]'), function (a) { a.addEventListener('click', function () { track('start_guide', { goal: goal, choice: a.getAttribute('href'), page: P }); }); });
  }
  function open(mode, q) {
    build(); mergeMenu(); ov.classList.add('on'); document.documentElement.style.overflow = 'hidden';
    inp.value = q || ''; run(); guide();
    if (mode === 'guide') { setTimeout(function () { gd.scrollIntoView({ block: 'start' }); }, 30); }
    else setTimeout(function () { inp.focus(); }, 30);
    track('site_search_opened', { mode: mode || 'search', page: P });
  }
  function close() { ov.classList.remove('on'); document.documentElement.style.overflow = ''; }
  window.truFind = open;

  function headerBtn() {
    if (document.getElementById('tru-fhead')) return true;
    var bk = [].slice.call(document.querySelectorAll('a')).filter(function (a) { return /^\s*Book a free call\s*$/i.test(a.textContent) && a.offsetParent && !a.closest('#tru-fbar,#tru-cnext'); })[0];
    if (!bk) return false;
    if (!document.getElementById('tru-find-css0')) { var s0 = document.createElement('style'); s0.id = 'tru-find-css0'; s0.textContent = css; document.head.appendChild(s0); }
    var b = document.createElement('button'); b.type = 'button'; b.id = 'tru-fhead'; b.className = 'tru-fbtn'; b.innerHTML = ICON + 'Search'; b.setAttribute('data-tru-cta', 'find-open-header');
    b.addEventListener('click', function () { open('search'); });
    bk.parentNode.insertBefore(b, bk);
    var m = document.createElement('button'); m.type = 'button'; m.id = 'tru-fmob'; m.setAttribute('aria-label', 'Search the site'); m.setAttribute('data-tru-cta', 'find-open-mobile');
    m.innerHTML = ICON.replace('#103860', '#fff');
    m.addEventListener('click', function () { open('search'); }); document.body.appendChild(m);
    return true;
  }
  function homeBar() {
    if (P !== '/' || document.getElementById('tru-hsearch')) return true;
    var sub = document.getElementById('tru-hero-sub'), doors = document.getElementById('tru-doors');
    if (!sub || !doors) return false;
    var w = document.createElement('div'); w.id = 'tru-hsearch';
    w.innerHTML = '<label class="tru-fi">' + ICON + '<input type="search" placeholder="Search: FHA, HELOC, DSCR, rates, pre-approval..." aria-label="Search the site" autocomplete="off" readonly></label>';
    sub.parentNode.insertBefore(w, sub.nextSibling);
    var i = w.querySelector('input'), fi = w.querySelector('.tru-fi');
    function o(e) { if (e) e.preventDefault(); open('search'); }
    fi.addEventListener('click', o); i.addEventListener('focus', function () { i.blur(); o(); });
    var ns = document.createElement('p'); ns.id = 'tru-nsure';
    ns.innerHTML = 'Not sure where to start? <a data-tru-cta="find-open-guide-home">Answer 2 quick questions &rarr;</a>';
    ns.querySelector('a').addEventListener('click', function () { open('guide'); });
    doors.appendChild(ns);
    return true;
  }
  var n = 0;
  (function poll() {
    var a = false, b = false;
    try { a = headerBtn(); } catch (e) { a = true; }
    try { b = homeBar(); } catch (e) { b = true; }
    if ((!a || !b) && ++n < 30) setTimeout(poll, 400);
  })();
})();
