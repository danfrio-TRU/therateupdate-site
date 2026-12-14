/* TRU RENOVATION DEEP v1 (Dec 14, 2026) - /renovation-loans only. The page had about 940 words while its real
 Search Console queries (Nov 16-Dec 13, 2026) are comparisons at positions 20-29: fha 203k vs conventional renovation
 loan, fannie mae homestyle vs fha 203k, homestyle loan vs 203k, plus home remodel / renovation loan rates.
 Adds after "Renovation Loan Programs Compared" (#rn-cmp): "Fannie Mae HomeStyle vs FHA 203(k): Side-by-Side",
 which one wins, HomeStyle Refresh, "Renovation Loan Rates"; appends 4 FAQs to the page's FAQPage schema.
 Sources: HUD ML 2024-13 / FHA INFO 2024-44 (Limited 203(k) $75,000, 9 months; Standard $5,000 minimum, consultant,
 12 months; case numbers on/after Nov 4, 2024), Fannie Mae Selling Guide B5-3.2 (HomeStyle: 75% of the lesser of
 price + renovation or as-completed value; 1-4 unit principal, 1-unit second home and investment; 15 months; no
 teardowns), Fannie Mae SEL-2025-10 (HomeStyle Refresh: 15% of as-completed value, 6 months).
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
if(location.pathname.replace(/\/+$/,"")!=="/renovation-loans")return;
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
var FAQ=[
 ["Which is better, an FHA 203(k) or a Fannie Mae HomeStyle loan?","FHA 203(k) is usually easier to qualify for with a lower credit score or higher debt, but it is for primary homes only and FHA mortgage insurance can last for the life of the loan. HomeStyle is a conventional loan: it works for second homes and investment properties, allows more types of improvements, and its mortgage insurance can be removed at 20% equity. Comparing both side by side for your numbers is the only way to know."],
 ["Can I use a renovation loan on an investment property?","Yes with Fannie Mae HomeStyle, on a one-unit investment property or second home. FHA 203(k) loans are for homes you will live in as your primary residence."],
 ["How long do I have to finish the renovation?","Up to 9 months on a Limited 203(k), up to 12 months on a Standard 203(k), and up to 15 months on a Fannie Mae HomeStyle loan. The newer HomeStyle Refresh option for smaller projects must be finished within 6 months."],
 ["What is the Limited 203(k) maximum in 2026?","Up to $75,000 in total rehabilitation costs for FHA case numbers assigned on or after November 4, 2024. The Limited 203(k) cannot be used for structural work; bigger projects use the Standard 203(k), which has a $5,000 minimum and requires a HUD-approved consultant."]
];
var css="#tru-rn-deep,#tru-rn-rates{margin:34px 0 10px;color:#0B1B2B;font-size:17px;line-height:1.6;scroll-margin-top:110px}"+
"#tru-rn-deep h2,#tru-rn-rates h2{color:#103860;font-size:28px;font-weight:800;margin:0 0 10px}#tru-rn-deep h3,#tru-rn-rates h3{color:#103860;font-size:21px;font-weight:800;margin:24px 0 8px}"+
"#tru-rn-deep p,#tru-rn-rates p{margin:0 0 12px}#tru-rn-deep ul,#tru-rn-rates ul{padding-left:22px;margin:0 0 12px}#tru-rn-deep li,#tru-rn-rates li{margin:0 0 6px}"+
"#tru-rn-deep .rd-tw{overflow-x:auto;margin:6px 0 14px}#tru-rn-deep table{width:100%;border-collapse:collapse;font-size:15px;min-width:640px}"+
"#tru-rn-deep th,#tru-rn-deep td{border:1px solid #d9e1ea;padding:9px 10px;text-align:left;vertical-align:top}#tru-rn-deep th{background:#103860;color:#fff}#tru-rn-deep td:first-child{font-weight:700;color:#103860;background:#f5f8fb}"+
".tru-rd-cta{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 6px}.tru-rd-cta a{display:inline-block;padding:12px 18px;border-radius:10px;font-weight:800;text-decoration:none}"+
".tru-rd-p{background:#C9A227;color:#0B1B2B}.tru-rd-s{border:2px solid #103860;color:#103860;background:#fff}.tru-rd-fine{font-size:13px;color:#5a6b7b}"+
"@media(max-width:600px){#tru-rn-deep h2,#tru-rn-rates h2{font-size:24px}}";
var rows=[
 ["Loan type","FHA (government-insured)","FHA (government-insured)","Conventional (Fannie Mae)"],
 ["Down payment","3.5% with a 580+ score","3.5% with a 580+ score","As low as 3% for first-time buyers or with HomeReady; more for second homes and investment"],
 ["Who can use it","Primary residence only","Primary residence only","1-4 unit primary home, 1-unit second home or 1-unit investment property"],
 ["How much for repairs","Up to $75,000 total","At least $5,000; no set cap, but the whole loan must fit your county's FHA limit","Up to 75% of the lesser of price plus renovation, or the as-completed value"],
 ["Structural work","Not allowed","Allowed","Allowed (no full teardowns)"],
 ["Luxury items (pools, outdoor kitchens)","Not allowed","Not allowed","Allowed if permanently attached to the home"],
 ["HUD consultant","Optional","Required","Not required"],
 ["Time to finish","Up to 9 months","Up to 12 months","Up to 15 months"],
 ["Mortgage insurance","FHA MIP, often for the life of the loan with less than 10% down","FHA MIP, often for the life of the loan with less than 10% down","Private MI only above 80%, removable at 20% equity"]
];
var deep='<section id="tru-rn-deep" aria-labelledby="rd-h"><h2 id="rd-h">Fannie Mae HomeStyle vs FHA 203(k): Side-by-Side for 2026</h2>'+
'<p>Both let you buy (or refinance) a home and fix it up with one mortgage and one closing. The difference is who they are built for. Here is how the three main options line up.</p>'+
'<div class="rd-tw"><table><thead><tr><th></th><th>FHA Limited 203(k)</th><th>FHA Standard 203(k)</th><th>Fannie Mae HomeStyle</th></tr></thead><tbody>'+
rows.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td><td>'+esc(r[3])+'</td></tr>'}).join('')+'</tbody></table></div>'+
'<h3>FHA 203(k) vs conventional renovation loan: which one wins?</h3><ul>'+
'<li><b>Choose FHA 203(k)</b> if your credit score is under about 680, your debt-to-income ratio is high, or you are a first-time buyer who needs the most flexible approval.</li>'+
'<li><b>Choose HomeStyle</b> if your credit is strong, you want to renovate a second home or rental, you are adding something FHA will not finance (a pool, an outdoor kitchen), or you want mortgage insurance you can remove later.</li>'+
'<li><b>Big structural job?</b> Use the Standard 203(k) or HomeStyle. The Limited 203(k) is for repairs and updates, not structural work.</li></ul>'+
'<h3>HomeStyle Refresh: the newer option for smaller projects</h3><p>Fannie Mae\'s HomeStyle Refresh covers cosmetic and functional updates (flooring, paint, kitchens, appliances) up to 15% of the home\'s as-completed value, finished within six months. It is simpler than a full HomeStyle loan when the project is small.</p>'+
'<div class="tru-rd-cta"><a class="tru-rd-p" href="/book-a-call">Compare 203(k) vs HomeStyle for my numbers</a><a class="tru-rd-s" href="/apply-now">Apply once, compare 30+ lenders</a></div></section>';
var rates='<section id="tru-rn-rates" aria-labelledby="rr-h"><h2 id="rr-h">Renovation Loan Rates: What to Expect</h2>'+
'<p>A renovation loan is priced off the loan underneath it, so an FHA 203(k) follows FHA rates and a HomeStyle loan follows conventional rates. Expect the rate or fees to run a little higher than a standard purchase loan, because the lender manages the repair escrow and the draws to your contractor.</p><ul>'+
'<li><b>Compare the APR, not just the rate.</b> It includes the consultant, inspection and draw fees.</li>'+
'<li><b>Get the contractor bid early.</b> The appraisal is based on the as-completed value, so a clear bid gets you a better number.</li>'+
'<li><b>Keep a contingency.</b> Lenders often build in a reserve for surprises, and older homes usually have them.</li></ul>'+
'<div class="tru-rd-cta"><a class="tru-rd-p" href="/todays-rates">See today\'s mortgage rates</a><a class="tru-rd-s" href="/rate-watch">Set a free rate alert</a><a class="tru-rd-s" href="/book-a-call">Book a free call</a></div>'+
'<p class="tru-rd-fine">Not all borrowers qualify. Loan amount, rate and terms depend on credit, income, property value and lender guidelines. Mortgage products are originated by PBT Bancorp, NMLS #257781. Dan Frio, NMLS #246527.</p></section>';
function addSchema(){var ss=document.querySelectorAll('script[type="application/ld+json"]');for(var i=0;i<ss.length;i++){var j;try{j=JSON.parse(ss[i].textContent)}catch(e){continue}var g=j["@graph"]||[j],f=null;for(var k=0;k<g.length;k++)if(g[k]["@type"]==="FAQPage")f=g[k];if(!f)continue;var have=(f.mainEntity||[]).map(function(q){return q.name});FAQ.forEach(function(q){if(have.indexOf(q[0])<0)f.mainEntity.push({"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}})});ss[i].textContent=JSON.stringify(j);return}
 var s=document.createElement("script");s.type="application/ld+json";s.textContent=JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":FAQ.map(function(q){return {"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}}})});document.head.appendChild(s)}
function faqHtml(){return FAQ.map(function(q){return '<h3 style="color:#103860;font-size:19px;font-weight:800;margin:18px 0 6px">'+esc(q[0])+'</h3><p>'+esc(q[1])+'</p>'}).join('')}
function frag(h){var d=document.createElement("div");d.innerHTML=h;var f=document.createDocumentFragment();while(d.firstChild)f.appendChild(d.firstChild);return f}
function run(){if(document.getElementById("tru-rn-deep"))return true;var how=document.getElementById("rn-how");if(!how)return false;
 var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
 how.parentNode.insertBefore(frag(deep+rates),how);
 var fq=document.getElementById("rn-faq");if(fq){var box=document.createElement("div");box.innerHTML=faqHtml();var nx=fq.nextElementSibling;
  var last=fq;while(nx&&nx.tagName!=="H2"){last=nx;nx=nx.nextElementSibling}last.parentNode.insertBefore(box,last.nextSibling)}
 addSchema();return true}
var n=0,iv=setInterval(function(){if(run()||++n>60)clearInterval(iv)},200);
}();
