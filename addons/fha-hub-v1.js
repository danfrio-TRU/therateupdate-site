/* TRU FHA HUB v1 (Dec 14, 2026) - /fha-refinance only. Turns the page into the FHA refinance hub for its
 Search Console queries (Nov 16-Dec 13, 2026: fha cash out refinance 366 impr pos 16.9, fha streamline refinance
 129 / 14.2, refinance fha to conventional 121 / 11.9, fha refinance 117 / 14.6, can you refinance an fha loan
 113 / 17.9, fha streamline refinance rates 111 / 17.1, fha streamline refinance closing costs 72 / 21.3).
 Adds: a quick answer + "On this page" menu under the H1; "FHA Streamline Refinance: Requirements, Rates and
 Closing Costs"; "Refinance From FHA to Conventional"; "FHA Refinance Rates Today"; 5 FAQs appended to the page's
 FAQPage schema. Works with TRU FHA CASHOUT v2 (new sections go after #tru-fha-cashout). H2 wording contains
 "streamline"/"conventional" so TRU FOLD v5 keeps them open on desktop.
 Sources: HUD Handbook 4000.1 (streamline seasoning 210 days / 6 payments, net tangible benefit, maximum mortgage,
 $500 cash-back limit, closing costs not financed), HUD UFMIP refund schedule, ML 2013-04 (MIP duration),
 ML 2015-01 / ML 2023-05 (MIP rates). Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
if(location.pathname.replace(/\/+$/,"")!=="/fha-refinance")return;
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
var FAQ=[
 ["Can you refinance an FHA loan?","Yes. You have three ways: an FHA Streamline refinance to lower your rate with no appraisal or income paperwork, an FHA cash-out refinance to take up to 80% of your home's value, or a conventional refinance that can remove FHA mortgage insurance. The right one depends on your equity, your credit and why you want to refinance."],
 ["How soon can I refinance an FHA loan?","For an FHA Streamline, at least 210 days must have passed since you closed your current FHA loan and you must have made at least six payments. For an FHA cash-out, you must have owned and lived in the home for the 12 months before the case number is assigned. A conventional refinance has its own timing rules by program."],
 ["What are FHA Streamline closing costs, and can I roll them into the loan?","FHA does not allow closing costs to be added to the new loan amount on a Streamline refinance. You either pay them at closing or choose a slightly higher rate so the lender credit covers them, often called a no-cost Streamline. Your Loan Estimate shows the exact amount, and I will review it for free."],
 ["Does an FHA Streamline need an appraisal or income verification?","The non-credit qualifying FHA Streamline does not require an appraisal, income verification or employment verification. The lender still reviews your mortgage payment history, and the refinance must lower your combined rate (interest plus annual mortgage insurance) by at least half a percentage point on a fixed-to-fixed refinance."],
 ["Can I refinance from FHA to conventional to get rid of mortgage insurance?","Yes, and it is the main way out of FHA mortgage insurance that lasts for the life of the loan. With 20% equity a conventional loan has no mortgage insurance at all. With less equity you pay private mortgage insurance, but it can be removed once you reach 20% equity and ends automatically at 22% on the original schedule."]
];
var C="#tru-fha-hub";
var css="#tru-fha-qa{background:#f5f8fb;border:1px solid #d9e1ea;border-left:5px solid #C9A227;border-radius:12px;padding:16px 20px;margin:14px 0 18px;color:#0B1B2B;font-size:17px;line-height:1.55}"+
"#tru-fha-qa b{color:#103860}#tru-fha-qa p{margin:0 0 10px}#tru-fha-qa nav{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}"+
"#tru-fha-qa nav a{display:inline-block;padding:7px 12px;border:1.5px solid #103860;border-radius:999px;color:#103860;font-weight:700;font-size:14px;text-decoration:none;background:#fff}"+
"#tru-fha-qa nav a:hover{background:#103860;color:#fff}"+
".tru-fhah{margin:34px 0 10px;color:#0B1B2B;font-size:17px;line-height:1.6;scroll-margin-top:110px}.tru-fhah h2{color:#103860;font-size:28px;font-weight:800;margin:0 0 10px}"+
".tru-fhah h3{color:#103860;font-size:21px;font-weight:800;margin:24px 0 8px}.tru-fhah p{margin:0 0 12px}.tru-fhah ul{padding-left:22px;margin:0 0 12px}.tru-fhah li{margin:0 0 6px}"+
".tru-fhah .fh-tw{overflow-x:auto;margin:6px 0 14px}.tru-fhah table{width:100%;border-collapse:collapse;font-size:15px;min-width:460px}"+
".tru-fhah th,.tru-fhah td{border:1px solid #d9e1ea;padding:9px 10px;text-align:left;vertical-align:top}.tru-fhah th{background:#103860;color:#fff}"+
".tru-fhah .fh-ex{background:#f5f8fb;border:1px solid #d9e1ea;border-left:4px solid #C9A227;border-radius:10px;padding:14px 18px;margin:6px 0 14px;font-size:16px}"+
".tru-fhah .fh-cta{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 6px}.tru-fhah .fh-cta a{display:inline-block;padding:12px 18px;border-radius:10px;font-weight:800;text-decoration:none}"+
".tru-fhah .fh-p{background:#C9A227;color:#0B1B2B}.tru-fhah .fh-s{border:2px solid #103860;color:#103860;background:#fff}.tru-fhah .fh-fine{font-size:13px;color:#5a6b7b}"+
"@media(max-width:600px){.tru-fhah h2{font-size:24px}#tru-fha-qa{padding:14px}}";
var qa='<div id="tru-fha-qa"><p><b>Can you refinance an FHA loan? Yes, three ways.</b> An <b>FHA Streamline</b> lowers your rate with no appraisal or income paperwork. An <b>FHA cash-out</b> lets you borrow up to 80% of your home\'s value. A <b>conventional refinance</b> can remove FHA mortgage insurance for good. The right one depends on your equity, your credit and why you are refinancing.</p>'+
'<nav aria-label="On this page"><a href="#tru-fhacalc">Calculator</a><a href="#tru-fha-cashout">FHA cash-out</a><a href="#fha-streamline">FHA Streamline</a><a href="#fha-to-conventional">FHA to conventional</a><a href="#fha-refi-rates">Rates</a><a href="#fha-refi-faq">FAQs</a></nav></div>';
var fine='<p class="fh-fine">Not all borrowers qualify. Loan amount, rate and terms depend on credit, income, property value and lender guidelines. Examples are illustrations, not a loan offer. Mortgage products are originated by PBT Bancorp, NMLS #257781. Dan Frio, NMLS #246527.</p>';
var stream='<section id="fha-streamline" class="tru-fhah" aria-labelledby="fhs-h"><h2 id="fhs-h">FHA Streamline Refinance: Requirements, Rates and Closing Costs</h2>'+
'<p>The FHA Streamline is the fastest way to lower the rate on an FHA loan you already have. There is no appraisal, and on the non-credit qualifying version there is no income or employment verification. Here is what it takes.</p>'+
'<h3>FHA Streamline requirements</h3><ul>'+
'<li><b>Your current loan is FHA-insured and current</b> on the day you apply.</li>'+
'<li><b>Seasoning:</b> at least 210 days since you closed your current FHA loan, and at least six payments made.</li>'+
'<li><b>Payment history:</b> your payments need to be on time for the last six months, and lenders allow very few late payments in the year before that.</li>'+
'<li><b>Net tangible benefit:</b> on a fixed-to-fixed refinance, your combined rate (interest rate plus annual mortgage insurance) must drop by at least 0.5 percentage points. Moving from an adjustable rate to a fixed rate has its own test.</li>'+
'<li><b>Cash back:</b> no more than $500 at closing. If you need real cash, see the FHA cash-out section above.</li></ul>'+
'<h3>How much can the new loan be?</h3><p>Without an appraisal, the new loan is capped at your current principal balance, minus any refund of your old upfront mortgage insurance, plus the new upfront premium. The term can be up to 30 years.</p>'+
'<h3>FHA Streamline closing costs</h3><p>FHA does not let closing costs be added to a Streamline loan amount. You have two choices: pay them at closing, or take a slightly higher rate so the lender credit covers them (often called a <b>no-cost Streamline</b>). The second option only makes sense if the new rate still saves you money every month. Your Loan Estimate shows the exact numbers, and my <a href="/loan-estimate-review">free Loan Estimate review</a> will tell you if they are fair.</p>'+
'<h3>The upfront mortgage insurance refund</h3><p>If you refinance into a new FHA loan within three years of closing the old one, HUD credits part of the upfront mortgage insurance (UFMIP) you already paid against the new one. The refund shrinks a little every month:</p>'+
'<div class="fh-tw"><table><thead><tr><th>Months since you closed</th><th>Refund of your old UFMIP</th></tr></thead><tbody>'+
'<tr><td>7 (earliest a Streamline can close)</td><td>About 68%</td></tr><tr><td>14</td><td>About 54%</td></tr><tr><td>16</td><td>About 50%</td></tr><tr><td>36</td><td>10%, the last month with a refund</td></tr></tbody></table></div>'+
'<p>Loans endorsed on or before May 31, 2009 can Streamline with a 0.01% upfront premium and a 0.55% annual premium, which is far below today\'s rates.</p>'+
'<div class="fh-cta"><a class="fh-p" href="/fha-streamline-calculator">Run the FHA Streamline calculator</a><a class="fh-s" href="/book-a-call">Book a free call</a><a class="fh-s" href="/apply-now">Apply once, compare 30+ lenders</a></div></section>';
var conv='<section id="fha-to-conventional" class="tru-fhah" aria-labelledby="fhc-h"><h2 id="fhc-h">Refinance From FHA to Conventional: When Dropping Mortgage Insurance Pays</h2>'+
'<p>If you put less than 10% down on an FHA loan with a case number from June 3, 2013 or later, your annual mortgage insurance stays for the life of the loan. With 10% or more down, it stays for 11 years. Refinancing into a conventional loan is the main way to get rid of it sooner.</p>'+
'<div class="fh-ex"><b>Example:</b> on a $300,000 balance, FHA annual mortgage insurance of 0.55% costs about $137 a month. If a conventional refinance with 20% equity has a similar rate, that is about $137 a month back in your pocket, before closing costs.</div>'+
'<h3>When FHA to conventional makes sense</h3><ul>'+
'<li><b>You have about 20% equity.</b> A conventional loan at 80% of your home\'s value has no mortgage insurance at all.</li>'+
'<li><b>Less equity can still work.</b> You pay private mortgage insurance, but you can ask to remove it once you reach 20% equity, and it ends automatically at 22% on the original schedule.</li>'+
'<li><b>Your credit has improved.</b> Conventional pricing rewards higher scores more than FHA does.</li>'+
'<li><b>The math breaks even soon enough.</b> Divide your closing costs by your monthly savings. If you will be in the home longer than that many months, it usually pays. My <a href="/mortgage-basics/refinance">refinance break-even calculator</a> does it for you.</li></ul>'+
'<p>If you only need cash and like your current rate, a HELOC can be cheaper than refinancing the whole loan. See <a href="/homeowners">your options as a homeowner</a>.</p>'+
'<div class="fh-cta"><a class="fh-p" href="/mortgage-basics/refinance">Run my break-even numbers</a><a class="fh-s" href="/book-a-call">Book a free call</a></div></section>';
var rates='<section id="fha-refi-rates" class="tru-fhah" aria-labelledby="fhr-h"><h2 id="fhr-h">FHA Refinance Rates Today</h2>'+
'<p>FHA rates often look lower than conventional rates on paper, but the rate is only part of the cost. Compare the APR and the mortgage insurance on both, and look at the total monthly payment. Because I compare 30+ lenders with one application and one credit pull, you see FHA Streamline, FHA cash-out and conventional offers side by side.</p>'+
'<div class="fh-cta"><a class="fh-p" href="/refinance-rates">See today\'s refinance rates</a><a class="fh-s" href="/rate-watch">Set a free rate alert</a><a class="fh-s" href="/todays-rates">Today\'s mortgage rates</a></div></section>';
var faq='<section id="fha-refi-faq" class="tru-fhah" aria-labelledby="fhq-h"><h2 id="fhq-h">FHA Refinance Questions</h2>'+
FAQ.map(function(q){return '<h3 style="font-size:19px">'+esc(q[0])+'</h3><p>'+esc(q[1])+'</p>'}).join('')+fine+'</section>';
function addSchema(){var ss=document.querySelectorAll('script[type="application/ld+json"]');for(var i=0;i<ss.length;i++){var j;try{j=JSON.parse(ss[i].textContent)}catch(e){continue}var g=j["@graph"]||[j],f=null;for(var k=0;k<g.length;k++)if(g[k]["@type"]==="FAQPage")f=g[k];if(!f)continue;var have=(f.mainEntity||[]).map(function(q){return q.name});FAQ.forEach(function(q){if(have.indexOf(q[0])<0)f.mainEntity.push({"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}})});ss[i].textContent=JSON.stringify(j);return}
 var s=document.createElement("script");s.type="application/ld+json";s.textContent=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQ.map(function(q){return {"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}}})});document.head.appendChild(s)}
var done={qa:false,body:false},t0=Date.now();
function frag(h){var d=document.createElement("div");d.innerHTML=h;var f=document.createDocumentFragment();while(d.firstChild)f.appendChild(d.firstChild);return f}
function run(){
 if(!document.getElementById("tru-fha-hub-css")){var st=document.createElement("style");st.id="tru-fha-hub-css";st.textContent=css;document.head.appendChild(st)}
 if(!done.qa){var h1=document.querySelector("#tru-fha-refi h1")||document.querySelector("h1");
  if(h1&&h1.textContent.trim()){h1.textContent="FHA Refinance: Cash-Out, Streamline and Conventional Options";h1.parentNode.insertBefore(frag(qa),h1.nextSibling);done.qa=true}}
 if(!done.body){var co=document.getElementById("tru-fha-cashout"),anchor=null,before=true;
  if(co){anchor=co;before=false}else if(Date.now()-t0>6000){var hs=document.querySelectorAll("#tru-fha-refi h2");for(var i=0;i<hs.length;i++)if(/what most fha homeowners/i.test(hs[i].textContent)){anchor=hs[i];break}}
  if(anchor){var f=frag(stream+conv+rates);if(before)anchor.parentNode.insertBefore(f,anchor);else anchor.parentNode.insertBefore(f,anchor.nextSibling);
   var nx=document.getElementById("tru-fha-refi")||document.querySelector("main")||document.body;var ys=null;[].forEach.call(document.querySelectorAll("h2"),function(h){if(/your next step/i.test(h.textContent)&&!ys)ys=h});
   if(ys&&ys.parentNode)ys.parentNode.insertBefore(frag(faq),ys);else (document.getElementById("fha-refi-rates")).insertAdjacentHTML("afterend",faq);
   addSchema();done.body=true}}
 return done.qa&&done.body}
var n=0,iv=setInterval(function(){if(run()||++n>60)clearInterval(iv)},200);
}();
