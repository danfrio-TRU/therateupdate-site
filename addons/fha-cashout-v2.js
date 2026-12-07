/* TRU FHA CASHOUT v2 (Dec 7, 2026) - /fha-refinance only. v2 aligns the guidelines with current HUD rules: payment history per Handbook 4000.1 (within the month due for 12 months, 6-payment minimum), annual MIP per ML 2023-05 (0.50%/0.70%, 11 years at 80% LTV), ML 2026-11 credit score models (eff. Jan 1, 2027) and ML 2026-14 child support rule (eff. Mar 18, 2027).
 Adds "FHA Cash-Out Refinance: 2026 Rules, Limits and Costs" after "Your three options", aimed at the page's
 biggest Search Console queries (fha cash out refinance, fha cash out, fha cash-out plan / facop, fha cash out
 refinance rates/calculator, fha vs conventional refinance), and appends its 4 visible FAQs to the page's
 existing FAQPage schema. Sources: HUD Handbook 4000.1, HUD Mortgagee Letter 2019-11 (80% max LTV),
 HUD 2026 and 2027 FHA loan limit announcements, ML 2023-05 (MIP), ML 2026-11 (credit score models), ML 2026-14 (child support).
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
if(location.pathname.replace(/\/+$/,"")!=="/fha-refinance")return;
var FAQ=[
 ["Is the FHA Cash-Out Plan legit?","The FHA cash-out refinance is a real HUD program (lenders sometimes call it FACOP). It is not new, and it is not a special government relief plan. Ads that present it as a new plan are lender marketing. Any FHA-approved lender can offer it, so compare offers and check the fees on your Loan Estimate before you sign."],
 ["How long do I have to own my home before an FHA cash-out refinance?","At least one borrower must have owned the home and lived in it as their primary residence for the 12 months before the FHA case number is assigned. Every mortgage payment in that time must have been made within the month it was due, and the current mortgage needs at least six payments. Inherited homes have an exception."],
 ["How much can I take out with an FHA cash-out refinance?","Up to 80% of your home's appraised value, minus what you owe now, and the new loan must fit under your county's FHA loan limit. On a $400,000 home with a $220,000 balance, that is up to $100,000 before closing costs."],
 ["Is an FHA or a conventional cash-out refinance cheaper?","With strong credit and 20% equity left, a conventional cash-out usually costs less because it has no mortgage insurance. With a lower credit score or higher debt-to-income ratio, FHA can be easier to qualify for and sometimes carries a lower rate, even after mortgage insurance. Comparing both side by side is the only way to know."]
];
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
var css="#tru-fha-cashout{margin:34px 0 10px;color:#0B1B2B;font-size:17px;line-height:1.6}#tru-fha-cashout h2{color:#103860;font-size:28px;font-weight:800;margin:0 0 10px}#tru-fha-cashout h3{color:#103860;font-size:21px;font-weight:800;margin:24px 0 8px}#tru-fha-cashout p{margin:0 0 12px}#tru-fha-cashout ul{padding-left:22px;margin:0 0 12px}#tru-fha-cashout li{margin:0 0 6px}#tru-fha-cashout .fco-ex{display:grid;grid-template-columns:1fr auto;gap:6px 18px;max-width:460px;background:#f5f8fb;border:1px solid #d9e1ea;border-left:4px solid #C9A227;border-radius:10px;padding:14px 18px;margin:6px 0 14px;font-size:16px}#tru-fha-cashout .fco-ex b{color:#103860}#tru-fha-cashout .fco-tw{overflow-x:auto;margin:6px 0 14px}#tru-fha-cashout table{width:100%;border-collapse:collapse;font-size:15px;min-width:520px}#tru-fha-cashout th,#tru-fha-cashout td{border:1px solid #d9e1ea;padding:9px 10px;text-align:left;vertical-align:top}#tru-fha-cashout th{background:#103860;color:#fff}#tru-fha-cashout .fco-cta{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 6px}#tru-fha-cashout .fco-cta a{display:inline-block;padding:12px 18px;border-radius:10px;font-weight:800;text-decoration:none}#tru-fha-cashout .fco-p{background:#C9A227;color:#0B1B2B}#tru-fha-cashout .fco-s{border:2px solid #103860;color:#103860;background:#fff}#tru-fha-cashout .fco-fine{font-size:13px;color:#5a6b7b}";
var html='<section id="tru-fha-cashout" aria-labelledby="fco-h">'+
'<h2 id="fco-h">FHA Cash-Out Refinance: 2026 Rules, Limits and Costs</h2>'+
'<p>An FHA cash-out refinance replaces your current mortgage with a new, larger FHA loan and pays you the difference in cash. You can use the money for anything, such as paying off credit cards, a remodel or tuition. You do not need an FHA loan today: any mortgage, or a home you own free and clear, can be refinanced into an FHA cash-out.</p>'+
'<h3>How much cash can you take out?</h3>'+
'<p>FHA caps a cash-out refinance at <strong>80% of your home\'s appraised value</strong>. Your current balance is paid off from that amount, and the rest comes to you before closing costs.</p>'+
'<div class="fco-ex"><span>Home value</span><b>$400,000</b><span>80% maximum new loan</span><b>$320,000</b><span>Current mortgage balance</span><b>&minus;$220,000</b><span>Cash before closing costs</span><b>$100,000</b></div>'+
'<p>The new loan also has to fit under your county\'s FHA loan limit. For a one-unit home, 2026 limits run from $541,287 in most counties to $1,249,125 in high-cost areas. For FHA case numbers assigned on or after January 1, 2027, they rise to $556,010 and $1,283,100. The 1.75% upfront mortgage insurance premium can be added to the loan.</p>'+
'<h3>FHA cash-out refinance requirements</h3><ul>'+
'<li><strong>12 months in the home.</strong> At least one borrower must have owned and lived in it as their primary residence for the 12 months before the FHA case number is assigned; the lender confirms it with employment records or utility bills. Inherited homes have an exception.</li>'+
'<li><strong>Clean mortgage payment history.</strong> Every mortgage payment made within the month it was due for the past 12 months (or since you got the loan, if newer), and at least six payments made on the mortgage being paid off.</li>'+
'<li><strong>80% maximum loan-to-value,</strong> based on a new FHA appraisal.</li>'+
'<li><strong>Credit.</strong> FHA\'s minimum decision credit score is 500, but most lenders set their own cash-out minimum between 580 and 620. A tri-merge credit report is still required. For FHA case numbers assigned on or after January 1, 2027, lenders can use FICO 10T and VantageScore 4.0 in addition to Classic FICO; the 500 minimum does not change.</li>'+
'<li><strong>Full income and debt review.</strong> Unlike a Streamline, income is verified and your debt-to-income ratio has to fit the guidelines.</li>'+
'<li><strong>Child support (starting March 18, 2027).</strong> Borrowers with delinquent child support that is subject to federal offset are not eligible until it is resolved.</li><li><strong>Occupying borrowers only.</strong> A non-occupant co-borrower\'s income cannot be used to qualify.</li>'+
'<li><strong>Primary residences only,</strong> one to four units. Second homes and rentals do not qualify.</li></ul>'+
'<h3>What an FHA cash-out refinance costs</h3><ul>'+
'<li><strong>Upfront mortgage insurance:</strong> 1.75% of the loan amount, usually added to the loan.</li>'+
'<li><strong>Annual mortgage insurance:</strong> on a 30-year cash-out loan at 80% loan-to-value, 0.50% of the balance per year for base loans up to $726,200 and 0.70% above that, paid monthly. On a 15-year term up to $726,200 it is 0.15%. At 80% loan-to-value it ends after 11 years instead of lasting the life of the loan.</li>'+
'<li><strong>Closing costs:</strong> appraisal, title, recording and lender fees, often 2% to 5% of the loan. They can usually be paid from the cash you take out.</li></ul>'+
'<h3>FHA cash-out vs. conventional cash-out</h3><div class="fco-tw"><table><thead><tr><th></th><th>FHA cash-out</th><th>Conventional cash-out</th></tr></thead><tbody>'+
'<tr><td><strong>Maximum loan-to-value</strong></td><td>80%</td><td>80% (one-unit primary home)</td></tr>'+
'<tr><td><strong>Mortgage insurance</strong></td><td>1.75% upfront plus 0.50% a year (0.70% over $726,200) for 11 years</td><td>None at 80% or less</td></tr>'+
'<tr><td><strong>Credit score</strong></td><td>More flexible, often 580 to 620 minimum</td><td>Usually 620 minimum, best pricing around 740+</td></tr>'+
'<tr><td><strong>Debt-to-income</strong></td><td>More room for higher ratios</td><td>Stricter</td></tr>'+
'<tr><td><strong>Usually best for</strong></td><td>Lower scores or higher debts</td><td>Strong credit and plenty of equity</td></tr>'+
'</tbody></table></div>'+
'<p>Because I compare 30+ lenders on one application, I can price both side by side so you see which one actually costs less for your situation.</p>'+
'<h3>Is the "FHA Cash-Out Plan" legit?</h3>'+
'<p>The program is real. "FHA cash-out plan" and FACOP are just names for the standard FHA cash-out refinance in HUD\'s handbook. What is not real is the idea of a new government relief plan: ads that frame it that way are lender marketing. Any FHA-approved lender can offer it, so get more than one quote and have the fees on your Loan Estimate checked. My <a href="/loan-estimate-review">free Loan Estimate review</a> will tell you if they are fair.</p>'+
'<h3>FHA cash-out refinance questions</h3>'+
FAQ.map(function(q){return '<h4 style="color:#103860;font-size:18px;font-weight:800;margin:16px 0 6px">'+esc(q[0])+'</h4><p>'+esc(q[1])+'</p>'}).join('')+
'<div class="fco-cta"><a class="fco-p" href="#tru-fhacalc">Run my FHA cash-out numbers</a><a class="fco-s" href="/book-a-call">Book a free call</a><a class="fco-s" href="/apply-now">Apply once, compare 30+ lenders</a></div>'+
'<p class="fco-fine">Not all borrowers qualify. Loan amount, rate and terms depend on credit, income, property value and lender guidelines. Examples are illustrations, not a loan offer. Mortgage products are originated by PBT Bancorp, NMLS #257781. Dan Frio, NMLS #246527.</p>'+
'</section>';
function addSchema(){var ss=document.querySelectorAll('script[type="application/ld+json"]');for(var i=0;i<ss.length;i++){var j;try{j=JSON.parse(ss[i].textContent)}catch(e){continue}var g=j["@graph"]||[j],faq=null;for(var k=0;k<g.length;k++)if(g[k]["@type"]==="FAQPage")faq=g[k];if(!faq)continue;var have=(faq.mainEntity||[]).map(function(q){return q.name});FAQ.forEach(function(q){if(have.indexOf(q[0])<0)faq.mainEntity.push({"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}})});ss[i].textContent=JSON.stringify(j);return true}
 var s=document.createElement("script");s.type="application/ld+json";s.textContent=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQ.map(function(q){return {"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}}})});document.head.appendChild(s);return true}
function insert(){if(document.getElementById("tru-fha-cashout"))return true;var hs=document.querySelectorAll("#tru-fha-refi h2"),after=null;for(var i=0;i<hs.length;i++){if(/what most fha homeowners/i.test(hs[i].textContent)){after=hs[i];break}}if(!after)return false;
 var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
 var w=document.createElement("div");w.innerHTML=html;after.parentNode.insertBefore(w.firstChild,after);addSchema();return true}
var n=0,iv=setInterval(function(){if(insert()||++n>60)clearInterval(iv)},200);
}();
