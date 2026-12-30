/* TRU CREDIT HUB v1 (Dec 30, 2026) - builds /bad-credit-mortgage, hub 5 of Dan's 8 situation hubs ("Rebuilding credit").
 The page was created Dec 30 in LenderHomePage as a Blank Page ("Bad Credit Mortgage Options"); this add-on replaces the
 example text with the hub: title/meta, H1, 30-second answer, four "which one fits you" cards, five program sections
 (scores 500-579, no credit score, recent bankruptcy or foreclosure, ITIN, rebuild first), a comparison table, a
 call-to-action block and a 7-question FAQ with FAQPage schema. No lender names, no quoted rates.
 data-tru-cta crh-*; PostHog event credit_hub_click {cta}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/bad-credit-mortgage') return;
  if (window.__truCrh) return; window.__truCrh = 1;

  var TITLE = 'Bad Credit Mortgage: Home Loans for Scores From 500';
  var DESC = 'Home loans for credit scores from 500, no credit score, a recent bankruptcy or foreclosure, or an ITIN. One application, 30+ lenders compared.';
  var H1 = 'Bad Credit Mortgage Options: Home Loans for Scores From 500';
  var VS = 'https://creditscoresandmore.com/vantagescore-mortgage-score-free/';

  var CSS = '' +
    '.crh{color:#33475b;font-family:inherit;max-width:900px;margin:0 auto}' +
    '.crh h2{color:#103860;font-size:26px;line-height:1.25;margin:32px 0 12px;font-weight:700}' +
    '.crh h3{color:#103860;font-size:21px;line-height:1.3;margin:0 0 10px;font-weight:700}' +
    '.crh p{font-size:16.5px;line-height:1.6;margin:0 0 12px}' +
    '.crh-sub{font-size:18px!important;color:#103860;font-weight:600}' +
    '.crh-ans{background:#f4f8fc;border-left:5px solid #D4A24A;border-radius:10px;padding:16px 18px;margin:0 0 18px}' +
    '.crh-ans b.k{display:block;font-size:12px;letter-spacing:.08em;color:#D4A24A;margin-bottom:6px}' +
    '.crh-ch{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0 0 22px}' +
    '.crh-ch a{display:block;background:#fff;border:1px solid #cfe0f2;border-radius:12px;padding:14px 16px;text-decoration:none!important;color:#33475b;box-shadow:0 2px 6px rgba(16,56,96,.06)}' +
    '.crh-ch a:hover{border-color:#D4A24A}' +
    '.crh-ch .t{display:block;color:#103860;font-weight:700;font-size:17px;margin-bottom:4px}.crh-ch .d{display:block;font-size:14.5px;line-height:1.45}' +
    '.crh-ch .g{display:inline-block;margin-top:8px;color:#103860;font-weight:700;font-size:14px;border-bottom:2px solid #D4A24A}' +
    '.crh-sec{background:#fff;border:1px solid #cfe0f2;border-radius:14px;padding:20px 20px 16px;margin:0 0 16px;scroll-margin-top:110px}' +
    '.crh-sec .n{display:inline-block;background:#103860;color:#fff;border-radius:50%;width:28px;height:28px;line-height:28px;text-align:center;font-size:14px;font-weight:700;margin-right:8px;vertical-align:2px}' +
    '.crh-sec ul{margin:0 0 12px 20px;padding:0}.crh-sec li{font-size:16px;line-height:1.55;margin:0 0 4px}' +
    '.crh-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}' +
    '.crh-btns a{display:inline-block;padding:11px 18px;border-radius:8px;font-weight:700;font-size:15px;text-decoration:none!important}' +
    '.crh-btns a.b1{background:#D4A24A;color:#103860!important}.crh-btns a.b2{background:#103860;color:#fff!important}.crh-btns a.b3{background:#fff;color:#103860!important;border:2px solid #103860}' +
    '.crh-tw{overflow-x:auto;margin:0 0 18px;border:1px solid #cfe0f2;border-radius:12px}' +
    '.crh-t{width:100%;border-collapse:collapse;min-width:620px;font-size:14.5px}' +
    '.crh-t th,.crh-t td{padding:10px 12px;border-bottom:1px solid #e3ecf6;text-align:left;vertical-align:top}' +
    '.crh-t thead th{background:#103860;color:#fff}.crh-t tbody th{color:#103860;background:#f4f8fc;white-space:nowrap}' +
    '.crh-cta{background:#103860;border-radius:14px;padding:22px 20px;margin:8px 0 24px}.crh-cta h2,.crh-cta p{color:#fff}.crh-cta h2{margin-top:0}' +
    '.crh-faq details{border-bottom:1px solid #e3ecf6;padding:12px 0}.crh-faq summary{cursor:pointer;color:#103860;font-weight:700;font-size:16.5px}' +
    '.crh-faq details p{margin:8px 0 0}' +
    '.crh-fine{font-size:13px!important;color:#5b6b7b}' +
    '@media(max-width:640px){.crh-ch{grid-template-columns:1fr}.crh h2{font-size:22px}.crh-sec{padding:16px 14px 12px}}';

  function btn(cls, href, cta, text, ext) {
    return '<a class="' + cls + '" href="' + href + '" data-tru-cta="crh-' + cta + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + text + '</a>';
  }

  var HTML = '' +
    '<p class="crh-sub">Low score, no score, or a bankruptcy in your past? One application and one credit pull let 30+ lenders compete for your loan.</p>' +
    '<div class="crh-ans"><b class="k">THE 30-SECOND ANSWER</b><p style="margin:0">You can buy a home with a credit score as low as 500. FHA allows 500 with 10% down and 580 with 3.5% down, and VA programs work with scores in the 500s. No credit score? Rent and utility history can count. A recent bankruptcy or foreclosure can mean waiting as little as 12 months with a non-QM loan, instead of 2 to 7 years. The lower your score, the more down payment and the higher the rate, so a few points of credit work can save you real money.</p></div>' +
    '<h2>Which one fits you?</h2><div class="crh-ch">' +
    '<a href="#crh-low" data-tru-cta="crh-card-low"><span class="t">My score is 500 to 619</span><span class="d">FHA and VA programs that go below the usual 620 cutoff.</span><span class="g">Low-score options &darr;</span></a>' +
    '<a href="#crh-none" data-tru-cta="crh-card-none"><span class="t">I have no credit score</span><span class="d">Qualify with rent, utility and phone payment history.</span><span class="g">No-score options &darr;</span></a>' +
    '<a href="#crh-event" data-tru-cta="crh-card-event"><span class="t">Recent bankruptcy or foreclosure</span><span class="d">Programs that shorten the usual 2 to 7 year wait.</span><span class="g">After a credit event &darr;</span></a>' +
    '<a href="#crh-itin" data-tru-cta="crh-card-itin"><span class="t">I file taxes with an ITIN</span><span class="d">Home loans for borrowers without a Social Security number.</span><span class="g">ITIN loans &darr;</span></a>' +
    '</div>' +
    '<h2>Your options, by situation</h2>' +
    '<div class="crh-sec" id="crh-low"><h3><span class="n">1</span>Credit scores from 500 to 619</h3>' +
    '<p>Most lenders stop at 620. Because we shop 30+ lenders, we can reach the ones that go lower.</p>' +
    '<ul><li>FHA: 580 and up with 3.5% down; 500 to 579 with 10% down</li><li>VA: programs that accept scores in the 500s, with no down payment</li><li>Manual underwriting can approve files an automated system refers</li><li>Expect a higher rate than 700+ borrowers; a refinance later can lower it</li></ul>' +
    '<div class="crh-btns">' + btn('b1', '/apply-now', 'low-apply', 'Apply Now') + btn('b3', '/book-a-call', 'low-book', 'Book a Free Call') + '</div></div>' +
    '<div class="crh-sec" id="crh-none"><h3><span class="n">2</span>No credit score</h3>' +
    '<p>Thin or no credit is not bad credit. Some programs build a credit picture from bills you already pay on time.</p>' +
    '<ul><li>12 months of on-time rent, utilities, phone or insurance payments</li><li>Available on FHA and some non-QM programs</li><li>Veterans refinancing a VA loan can use a streamline that some lenders approve with no score</li></ul>' +
    '<div class="crh-btns">' + btn('b1', '/apply-now', 'none-apply', 'Apply Now') + btn('b3', '/book-a-call', 'none-book', 'Book a Free Call') + '</div></div>' +
    '<div class="crh-sec" id="crh-event"><h3><span class="n">3</span>After a bankruptcy, foreclosure or short sale</h3>' +
    '<p>Standard loans make you wait: about 2 years after a Chapter 7 bankruptcy on FHA and 4 on conventional, and 3 to 7 years after a foreclosure.</p>' +
    '<ul><li>Non-QM programs can lend as soon as 12 months after the event</li><li>Usually 10% to 20% down and a credit score around 600 to 620 or higher</li><li>Refinance into a standard loan once the waiting period passes</li></ul>' +
    '<div class="crh-btns">' + btn('b1', '/apply-now', 'event-apply', 'Apply Now') + btn('b3', '/book-a-call', 'event-book', 'Book a Free Call') + '</div></div>' +
    '<div class="crh-sec" id="crh-itin"><h3><span class="n">4</span>ITIN home loans</h3>' +
    '<p>If you work and file taxes with an Individual Taxpayer Identification Number, you can still buy a home.</p>' +
    '<ul><li>Primary homes, and some programs for investment property</li><li>Usually 15% or more down</li><li>Income from tax returns, bank statements or other approved documents</li></ul>' +
    '<div class="crh-btns">' + btn('b1', '/apply-now', 'itin-apply', 'Apply Now') + btn('b3', '/book-a-call', 'itin-book', 'Book a Free Call') + '</div></div>' +
    '<div class="crh-sec" id="crh-rebuild"><h3><span class="n">5</span>Not ready yet? Raise your score first</h3>' +
    '<p>Twenty to forty points can move you into a lower rate tier or a smaller down payment. Paying cards below 30% of their limits and fixing report errors are the fastest moves.</p>' +
    '<div class="crh-btns">' + btn('b2', VS, 'rebuild-vs', 'Free VantageScore Check', true) + btn('b3', '/credit-score-to-buy-a-house', 'rebuild-guide', 'How to Raise Your Score') + '</div></div>' +
    '<h2>Compare your options</h2>' +
    '<div class="crh-tw"><table class="crh-t"><thead><tr><th></th><th>Typical minimum score</th><th>Typical down payment</th><th>Best for</th></tr></thead><tbody>' +
    '<tr><th>FHA</th><td>500 (580 for 3.5% down)</td><td>3.5% to 10%</td><td>Low scores, first-time buyers</td></tr>' +
    '<tr><th>VA</th><td>Scores in the 500s on some programs</td><td>0%</td><td>Veterans and service members</td></tr>' +
    '<tr><th>Non-traditional credit</th><td>No score needed</td><td>3.5% and up</td><td>No credit history</td></tr>' +
    '<tr><th>Non-QM after a credit event</th><td>About 600 to 620</td><td>10% to 20%</td><td>Recent bankruptcy or foreclosure</td></tr>' +
    '<tr><th>ITIN</th><td>Varies by program</td><td>15% and up</td><td>Borrowers without an SSN</td></tr>' +
    '</tbody></table></div>' +
    '<div class="crh-cta"><h2>Find out what you qualify for</h2><p>One application, one credit pull, 30+ lenders. We will tell you honestly whether to buy now or fix a few things first.</p>' +
    '<div class="crh-btns">' + btn('b1', '/apply-now', 'cta-apply', 'Apply Now') + btn('b3', '/book-a-call', 'cta-book', 'Book a Free Call') + btn('b3', 'tel:+18447755626', 'cta-call', 'Call 844-775-LOAN') + '</div></div>';

  var FAQ = [
    ['Can I buy a house with a 500 credit score?', 'Yes. FHA allows a 500 score with 10% down, and a 580 score with 3.5% down. Not every lender goes that low, which is why comparing 30+ lenders matters.'],
    ['What is the lowest credit score for a mortgage?', 'FHA goes to 500. Some VA programs accept scores in the 500s, and some programs need no score at all if you can show on-time rent and bill payments.'],
    ['Can I get a mortgage with no credit score?', 'Yes. FHA and some non-QM programs build a credit file from 12 months of on-time rent, utilities, phone or insurance payments.'],
    ['How soon can I get a mortgage after bankruptcy?', 'About 2 years after a Chapter 7 on FHA and 4 years on conventional. Non-QM programs can lend as soon as 12 months after, usually with a larger down payment.'],
    ['How soon can I buy a house after foreclosure?', 'About 3 years on FHA and up to 7 years on conventional. Non-QM programs can shorten that to about 12 months.'],
    ['Can I get a mortgage with an ITIN?', 'Yes. ITIN programs lend to borrowers without a Social Security number, usually with 15% or more down.'],
    ['Will applying hurt my credit?', 'We use one credit pull to compare 30+ lenders. Credit scoring models treat mortgage inquiries within a short shopping window as a single inquiry.']
  ];

  function meta() {
    document.title = TITLE + ' | The Rate Update';
    [['name', 'description', DESC], ['property', 'og:title', TITLE], ['property', 'og:description', DESC], ['name', 'twitter:title', TITLE]].forEach(function (p) {
      var m = document.querySelector('meta[' + p[0] + '="' + p[1] + '"]');
      if (!m) { m = document.createElement('meta'); m.setAttribute(p[0], p[1]); document.head.appendChild(m); }
      m.setAttribute('content', p[2]);
    });
    var s = document.createElement('script'); s.type = 'application/ld+json';
    s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': [
      { '@type': 'FAQPage', mainEntity: FAQ.map(function (q) { return { '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } }; }) },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.therateupdate.com/' },
        { '@type': 'ListItem', position: 2, name: 'Buy a Home', item: 'https://www.therateupdate.com/home-buyers' },
        { '@type': 'ListItem', position: 3, name: 'Bad Credit Mortgage', item: 'https://www.therateupdate.com/bad-credit-mortgage' }] }] });
    document.head.appendChild(s);
  }

  function track(e) {
    var a = e.target.closest && e.target.closest('a[data-tru-cta^="crh-"]');
    if (!a) return;
    try { if (window.posthog && posthog.capture) posthog.capture('credit_hub_click', { cta: a.getAttribute('data-tru-cta') }); } catch (x) {}
  }

  function build() {
    var h1 = document.querySelector('h1');
    if (!h1 || document.getElementById('crh-main')) return;
    meta();
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    h1.textContent = H1;
    // hide the blank-page example text that follows the title
    [].forEach.call(h1.parentNode.children, function (c) {
      if (c !== h1 && /replace this|example text|second paragraph here/i.test(c.textContent) && c.textContent.length < 400) c.style.setProperty('display', 'none', 'important');
    });
    var main = document.createElement('div'); main.id = 'crh-main'; main.className = 'crh tru-fb tru-open'; main.innerHTML = HTML;
    h1.parentNode.insertBefore(main, h1.nextSibling);
    var f = document.createElement('div'); f.id = 'crh-faq'; f.className = 'crh crh-faq tru-fb tru-open';
    f.innerHTML = '<h2>Bad Credit Mortgage Questions</h2>' + FAQ.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') +
      '<p class="crh-fine" style="margin-top:14px">Not all borrowers will qualify. Programs, rates, terms and down payments vary by credit, property, loan-to-value, debt-to-income and state, and are subject to underwriting approval. Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781. Mortgage products are originated by PBT Bancorp, NMLS #257781. Equal Housing Lender.</p>';
    main.parentNode.insertBefore(f, main.nextSibling);
    document.addEventListener('click', track, true);
  }

  var tries = 0;
  (function wait() {
    if (document.querySelector('h1') || tries > 40) { build(); return; }
    tries++; setTimeout(wait, 120);
  })();
})();
