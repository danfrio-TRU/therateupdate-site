/* TRU WB DOC v1 (Dec 23, 2026) - /wealth-builder-documentary only: a video "watch page" for the 17-minute Wealth Builder
   documentary (Vimeo 1250074903, embed limited to therateupdate.com). Search Console reported all 41 site videos as
   "Video isn't on a watch page"; the YouTube ones already show in Google through YouTube, but this documentary lives only
   on Vimeo/the site, so it needs a page where the video is the main content to appear in Google video results.
   Layout: H1 -> the player (first thing on the page) -> chapter buttons (seek the player; ?t=N deep links for Google key
   moments) -> next steps (Run my numbers / Book a call / Apply) -> written summary of what the video covers -> disclosures.
   Schema: VideoObject with Clip key moments + BreadcrumbList. The copied LenderHomePage page body (from /free-consultation,
   itself copied from /no-closing-cost-mortgage) is REMOVED, not hidden, so Google doesn't index duplicate text.
   No full transcript on purpose for now: the video names a partner; summary written without names.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truWbDoc) return;
  if ((location.pathname || '/').replace(/\/+$/, '') !== '/wealth-builder-documentary') return;
  window.__truWbDoc = true;

  var VID = '1250074903', H = '4f182003bd';
  var PAGE = 'https://www.therateupdate.com/wealth-builder-documentary';
  var THUMB = 'https://d2vfmc14ehtaht.cloudfront.net/1a8007e60e0d27a133/0cc157c848b85e1675290234f914058032638e12.jpg';
  var BOOK = 'https://go.oncehub.com/pbtb-wealth-builder?utm_source=therateupdate&utm_medium=website&utm_campaign=wealth-builder&utm_content=wealth-builder-documentary';
  var TITLE = 'Wealth Builder Mortgage Documentary: Can a First-Lien HELOC Pay Off Your Home in 9 Years?';
  var CH = [
    [0, 'The pitch: snake oil or smart math?'],
    [62, 'The napkin: $200K mortgage, $100K income'],
    [126, 'What a first-lien HELOC is'],
    [189, 'Who qualifies'],
    [252, 'The payoff math, step by step'],
    [317, 'How the sweep works'],
    [396, 'Three more households'],
    [432, 'Wealth Builder vs. paying extra'],
    [537, 'What if rates go up?'],
    [585, 'What if you lose your job?'],
    [631, 'vs. a 15-year loan and biweekly payments'],
    [687, 'Who it fits, who should skip it, and the fees'],
    [736, 'Two neighbors, same loan'],
    [865, 'The 5 questions people ask most'],
    [971, 'How to get one']
  ];
  var DUR = 1052; // 17:32

  function mmss(s) { return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2); }
  var t0 = parseInt((location.search.match(/[?&]t=(\d+)/) || [])[1] || '0', 10) || 0;
  var SRC = 'https://player.vimeo.com/video/' + VID + '?h=' + H + '&title=0&byline=0&portrait=0&dnt=1' + (t0 ? '#t=' + t0 + 's' : '');

  var css = [
    'section.is-section,#tru-p4-end,.section-banner-inner{display:none!important}',
    '#tru-wd{font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;color:#13233a;background:#fff}',
    '#tru-wd *{box-sizing:border-box}',
    '#tru-wd .w{max-width:1000px;margin:0 auto;padding:0 18px}',
    '#tru-wd .crumb{font-size:13px;color:#5a6b80;padding:18px 0 6px}#tru-wd .crumb a{color:#0f2a4a;text-decoration:none}',
    '#tru-wd .eye{display:inline-block;background:#c8102e;color:#fff;font-size:12px;font-weight:800;letter-spacing:.08em;padding:6px 10px;border-radius:4px}',
    '#tru-wd h1{font-size:34px!important;line-height:1.2!important;font-weight:900!important;color:#0f2a4a!important;margin:12px 0 10px!important}',
    '#tru-wd .lead{font-size:18px;line-height:1.55;color:#33465e;margin:0 0 18px}',
    '#tru-wd .pl{position:relative;aspect-ratio:16/9;background:#06192d;border-radius:12px;overflow:hidden;box-shadow:0 8px 24px rgba(15,42,74,.18)}',
    '#tru-wd .pl iframe{position:absolute;inset:0;width:100%;height:100%;border:0}',
    '#tru-wd .meta{font-size:13px;color:#5a6b80;margin:10px 0 0}',
    '#tru-wd h2{font-size:24px!important;font-weight:800!important;color:#0f2a4a!important;margin:34px 0 12px!important}',
    '#tru-wd .chs{display:flex;flex-wrap:wrap;gap:8px}',
    '#tru-wd .chs a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:9px 13px;border:1px solid #d6deea;border-radius:999px;font-size:14px;color:#13233a;text-decoration:none;background:#fff}',
    '#tru-wd .chs a b{color:#b07d14}',
    '#tru-wd .chs a:hover{border-color:#0f2a4a}',
    '#tru-wd .go{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-top:6px}',
    '#tru-wd .go a{display:flex;flex-direction:column;gap:6px;padding:20px;border-radius:12px;text-decoration:none!important}',
    '#tru-wd .go a b{font-size:19px}#tru-wd .go a span{font-size:14px;line-height:1.45}',
    '#tru-wd .go .r{background:#e0b445;color:#0f2a4a}#tru-wd .go .k{background:#0f2a4a;color:#fff}#tru-wd .go .a{background:#13804a;color:#fff}',
    '#tru-wd p,#tru-wd li{font-size:16.5px;line-height:1.65;color:#26384f}',
    '#tru-wd ul{padding-left:20px}',
    '#tru-wd .tbl{width:100%;border-collapse:collapse;margin:8px 0 4px;font-size:15px}',
    '#tru-wd .tbl th,#tru-wd .tbl td{border-bottom:1px solid #e2e7ee;padding:9px 8px;text-align:left}',
    '#tru-wd .tbl th{background:#f4f7fb;color:#0f2a4a}',
    '#tru-wd .scroll{overflow-x:auto}',
    '#tru-wd .note{background:#fff8e6;border:1px solid #f0d99a;border-radius:10px;padding:14px 16px;font-size:15px}',
    '#tru-wd .disc{font-size:12.5px;line-height:1.6;color:#5a6b80;border-top:1px solid #e2e7ee;padding:18px 0 34px;margin-top:30px}',
    '@media(max-width:600px){#tru-wd h1{font-size:26px!important}#tru-wd .lead{font-size:16px}}'
  ].join('');

  var chips = CH.map(function (c) {
    return '<a href="?t=' + c[0] + '" data-t="' + c[0] + '" data-tru-cta="wd-chapter"><b>' + mmss(c[0]) + '</b>' + c[1] + '</a>';
  }).join('');

  var HTML =
    '<div class="w">' +
    '<nav class="crumb" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/wealth-builder">Wealth Builder</a> › Documentary</nav>' +
    '<span class="eye">DOCUMENTARY · 17 MIN</span>' +
    '<h1>' + TITLE + '</h1>' +
    '<p class="lead">Mortgage advisor Dan Frio puts the "pay off your house in under 10 years" pitch to the test with real numbers: how the Wealth Builder (a first-lien HELOC) works, the math on a $200,000 mortgage, the risks, and who should skip it.</p>' +
    '<div class="pl"><iframe src="' + SRC + '" title="Wealth Builder Mortgage Documentary with Dan Frio" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe></div>' +
    '<p class="meta">17:32 · Published December 6, 2026 · Dan Frio, Mortgage Advisor, NMLS #246527 · Numbers in the video are illustrations using rates at the time it was made.</p>' +

    '<h2>Jump to a Chapter</h2><div class="chs">' + chips + '</div>' +

    '<h2>Your Next Step</h2><div class="go">' +
    '<a class="r" href="/wealth-builder#wb3-run" data-tru-cta="wd-run"><b>Run my numbers →</b><span>The free payoff calculator. 30 seconds, no credit pull.</span></a>' +
    '<a class="k" href="' + BOOK + '" data-tru-cta="wd-book"><b>Book a free call →</b><span>Bring your numbers. See if the Wealth Builder beats your current loan.</span></a>' +
    '<a class="a" href="/apply-now" data-tru-cta="wd-apply"><b>Apply now →</b><span>One application, one credit pull, 30+ lenders compared.</span></a>' +
    '</div>' +

    '<h2>What the Documentary Covers</h2>' +
    '<p>The ads say you can pay off your house in under 10 years. After 38 years in mortgages, Dan ran the numbers himself on a family with a <b>$200,000 mortgage</b> on a home worth about $250,000, about <b>$100,000 a year</b> in income (roughly $6,600 a month take-home) and about $4,100 a month in living costs. That leaves <b>$2,500 a month</b> of surplus.</p>' +
    '<h3>How a first-lien HELOC works</h3>' +
    '<p>The Wealth Builder is a home equity line of credit in <b>first position</b>: it replaces your mortgage instead of sitting behind it, and it works like a checking account with a debit card and online banking. Your paycheck is deposited straight into it, which lowers the balance the day it lands. Interest is figured on the <b>average daily balance</b>, and your bills come out of the same line through the month. Whatever is left over stays applied to principal, and the money you have paid in can be drawn back out if something happens.</p>' +
    '<h3>The math in the video</h3>' +
    '<div class="scroll"><table class="tbl"><thead><tr><th>Same $200,000 balance, same $2,500 a month</th><th>Payoff</th><th>Interest</th></tr></thead><tbody>' +
    '<tr><td>Wealth Builder (first-lien HELOC, 6.91% example rate)</td><td>about 8.9 years</td><td>about $66,000</td></tr>' +
    '<tr><td>15-year fixed, extra paid to principal (6.86% example)</td><td>about 9 years</td><td>about $68,000</td></tr>' +
    '<tr><td>30-year fixed, extra paid to principal (7.46%)</td><td>about 9.2 years</td><td>about $77,000</td></tr>' +
    '<tr><td>30-year fixed, minimum payment only (7.5%)</td><td>30 years</td><td>about $300,000</td></tr>' +
    '</tbody></table></div>' +
    '<p>The takeaway in the video: <b>your monthly surplus decides your payoff date, not the product.</b> The first-lien HELOC adds a small edge on interest and a big edge on flexibility, because your money is never locked up in the house. At $4,000 a month of surplus the example pays off in about 4.9 years; at $2,000 it is about 12.3 years; at $1,000 the payment does not even cover the interest.</p>' +
    '<h3>The risks, stress-tested</h3>' +
    '<ul><li><b>Rates can rise.</b> The rate is variable (30-day average SOFR plus a margin) and can change monthly. If rates rose two points in year two, the example stretches to about 9.5 years and about $85,000 in interest.</li>' +
    '<li><b>Life happens.</b> Living off the line for six months after a job loss pushes the example to about 11 years and roughly $23,000 more interest, without needing a credit card or a new loan.</li>' +
    '<li><b>Spending the available credit.</b> The video follows two neighbors with the same loan. One kept the plan and paid off in under nine years; the other spent the open credit, and when the line started stepping down after year 10 his payment jumped.</li></ul>' +
    '<h3>Who it fits, and who should skip it</h3>' +
    '<p><b>Best for:</b> steady income, real money left over every month, and the discipline to stick with a plan. <b>Skip it if:</b> your surplus is small or unsteady, you see available credit as spending money, or you need a fixed payment to sleep at night.</p>' +
    '<p><b>Requirements and costs covered in the video:</b> 700+ credit score, reserves of 10–15% of the line, a first draw of at least $150,000, qualification as if the full line were a 30-year loan, an underwriting fee plus broker and third-party fees, an annual fee, an early payoff fee if you pay back more than half of the first draw in the first six months, no escrow, and a credit limit that steps down each month after year 10.</p>' +
    '<p class="note"><b>Where it is available:</b> not available in Illinois, New York or Hawaii; in Texas, second homes and investment properties only. Illinois homeowners: <a href="' + BOOK + '" data-tru-cta="wd-book-il">book a call</a> and Dan will show you how to get a similar result with a regular mortgage, an extra principal plan and Rate Watch alerts.</p>' +

    '<h2>Learn More</h2><ul>' +
    '<li><a href="/wealth-builder">The Wealth Builder Mortgage: how it works, calculator and FAQs</a></li>' +
    '<li><a href="/rate-watch">Rate Watch: free alerts when your refinance rate is available</a></li>' +
    '<li><a href="/book-a-call">Book a free call with Dan</a></li></ul>' +

    '<p class="disc">Hypothetical examples for illustration only, using example rates from when the video was made; not a loan offer or commitment to lend. Wealth Builder rates are variable and can change monthly; a HELOC is secured by your home. Approval, rate and line amount depend on credit, equity, income, reserves and program guidelines, and the program is not available in all states. Interest may or may not be tax deductible; ask your tax advisor. Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781 | 524 Main St, Hazard, KY 41701 | Equal Housing Lender. Mortgage products are originated by PBT Bancorp, NMLS #257781.</p>' +
    '</div>';

  function schema() {
    if (document.getElementById('tru-wd-ld')) return;
    var parts = CH.map(function (c, i) {
      return { '@type': 'Clip', name: c[1], startOffset: c[0], endOffset: i + 1 < CH.length ? CH[i + 1][0] : DUR, url: PAGE + '?t=' + c[0] };
    });
    var ld = [{
      '@context': 'https://schema.org', '@type': 'VideoObject',
      name: TITLE,
      description: 'Dan Frio runs the real numbers on the Wealth Builder first-lien HELOC: how it works, paying off a $200,000 mortgage in about 9 years, rate and job-loss stress tests, fees, and who should skip it.',
      thumbnailUrl: [THUMB], uploadDate: '2026-12-06T18:00:00-06:00', duration: 'PT17M32S',
      embedUrl: 'https://player.vimeo.com/video/' + VID + '?h=' + H,
      publisher: { '@type': 'Organization', name: 'The Rate Update with Dan Frio', url: 'https://www.therateupdate.com/' },
      hasPart: parts
    }, {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.therateupdate.com/' },
        { '@type': 'ListItem', position: 2, name: 'Wealth Builder', item: 'https://www.therateupdate.com/wealth-builder' },
        { '@type': 'ListItem', position: 3, name: 'Documentary', item: PAGE }]
    }];
    var s = document.createElement('script'); s.type = 'application/ld+json'; s.id = 'tru-wd-ld'; s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
    [['property', 'og:image', THUMB], ['property', 'og:type', 'video.other'], ['property', 'og:video', 'https://player.vimeo.com/video/' + VID + '?h=' + H]].forEach(function (a) {
      var m = document.querySelector('meta[' + a[0] + '="' + a[1] + '"]');
      if (!m) { m = document.createElement('meta'); m.setAttribute(a[0], a[1]); document.head.appendChild(m); }
      m.setAttribute('content', a[2]);
    });
    var c = document.querySelector('link[rel="canonical"]');
    if (!c) { c = document.createElement('link'); c.rel = 'canonical'; document.head.appendChild(c); }
    c.href = PAGE;
  }

  function seek(t) {
    var f = document.querySelector('#tru-wd .pl iframe'); if (!f) return;
    try {
      f.contentWindow.postMessage(JSON.stringify({ method: 'setCurrentTime', value: t }), 'https://player.vimeo.com');
      f.contentWindow.postMessage(JSON.stringify({ method: 'play' }), 'https://player.vimeo.com');
    } catch (e) {}
    f.closest('.pl').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function build() {
    if (document.getElementById('tru-wd')) return true;
    var footer = document.querySelector('footer'); if (!footer || !document.body) return false;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    // remove the copied page body so its text and headings are not part of this page
    [].forEach.call(document.querySelectorAll('section.is-section, #tru-p4-end, #tru-fc'), function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    var wrap = document.createElement('main'); wrap.id = 'tru-wd'; wrap.innerHTML = HTML;
    footer.parentNode.insertBefore(wrap, footer);
    [].forEach.call(document.querySelectorAll('h1'), function (h) { if (!wrap.contains(h) && h.parentNode) h.parentNode.removeChild(h); });
    wrap.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-t]'); if (!a) return;
      e.preventDefault(); seek(parseInt(a.getAttribute('data-t'), 10));
      try { history.replaceState(null, '', '?t=' + a.getAttribute('data-t')); } catch (x) {}
    });
    schema();
    return true;
  }
  var n = 0; (function poll() { if (build() || ++n > 60) return; setTimeout(poll, 100); })();
  document.addEventListener('DOMContentLoaded', build);
  // free-consult-v1 also matches nothing here, but other sitewide scripts may re-add the copied sections late
  var k = 0; (function sweep() {
    [].forEach.call(document.querySelectorAll('section.is-section, #tru-fc'), function (x) { if (x.parentNode) x.parentNode.removeChild(x); });
    // the documentary goes above the sitewide credit-help band and "Your Next Step" row
    var m = document.getElementById('tru-wd');
    [document.getElementById('tru-cl-band'), document.getElementById('tru-next')].forEach(function (b) {
      if (m && b && b.parentNode === m.parentNode && (b.compareDocumentPosition(m) & 4)) m.parentNode.insertBefore(m, b);
    });
    if (++k < 25) setTimeout(sweep, 400);
  })();
})();
