/* TRU PHYSICIAN HUB v1 (Dec 30, 2026) - builds /physician-mortgage-loans (doctor loan page; Dan chose its own page over a
 section on the Self-Employed hub). The page was created Dec 30 in LenderHomePage as a Blank Page; this add-on replaces the
 example text: title/meta, H1, 30-second answer, "who qualifies" cards, five sections (0% down/no PMI, residents and new
 contracts, student loans, what you can buy, how it compares), comparison table, CTA and 7 FAQs with FAQPage schema.
 Facts from the Medical Professional Home Loan guideline (v2.0, eff 04.08.2026). No lender names, no quoted rates.
 data-tru-cta phy-*; PostHog event physician_hub_click {cta}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/physician-mortgage-loans') return;
  if (window.__truPhy) return; window.__truPhy = 1;

  var TITLE = 'Physician Mortgage Loans: 0% Down Doctor Loans, No PMI';
  var DESC = 'Doctor loans for MDs, DOs, dentists, pharmacists, vets, podiatrists and CRNAs: up to 100% financing, no PMI, residents and new contracts welcome. One application, 30+ lenders.';
  var H1 = 'Physician Mortgage Loans: Buy With 0% Down and No PMI';

  var CSS = '' +
    '.phy{color:#33475b;font-family:inherit;max-width:900px;margin:0 auto}' +
    '.phy h2{color:#103860;font-size:26px;line-height:1.25;margin:32px 0 12px;font-weight:700}' +
    '.phy h3{color:#103860;font-size:21px;line-height:1.3;margin:0 0 10px;font-weight:700}' +
    '.phy p{font-size:16.5px;line-height:1.6;margin:0 0 12px}' +
    '.phy-sub{font-size:18px!important;color:#103860;font-weight:600}' +
    '.phy-ans{background:#f4f8fc;border-left:5px solid #D4A24A;border-radius:10px;padding:16px 18px;margin:0 0 18px}' +
    '.phy-ans b.k{display:block;font-size:12px;letter-spacing:.08em;color:#D4A24A;margin-bottom:6px}' +
    '.phy-ch{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0 0 22px}' +
    '.phy-ch a{display:block;background:#fff;border:1px solid #cfe0f2;border-radius:12px;padding:14px 16px;text-decoration:none!important;color:#33475b;box-shadow:0 2px 6px rgba(16,56,96,.06)}' +
    '.phy-ch a:hover{border-color:#D4A24A}' +
    '.phy-ch .t{display:block;color:#103860;font-weight:700;font-size:17px;margin-bottom:4px}.phy-ch .d{display:block;font-size:14.5px;line-height:1.45}' +
    '.phy-ch .g{display:inline-block;margin-top:8px;color:#103860;font-weight:700;font-size:14px;border-bottom:2px solid #D4A24A}' +
    '.phy-sec{background:#fff;border:1px solid #cfe0f2;border-radius:14px;padding:20px 20px 16px;margin:0 0 16px;scroll-margin-top:110px}' +
    '.phy-sec .n{display:inline-block;background:#103860;color:#fff;border-radius:50%;width:28px;height:28px;line-height:28px;text-align:center;font-size:14px;font-weight:700;margin-right:8px;vertical-align:2px}' +
    '.phy-sec ul{margin:0 0 12px 20px;padding:0}.phy-sec li{font-size:16px;line-height:1.55;margin:0 0 4px}' +
    '.phy-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}' +
    '.phy-btns a{display:inline-block;padding:11px 18px;border-radius:8px;font-weight:700;font-size:15px;text-decoration:none!important}' +
    '.phy-btns a.b1{background:#D4A24A;color:#103860!important}.phy-btns a.b2{background:#103860;color:#fff!important}.phy-btns a.b3{background:#fff;color:#103860!important;border:2px solid #103860}' +
    '.phy-tw{overflow-x:auto;margin:0 0 18px;border:1px solid #cfe0f2;border-radius:12px}' +
    '.phy-t{width:100%;border-collapse:collapse;min-width:620px;font-size:14.5px}' +
    '.phy-t th,.phy-t td{padding:10px 12px;border-bottom:1px solid #e3ecf6;text-align:left;vertical-align:top}' +
    '.phy-t thead th{background:#103860;color:#fff}.phy-t tbody th{color:#103860;background:#f4f8fc;white-space:nowrap}' +
    '.phy-cta{background:#103860;border-radius:14px;padding:22px 20px;margin:8px 0 24px}.phy-cta h2,.phy-cta p{color:#fff}.phy-cta h2{margin-top:0}' +
    '.phy-faq details{border-bottom:1px solid #e3ecf6;padding:12px 0}.phy-faq summary{cursor:pointer;color:#103860;font-weight:700;font-size:16.5px}' +
    '.phy-faq details p{margin:8px 0 0}' +
    '.phy-fine{font-size:13px!important;color:#5b6b7b}' +
    '@media(max-width:640px){.phy-ch{grid-template-columns:1fr}.phy h2{font-size:22px}.phy-sec{padding:16px 14px 12px}}';

  function btn(cls, href, cta, text, ext) {
    return '<a class="' + cls + '" href="' + href + '" data-tru-cta="phy-' + cta + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + text + '</a>';
  }
  function bb(c) { return '<div class="phy-btns">' + btn('b1', '/apply-now', c + '-apply', 'Apply Now') + btn('b3', '/book-a-call', c + '-book', 'Book a Free Call') + '</div>'; }

  var HTML = '' +
    '<p class="phy-sub">Built for doctors, dentists and other medical professionals: little or nothing down, no mortgage insurance, and income from a contract you have not started yet.</p>' +
    '<div class="phy-ans"><b class="k">THE 30-SECOND ANSWER</b><p style="margin:0">A physician mortgage (doctor loan) lets medical professionals buy a primary home with 0% to 10% down and no PMI. Financing goes up to 100% on loans to $1.5 million with a 680 credit score, and up to $2 million with a 720 score. Residents and fellows can qualify on their training income, and a signed employment contract can count as income before your first day. It is for a 1-unit primary home, purchase or rate-and-term refinance.</p></div>' +
    '<h2>Who qualifies?</h2><div class="phy-ch">' +
    '<a href="#phy-down" data-tru-cta="phy-card-attending"><span class="t">Attending physicians</span><span class="d">MD and DO, every specialty, including ER, psychiatry and ophthalmology.</span><span class="g">0% down, no PMI &darr;</span></a>' +
    '<a href="#phy-new" data-tru-cta="phy-card-resident"><span class="t">Residents, fellows and interns</span><span class="d">Buy during training, or close before your new job starts.</span><span class="g">Residents and new contracts &darr;</span></a>' +
    '<a href="#phy-down" data-tru-cta="phy-card-dental"><span class="t">Dentists, pharmacists, vets, podiatrists</span><span class="d">DDS, DMD, PharmD, DVM/VMD and DPM degrees qualify.</span><span class="g">How it works &darr;</span></a>' +
    '<a href="#phy-down" data-tru-cta="phy-card-crna"><span class="t">Nurse anesthetists</span><span class="d">CRNAs with a DNAP or DNP qualify too.</span><span class="g">How it works &darr;</span></a>' +
    '</div>' +
    '<h2>How a doctor loan works</h2>' +
    '<div class="phy-sec" id="phy-down"><h3><span class="n">1</span>0% to 10% down, with no PMI</h3>' +
    '<p>A regular loan with less than 20% down adds mortgage insurance. A physician loan skips it, so more of your payment goes to the home.</p>' +
    '<ul><li>Up to 100% financing to $1.5 million with a 680 credit score</li><li>Up to 100% financing to $2 million with a 720 credit score</li><li>95% financing to $2 million with a 680 credit score</li><li>Designed for 0% to 10% down; with 20% down, a conventional loan is usually the better fit</li></ul>' + bb('down') + '</div>' +
    '<div class="phy-sec" id="phy-new"><h3><span class="n">2</span>Residents, fellows and brand-new contracts</h3>' +
    '<p>Most loans want two years of income history. A doctor loan looks at where your career is going.</p>' +
    '<ul><li>Residents, fellows and interns qualify on their current training income</li><li>A signed contract or offer letter can count as income before you start, with a start date up to 150 days after closing</li><li>The contract can still be waiting on your medical license or routine checks like a background check</li><li>1099 and contract physicians qualify with a contract showing guaranteed pay for at least 12 months</li></ul>' + bb('new') + '</div>' +
    '<div class="phy-sec" id="phy-loans"><h3><span class="n">3</span>Student loans, handled the medical way</h3>' +
    '<p>Medical school debt is the biggest reason doctors get turned down for regular loans.</p>' +
    '<ul><li>Residents and fellows: deferred, forbearance or $0 income-based student loan payments can be left out of your debt-to-income ratio</li><li>Everyone else: we use your actual income-driven payment when it is documented, instead of a high estimate</li><li>Debt-to-income can go up to 50% on loans at 95% or less</li></ul>' + bb('loans') + '</div>' +
    '<div class="phy-sec" id="phy-buy"><h3><span class="n">4</span>What you can buy</h3>' +
    '<ul><li>Your primary home: a single-family house, townhome/PUD or condo</li><li>Co-ops in New York City\'s five boroughs and Nassau, Suffolk, Westchester and Rockland counties</li><li>Loan amounts from $100,000 to $2 million</li><li>15, 20, 25 and 30-year fixed, or 5, 7 and 10-year ARMs</li><li>Purchase or a rate-and-term refinance (no cash-out)</li></ul>' + bb('buy') + '</div>' +
    '<div class="phy-sec" id="phy-not"><h3><span class="n">5</span>When a doctor loan is not the best choice</h3>' +
    '<ul><li>You have 20% or more to put down: a conventional loan may price better</li><li>It is a second home, rental or 2 to 4 unit property: look at <a href="/investors" data-tru-cta="phy-investors">investor loans</a></li><li>You need cash out: see <a href="/homeowner-options" data-tru-cta="phy-equity">home equity options</a></li><li>You are a veteran: compare a VA loan, which is also 0% down</li></ul>' +
    '<p>Because we compare 30+ lenders on one application, we will show you the doctor loan next to FHA, VA and conventional so you can pick the cheapest.</p></div>' +
    '<h2>Doctor loan vs. other loans</h2>' +
    '<div class="phy-tw"><table class="phy-t"><thead><tr><th></th><th>Minimum down</th><th>Mortgage insurance</th><th>New contract as income</th><th>Student loan relief</th></tr></thead><tbody>' +
    '<tr><th>Physician loan</th><td>0%</td><td>None</td><td>Yes, up to 150 days out</td><td>Yes for residents and fellows</td></tr>' +
    '<tr><th>Conventional</th><td>3% to 5%</td><td>PMI under 20% down</td><td>Limited</td><td>No</td></tr>' +
    '<tr><th>FHA</th><td>3.5%</td><td>Upfront plus monthly</td><td>Limited</td><td>No</td></tr>' +
    '<tr><th>VA</th><td>0%</td><td>None (funding fee)</td><td>Limited</td><td>No</td></tr>' +
    '</tbody></table></div>' +
    '<div class="phy-cta"><h2>See what you qualify for</h2><p>One application and one credit pull let 30+ lenders compete for your loan. Tell us your specialty and start date, and we will map out your options.</p>' +
    '<div class="phy-btns">' + btn('b1', '/apply-now', 'cta-apply', 'Apply Now') + btn('b3', '/book-a-call', 'cta-book', 'Book a Free Call') + btn('b3', 'tel:+18447755626', 'cta-call', 'Call 844-775-LOAN') + '</div></div>';

  var FAQ = [
    ['What is a physician mortgage loan?', 'A home loan for medical professionals that allows little or no down payment, no PMI, and qualifying on a new employment contract or residency income.'],
    ['Who qualifies for a doctor loan?', 'MDs and DOs in any specialty, dentists (DDS, DMD), pharmacists (PharmD), veterinarians (DVM, VMD), podiatrists (DPM) and CRNAs with a DNAP or DNP. Residents, fellows and interns with one of those degrees also qualify. Chiropractors do not.'],
    ['Can a medical resident get a mortgage?', 'Yes. Residents and fellows can qualify on their training income, and deferred or income-based student loan payments can be left out of the debt-to-income ratio.'],
    ['Can I close before my new job starts?', 'Yes. A fully signed contract or offer letter can be used as income when the start date is no more than 150 days after closing.'],
    ['Do physician loans have PMI?', 'No. There is no mortgage insurance, even at 100% financing.'],
    ['How much can I borrow with a doctor loan?', 'From $100,000 up to $2 million. 100% financing goes to $1.5 million with a 680 score and to $2 million with a 720 score.'],
    ['Can I use a doctor loan for a rental or second home?', 'No. It is for a 1-unit primary residence. Investment and second homes use other programs, which we also compare.']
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
        { '@type': 'ListItem', position: 3, name: 'Physician Mortgage Loans', item: 'https://www.therateupdate.com/physician-mortgage-loans' }] }] });
    document.head.appendChild(s);
  }

  function track(e) {
    var a = e.target.closest && e.target.closest('a[data-tru-cta^="phy-"]');
    if (!a) return;
    try { if (window.posthog && posthog.capture) posthog.capture('physician_hub_click', { cta: a.getAttribute('data-tru-cta') }); } catch (x) {}
  }

  function build() {
    var h1 = document.querySelector('h1');
    if (!h1 || document.getElementById('phy-main')) return;
    meta();
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    h1.textContent = H1;
    [].forEach.call(h1.parentNode.children, function (c) {
      if (c !== h1 && /replace this|example text|second paragraph here/i.test(c.textContent) && c.textContent.length < 400) c.style.setProperty('display', 'none', 'important');
    });
    var main = document.createElement('div'); main.id = 'phy-main'; main.className = 'phy tru-fb tru-open'; main.innerHTML = HTML;
    h1.parentNode.insertBefore(main, h1.nextSibling);
    var f = document.createElement('div'); f.id = 'phy-faq'; f.className = 'phy phy-faq tru-fb tru-open';
    f.innerHTML = '<h2>Physician Mortgage Questions</h2>' + FAQ.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') +
      '<p class="phy-fine" style="margin-top:14px">Not all borrowers will qualify. Programs, terms, loan amounts and down payments vary by credit, property, loan-to-value, debt-to-income and state, and are subject to underwriting approval. Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781. Mortgage products are originated by PBT Bancorp, NMLS #257781. Equal Housing Lender.</p>';
    main.parentNode.insertBefore(f, main.nextSibling);
    document.addEventListener('click', track, true);
  }

  var tries = 0;
  (function wait() {
    if (document.querySelector('h1') || tries > 40) { build(); return; }
    tries++; setTimeout(wait, 120);
  })();
})();
