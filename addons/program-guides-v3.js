/* TRU PROGRAM GUIDES v3 (Dec 13, 2026; v3: adds the conventional loan guide on /loan-programs/conventional-loans (credit after Fannie/Freddie dropped the fixed 620 floor, 3% down, 2027 $855,400 limit, PMI removal); v2: wrapped in an open .tru-fb so fold-v5 leaves the guide open, per Dan's rule that sections answering ranking searches stay open) - plain-English guide sections for the FHA and VA program pages, written to answer
   what people actually search (Search Console, Dec 2026): "fha loan 3.5 down", "fha loan requirements", "fha loan limits 2027";
   "va loan 0 down", "zero down va home loan", "100 percent disabled veteran home loan".
   Inserted above each page's existing FAQ (#tru-faq). H1s updated to match. Figures checked Dec 13, 2026 against HUD (2027 FHA
   limits, announced Dec 2026; MIP schedule ML 2023-05), VA funding fee chart, Cook County Assessor (IL veterans exemption).
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  var MODE = P === '/loan-programs/fha-loans' ? 'fha' : P === '/loan-programs/va-loans' ? 'va' : P === '/loan-programs/conventional-loans' ? 'conv' : '';
  if (!MODE || window.__truPG) return; window.__truPG = true;
  var BOOK = 'https://go.oncehub.com/pbtb-home-buyers?utm_source=therateupdate&utm_medium=website&utm_campaign=home-buyers&utm_content=' + (MODE === 'conv' ? 'conventional' : MODE) + '-loans-guide';

  var css = [
    '#tru-pg{max-width:900px;margin:30px auto 34px;padding:0 4px;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;color:#13233a}',
    '#tru-pg *{box-sizing:border-box}',
    '#tru-pg .eye{font-size:12px;font-weight:900;letter-spacing:.12em;color:#13804a;margin:0 0 6px}',
    '#tru-pg h2{font-size:28px!important;font-weight:900!important;color:#103860!important;margin:0 0 10px!important;line-height:1.2!important}',
    '#tru-pg h3{font-size:20px!important;font-weight:800!important;color:#103860!important;margin:26px 0 8px!important;line-height:1.25!important}',
    '#tru-pg p,#tru-pg li{font-size:16.5px;line-height:1.65;color:#2b3b52}',
    '#tru-pg ul{padding-left:20px;margin:6px 0 12px}',
    '#tru-pg a{color:#103860;font-weight:700}',
    '#tru-pg .quick{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:14px 0 6px}',
    '#tru-pg .q{background:#103860;border-radius:12px;padding:13px 12px;color:#fff}',
    '#tru-pg .q b{display:block;font-size:22px;font-weight:900;color:#fff;line-height:1.1;margin-bottom:4px}',
    '#tru-pg .q span{font-size:13px;line-height:1.35;color:#cfd9e6;display:block}',
    '#tru-pg .tw{overflow-x:auto;margin:10px 0 6px;border:1px solid #dde3ea;border-radius:12px}',
    '#tru-pg table{width:100%;border-collapse:collapse;font-size:15px;background:#fff}',
    '#tru-pg th{background:#103860;color:#fff;text-align:left;padding:10px 12px;font-size:13px;letter-spacing:.04em}',
    '#tru-pg td{padding:10px 12px;border-bottom:1px solid #eef1f5;vertical-align:top}',
    '#tru-pg tr:last-child td{border-bottom:0}',
    '#tru-pg td:first-child{font-weight:700;color:#103860;width:38%}',
    '#tru-pg .ex{background:#f5f8fb;border:1px solid #dde3ea;border-radius:12px;padding:14px 16px;margin:12px 0}',
    '#tru-pg .ex p{margin:0 0 6px}#tru-pg .ex p:last-child{margin:0}',
    '#tru-pg .tip{background:#eaf6ef;border-left:4px solid #13804a;border-radius:10px;padding:13px 16px;margin:14px 0}',
    '#tru-pg .gold{background:#fff6e3;border-left:4px solid #D4A24A;border-radius:10px;padding:13px 16px;margin:14px 0}',
    '#tru-pg .ctas{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 8px}',
    '#tru-pg .ctas a{display:inline-block;padding:13px 20px;border-radius:10px;font-weight:800;font-size:15.5px;text-decoration:none!important}',
    '#tru-pg .c1{background:#D4A24A;color:#103860!important}#tru-pg .c2{background:#103860;color:#fff!important}#tru-pg .c3{background:#fff;color:#103860!important;border:2px solid #103860}',
    '#tru-pg .src{font-size:12.5px;color:#6a778a;line-height:1.5;margin-top:12px}',
    '@media(max-width:760px){#tru-pg .quick{grid-template-columns:1fr 1fr}#tru-pg h2{font-size:23px!important}#tru-pg .ctas a{width:100%;text-align:center}}'
  ].join('');

  var FHA = '<p class="eye">FHA LOANS IN PLAIN ENGLISH</p>' +
    '<h2>FHA Loan Requirements for 2027: The Short Version</h2>' +
    '<p>An FHA loan is a mortgage insured by the Federal Housing Administration. Because the government backs part of the risk, lenders accept smaller down payments and lower credit scores than most conventional loans. It is the most common first-time buyer loan for a reason.</p>' +
    '<div class="quick"><div class="q"><b>3.5%</b><span>minimum down with a 580+ credit score</span></div><div class="q"><b>580</b><span>FHA score for 3.5% down (500 to 579 needs 10% down)</span></div><div class="q"><b>$556,010</b><span>2027 one-unit FHA limit in floor counties</span></div><div class="q"><b>1.75%</b><span>upfront mortgage insurance, usually added to the loan</span></div></div>' +
    '<h3>FHA requirements at a glance</h3>' +
    '<div class="tw"><table><thead><tr><th>Requirement</th><th>What FHA allows</th></tr></thead><tbody>' +
    '<tr><td>Down payment</td><td>3.5% with a 580 or higher score; 10% with a 500 to 579 score. The whole down payment can be a gift from family or come from down payment assistance.</td></tr>' +
    '<tr><td>Credit score</td><td>FHA allows scores down to 500, but many lenders set their own minimums. Because we shop 30+ lenders, a lower score has more places to land.</td></tr>' +
    '<tr><td>Debt-to-income (DTI)</td><td>Often approved above 43% when the automated underwriting system accepts the file, especially with savings or steady job history.</td></tr>' +
    '<tr><td>Mortgage insurance (MIP)</td><td>1.75% upfront plus a yearly premium, most often 0.55% (0.50% with 5% or more down). Paid monthly with your mortgage.</td></tr>' +
    '<tr><td>Property</td><td>Your primary home: a house, FHA-approved condo, or a 2 to 4 unit building you live in. The FHA appraisal also checks basic safety and condition.</td></tr>' +
    '<tr><td>Occupancy</td><td>You generally move in within 60 days of closing and live there at least one year.</td></tr>' +
    '<tr><td>Past credit events</td><td>Usually 2 years after a Chapter 7 bankruptcy and 3 years after a foreclosure. During a Chapter 13 plan, 12 months of on-time payments with trustee approval can work.</td></tr>' +
    '</tbody></table></div>' +
    '<h3>2027 FHA loan limits</h3>' +
    '<p>FHA limits are set by county each year. For loans with case numbers assigned on or after January 1, 2027, the one-unit limit runs from <b>$556,010</b> in most counties up to <b>$1,283,100</b> in the highest-cost areas. Larger limits apply to 2 to 4 unit buildings ($711,900 for two units and $860,525 for three units at the floor).</p>' +
    '<div class="tip"><b>Chicago area:</b> in 2026 every Illinois county, Cook, DuPage, Kane, Lake and Will included, used the national floor of $541,287. For 2027 the floor rises to $556,010, which means a buyer putting 3.5% down can look at homes up to roughly $576,000 before going over the limit. Ask us to confirm your county before you shop.</div>' +
    '<h3>What FHA mortgage insurance really costs</h3>' +
    '<div class="ex"><p><b>Example:</b> a $350,000 home with 3.5% down ($12,250).</p>' +
    '<p>Base loan $337,750 plus 1.75% upfront MIP ($5,911) = a $343,661 loan. The yearly MIP at 0.55% is about $1,858, or roughly <b>$155 a month</b> added to the payment.</p>' +
    '<p>With less than 10% down, FHA mortgage insurance stays for the life of the loan. Many buyers refinance into a conventional loan later, once they have about 20% equity, to drop it.</p></div>' +
    '<h3>FHA or conventional?</h3>' +
    '<ul><li><b>FHA usually wins</b> with a credit score under about 680, a higher debt-to-income ratio, or a recent credit event.</li>' +
    '<li><b>Conventional usually wins</b> with strong credit, because its mortgage insurance can be removed later and costs less at high scores. Conventional allows 3% down for many first-time buyers.</li>' +
    '<li>The honest answer depends on your numbers, which is why we price both side by side. See <a href="/loan-programs/conventional-loans">conventional loans</a> and <a href="/mortgage-basics/credit">the credit score you need</a>.</li></ul>' +
    '<p class="eye" style="margin-top:22px">YOUR NEXT STEP</p>' +
    '<div class="ctas"><a class="c1" href="/how-much-house-can-i-afford" data-tru-cta="fha-guide-afford">See how much house you can afford</a>' +
    '<a class="c2" href="/get-pre-approved" data-tru-cta="fha-guide-preapprove">Get pre-approved (30+ lenders)</a>' +
    '<a class="c3" href="' + BOOK + '" target="_blank" rel="noopener" data-bl="home-buyers" data-tru-cta="fha-guide-book">Schedule a free one-on-one</a></div>' +
    '<p>Need help with the down payment? Read our guide to <a href="/down-payment-assistance">down payment assistance</a> and the <a href="/first-time-home-buyer">first-time buyer programs</a> that pair with FHA.</p>' +
    '<p class="src">Sources: HUD 2027 FHA loan limits (announced December 2026) and FHA mortgage insurance schedule. Lender overlays, limits and premiums can change; this is general education, not a loan approval. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 | Equal Housing Lender.</p>';

  var VA = '<p class="eye">VA LOANS IN PLAIN ENGLISH</p>' +
    '<h2>VA Loans: How Zero Down Really Works</h2>' +
    '<p>A VA loan is a mortgage guaranteed by the U.S. Department of Veterans Affairs for veterans, service members and eligible surviving spouses. The VA guarantee lets lenders offer <b>0% down, no monthly mortgage insurance</b> and competitive rates. It is the strongest home loan benefit most people will ever have.</p>' +
    '<div class="quick"><div class="q"><b>$0</b><span>down payment with full entitlement</span></div><div class="q"><b>No PMI</b><span>no monthly mortgage insurance, ever</span></div><div class="q"><b>No cap</b><span>no VA loan limit with full entitlement</span></div><div class="q"><b>$0 fee</b><span>funding fee waived with VA disability pay</span></div></div>' +
    '<h3>Who qualifies for a VA loan</h3>' +
    '<ul><li><b>Veterans</b> with qualifying service (for most, 90 days of active duty in wartime or 181 days in peacetime) and a discharge other than dishonorable.</li>' +
    '<li><b>Active-duty service members</b>, usually after 90 continuous days.</li>' +
    '<li><b>National Guard and Reserve</b> members, generally after 6 years, or 90 days of qualifying active-duty orders.</li>' +
    '<li><b>Surviving spouses</b> of service members who died in service or from a service-connected disability, in most cases.</li></ul>' +
    '<p>You prove eligibility with a Certificate of Eligibility (COE). We can usually pull it for you in minutes.</p>' +
    '<h3>Zero down: what it means and what you still pay</h3>' +
    '<p>With full entitlement you can finance 100% of the price, and since 2020 there is no VA loan limit for borrowers with full entitlement (lenders may set their own caps). You still pay normal closing costs, but the seller can pay them, plus up to 4% in extra concessions. Your home must be your primary residence; a 2 to 4 unit building works if you live in one unit.</p>' +
    '<h3>The VA funding fee (and who pays $0)</h3>' +
    '<div class="tw"><table><thead><tr><th>Down payment (purchase)</th><th>First VA loan</th><th>VA loan used before</th></tr></thead><tbody>' +
    '<tr><td>Less than 5%</td><td>2.15%</td><td>3.30%</td></tr><tr><td>5% up to 10%</td><td>1.50%</td><td>1.50%</td></tr><tr><td>10% or more</td><td>1.25%</td><td>1.25%</td></tr></tbody></table></div>' +
    '<div class="ex"><p><b>Example:</b> a $400,000 home with $0 down on a first VA loan. The 2.15% funding fee is $8,600, and most buyers add it to the loan, so the loan is $408,600. A veteran receiving VA disability pay owes no funding fee, so the loan stays $400,000.</p></div>' +
    '<p><b>You do not pay the funding fee if you:</b></p>' +
    '<ul><li>receive VA compensation for a service-connected disability (any rating, not just 100%), or would receive it if you were not getting retirement or active-duty pay;</li>' +
    '<li>are a surviving spouse receiving Dependency and Indemnity Compensation (DIC); or</li>' +
    '<li>are an active-duty service member who received a Purple Heart.</li></ul>' +
    '<p>If your disability rating is approved after you close, with an effective date before closing, you may be able to get the funding fee refunded.</p>' +
    '<h3>100% disabled veteran home loans in Illinois</h3>' +
    '<p>A veteran rated 100% (or any compensable rating) uses the same VA loan as everyone else: 0% down and no funding fee. In Illinois the bigger savings often come after closing, through the property tax exemption for veterans with disabilities:</p>' +
    '<div class="tw"><table><thead><tr><th>VA disability rating</th><th>Illinois homestead exemption</th></tr></thead><tbody>' +
    '<tr><td>30% to 49%</td><td>$2,500 off the home\'s equalized assessed value</td></tr><tr><td>50% to 69%</td><td>$5,000 off the equalized assessed value</td></tr>' +
    '<tr><td>70% or more</td><td>First $250,000 of equalized assessed value exempt, which makes most homes fully exempt from property tax</td></tr></tbody></table></div>' +
    '<div class="tip"><b>Why it matters for buying power:</b> property tax is part of your monthly payment. A full exemption can cut hundreds of dollars a month and let you qualify for more house. In Cook County, veterans rated 100% permanent and total are renewed automatically each year. Apply through your county assessor once you own the home.</div>' +
    '<h3>Credit and income</h3>' +
    '<p>The VA sets no minimum credit score. Many lenders look for 580 to 620, and because we shop 30+ lenders, there are more options at lower scores. VA uses a 41% debt-to-income guideline plus a <b>residual income</b> test, which checks that enough money is left each month after the mortgage and bills. Files above 41% are approved every day when residual income is strong.</p>' +
    '<p class="eye" style="margin-top:22px">YOUR NEXT STEP</p>' +
    '<div class="ctas"><a class="c1" href="/get-pre-approved" data-tru-cta="va-guide-preapprove">Get pre-approved for a VA loan</a>' +
    '<a class="c2" href="/mortgage-payment-calculator" data-tru-cta="va-guide-payment">Estimate my payment</a>' +
    '<a class="c3" href="' + BOOK + '" target="_blank" rel="noopener" data-bl="home-buyers" data-tru-cta="va-guide-book">Schedule a free one-on-one</a></div>' +
    '<p>First home? Start with the <a href="/first-time-home-buyer">first-time buyer guide</a> or see <a href="/how-much-house-can-i-afford">how much house you can afford</a>.</p>' +
    '<p class="src">Sources: U.S. Department of Veterans Affairs funding fee chart and exemptions; Illinois Property Tax Code 35 ILCS 200/15-169 and the Cook County Assessor. Rules can change; this is general education, not a loan approval or tax advice. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 | Equal Housing Lender.</p>';

  var CONV = '<p class="eye">CONVENTIONAL LOANS IN PLAIN ENGLISH</p>' +
    '<h2>Conventional Loan Requirements for 2027</h2>' +
    '<p>A conventional loan is a mortgage that is not backed by a government agency. Most follow Fannie Mae and Freddie Mac rules, which is why they are also called conforming loans. With good credit they are often the lowest-cost loan overall, because the mortgage insurance comes off once you build equity.</p>' +
    '<div class="quick"><div class="q"><b>3%</b><span>minimum down for many first-time buyers</span></div><div class="q"><b>620</b><span>score most lenders still look for (no fixed agency floor)</span></div><div class="q"><b>$855,400</b><span>2027 one-unit conforming loan limit</span></div><div class="q"><b>20%</b><span>equity and your mortgage insurance can come off</span></div></div>' +
    '<h3>What credit score do you need for a conventional loan?</h3>' +
    '<p>For years the answer was a hard 620. That changed: Fannie Mae removed its fixed 620 minimum for loans approved through its automated underwriting system on November 16, 2025, and Freddie Mac made a similar change. The system now weighs your whole file: credit history, income, savings and debts.</p>' +
    '<p>In practice, most lenders still set their own minimum around 620, and a lower score usually means a higher rate. Pricing and mortgage insurance improve at each 20-point step, so going from 679 to 680, or 739 to 740, can lower your payment. Because we shop 30+ lenders, a file below 620 still has places to go. See <a href="/mortgage-basics/credit">the credit score you need for each loan type</a>.</p>' +
    '<h3>Conventional requirements at a glance</h3>' +
    '<div class="tw"><table><thead><tr><th>Requirement</th><th>Conventional loan rule</th></tr></thead><tbody>' +
    '<tr><td>Down payment</td><td>3% for many first-time buyers and for income-based programs like HomeReady and Home Possible; 5% otherwise on a primary home. Gifts from family can count.</td></tr>' +
    '<tr><td>Mortgage insurance (PMI)</td><td>Required with less than 20% down. You can ask to cancel it at 80% loan-to-value, and it ends automatically at 78% on your original payment schedule.</td></tr>' +
    '<tr><td>Debt-to-income (DTI)</td><td>Up to 50% with an automated approval; many files land between 36% and 45%.</td></tr>' +
    '<tr><td>Loan limit (2027)</td><td>$855,400 for a one-unit home in most of the country, including the Chicago area; up to $1,283,100 in high-cost areas. Larger loans are jumbo loans.</td></tr>' +
    '<tr><td>Property types</td><td>Primary homes, second homes and investment properties, 1 to 4 units. FHA and VA are for homes you live in.</td></tr>' +
    '<tr><td>Seller help</td><td>The seller can pay part of your closing costs: up to 3% of the price with less than 10% down, 6% with 10% to 25% down.</td></tr>' +
    '<tr><td>Past credit events</td><td>Usually 4 years after a Chapter 7 bankruptcy and 7 years after a foreclosure, with shorter waits in some hardship cases.</td></tr>' +
    '</tbody></table></div>' +
    '<h3>What PMI really costs</h3>' +
    '<div class="ex"><p><b>Example:</b> a $350,000 home with 5% down ($17,500) makes a $332,500 loan.</p>' +
    '<p>PMI depends mostly on your credit score and down payment. It often runs about 0.3% to 1% of the loan a year. At 0.5% that is about <b>$139 a month</b>. Unlike FHA mortgage insurance, it goes away: about 20% equity from payments, appreciation or a new appraisal, and you can ask to remove it.</p></div>' +
    '<h3>Conventional or FHA?</h3>' +
    '<ul><li><b>Conventional usually wins</b> with a score around 680 or higher, because PMI costs less at higher scores and can be removed.</li>' +
    '<li><b>FHA usually wins</b> with a lower score, a higher debt-to-income ratio or a recent credit event. See <a href="/loan-programs/fha-loans">FHA loan requirements</a>.</li>' +
    '<li>Already in an FHA loan? With about 20% equity, <a href="/fha-refinance">refinancing from FHA to conventional</a> can drop your mortgage insurance.</li></ul>' +
    '<p class="eye" style="margin-top:22px">YOUR NEXT STEP</p>' +
    '<div class="ctas"><a class="c1" href="/how-much-house-can-i-afford" data-tru-cta="conv-guide-afford">See how much house you can afford</a>' +
    '<a class="c2" href="/get-pre-approved" data-tru-cta="conv-guide-preapprove">Get pre-approved (30+ lenders)</a>' +
    '<a class="c3" href="' + BOOK + '" target="_blank" rel="noopener" data-bl="home-buyers" data-tru-cta="conv-guide-book">Schedule a free one-on-one</a></div>' +
    '<p>Buying your first home? Start with the <a href="/first-time-home-buyer">first-time buyer guide</a>.</p>' +
    '<p class="src">Sources: FHFA 2027 conforming loan limits (announced November 2026); Fannie Mae Selling Guide announcement SEL-2025-09; Homeowners Protection Act PMI rules. Lender rules can be stricter than agency rules; this is general education, not a loan approval. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 | Equal Housing Lender.</p>';

  var H1 = { fha: 'FHA Loans: 3.5% Down, Requirements and 2027 Limits', va: 'VA Home Loans: Zero Down for Veterans', conv: 'Conventional Loans: 3% Down, Credit Score and 2027 Limits' };

  function build() {
    var h1 = document.querySelector('h1');
    if (h1 && /^\s*(FHA Loans|VA Home Loans|Conventional Loans)\s*$/i.test(h1.textContent)) h1.textContent = H1[MODE];
    if (document.getElementById('tru-pg')) return true;
    var faq = document.getElementById('tru-faq');
    if (!faq) return false;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var s = document.createElement('section'); s.id = 'tru-pg'; s.innerHTML = '<div class="tru-fb tru-open">' + (MODE === 'fha' ? FHA : MODE === 'va' ? VA : CONV) + '</div>';
    faq.parentNode.insertBefore(s, faq);
    return true;
  }
  var n = 0; (function poll() { if (build()) return; if (++n < 40) setTimeout(poll, 300); })();
})();
