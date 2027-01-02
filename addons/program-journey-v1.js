/* TRU v159 | Jan 1, 2027. Scoped product metadata, contextual links and local-only payment comparison. No rate feeds or application flows altered. */
(function(){
'use strict';
var p=location.pathname.replace(/\/+$/,'')||'/';
var records=[["/loan-programs/conventional-loans","Conventional Loan Requirements 2027: Credit Score, 3% Down","Explore conventional mortgage requirements, down payment options, PMI and 2027 loan limits. Estimate affordability and compare FHA or conventional loans.","Compare conventional with other paths","Compare how your down payment, mortgage insurance and payment could differ before selecting a loan.",["Compare all mortgage programs","/loan-programs"],["Estimate monthly payment","/mortgage-payment-calculator"],["Explore down payment help","/down-payment-assistance"],"#tru-faq"],["/loan-programs/fha-loans","FHA Loan Requirements 2027: 3.5% Down, Limits, MIP","Explore FHA loan requirements, down payment, credit, mortgage insurance and 2027 loan limits. Compare loan options and estimate your payment.","Buying with FHA? Compare the full cost","Consider both your monthly payment and cash needed at closing, including mortgage insurance.",["Estimate mortgage payment","/mortgage-payment-calculator"],["Explore closing costs","/mortgage-basics/closing-costs"],["Already have FHA? Streamline refinance","/fha-streamline-calculator"],"#tru-faq"],["/loan-programs/va-loans","VA Loans: 0% Down Home Loans for Veterans (2027)","Explore VA home loan eligibility, funding fees, zero-down options for eligible borrowers and the free VA funding fee calculator.","Compare your VA mortgage options","Use the eligibility and funding-fee calculator above, then review the payment, closing costs and other programs available to you.",["Compare loan programs","/loan-programs"],["Learn about closing costs","/mortgage-basics/closing-costs"],["Review a Loan Estimate","/loan-estimate-review"],"#tru-faq"],["/loan-programs/jumbo-loans","Jumbo Loans 2027: Mortgage Requirements & Limits","Explore jumbo mortgage eligibility, 2027 conforming loan limits and financing for higher-priced homes. Estimate affordability and compare loan options.","Run your jumbo mortgage numbers","Compare estimated payment, closing costs and the alternatives to a jumbo loan for your price range.",["Compare loan programs","/loan-programs"],["Estimate mortgage payment","/mortgage-payment-calculator"],["Review a Loan Estimate","/loan-estimate-review"],"#tru-faq"],["/dscr-loans","DSCR Loans 2027: Rental Property & DSCR Calculator","Explore DSCR loans for rental property investors, including 1–8 unit financing options. Estimate rent coverage and compare program requirements.","Explore DSCR by property and loan goal","The applicable program depends on property type, rental income and the purpose of financing. Review the specific program before applying.",["5–8 unit program guidelines","/dscr-5-8-units"],["Explore DSCR cash-out refinancing","/dscr-cash-out-refinance"],["All investor options","/investors"],"#tru-dscr-faq"],["/bank-statement-loans","Bank Statement Loans 2027: Self-Employed Mortgages","Self-employed? Explore bank statement mortgages, estimate qualifying income with the calculator and compare alternate documentation loan programs.","Prepare for a self-employed mortgage","Compare documentation paths, estimate the monthly payment, and contact an advisor to review what documentation your situation requires.",["Estimate monthly payment","/mortgage-payment-calculator"],["Mortgage application checklist","/mortgage-basics/application-checklist"],["Free mortgage calculators","/mortgage-calculators"],"Bank Statement Loan Questions"],["/reverse-mortgage","Reverse Mortgage 2027: HECM Calculator, Costs & Risks","Learn how reverse mortgages work, who may qualify, the costs and borrower obligations. Estimate proceeds and compare HECM and purchase options.","Compare home equity options","Review costs, borrower obligations and effects on available home equity before choosing a reverse mortgage or another way to access equity.",["Compare homeowner options","/homeowner-options"],["Estimate reverse mortgage proceeds","/reverse-mortgage-calculator"],["Review mortgage education guides","/mortgage-basics"],"#tru-next"],["/down-payment-assistance","Down Payment Assistance 2027: Grants & Homebuyer Help","Explore down payment assistance, grants and second mortgages for eligible buyers. Learn how assistance works and estimate home affordability.","Plan the cash needed to buy a home","Assistance eligibility and repayment terms vary. Compare the payment and total cash needed at closing, not just the down payment.",["Explore down payment strategies","/down-payment-strategies"],["Learn about closing costs","/mortgage-basics/closing-costs"],["Compare mortgage programs","/loan-programs"],"Down Payment Assistance Questions"],["/wealth-builder","Wealth Builder Mortgage: First-Lien HELOC Calculator","Compare a first-lien HELOC with your current mortgage using the Wealth Builder calculator. Estimate payoff scenarios, interest costs and risks; results vary.","Compare the strategy with your current mortgage","Payoff estimates depend on your rate terms, fees, cash flow and spending. A shorter payoff is not guaranteed. Compare the costs and risks of alternatives before changing your mortgage.",["Compare refinance scenarios","/refinance-calculator"],["Explore home equity options","/homeowner-options"],["Review a Loan Estimate","/loan-estimate-review"],"#wb3-next"],["/no-income-documentation-mortgage","No Income Verification Mortgage 2027: Options & Rules","Explore alternative documentation mortgage options for eligible borrowers. Compare no-income-documentation, bank statement and other loan programs.","Compare alternative documentation paths","Program availability, pricing and qualification are specific to the borrower and property. Compare actual terms and upfront costs before choosing a path.",["Compare all loan programs","/loan-programs"],["Estimate monthly payment","/mortgage-payment-calculator"],["Review a Loan Estimate","/loan-estimate-review"],"#tru-nidfaq"],["/va-refinance","VA IRRRL Calculator 2027: Streamline Refinance Rules","Estimate potential VA IRRRL refinance savings. Explore eligibility, funding fees and recoupment requirements, and compare refinance options.","Compare refinance costs and timing","Compare your existing mortgage and proposed refinance using the same assumptions, including upfront costs and the time you expect to keep the loan.",["Run refinance scenarios","/refinance-calculator"],["Track mortgage rates","/todays-rates"],["Review a Loan Estimate","/loan-estimate-review"],"VA Refinance Questions"],["/buy-before-you-sell","Buy Before You Sell: Bridge Financing & Home Equity","Explore financing for buying your next home before selling the current one. Estimate available equity and learn about program requirements and costs.","Compare your move-up financing options","Consider the cost of carrying two homes, sale timing, equity requirements and financing terms before making a non-contingent offer.",["Compare home equity options","/homeowner-options"],["Estimate mortgage payment","/mortgage-payment-calculator"],["Learn about closing costs","/mortgage-basics/closing-costs"],"#tru-next"]];
var rec=records.find(function(r){return r[0]===p;});
var isCalc=p==='/mortgage-calculators';
if(!rec&&!isCalc)return;
function el(tag,text,cls){var e=document.createElement(tag);if(text!==null&&text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function meta(){
 if(!rec)return;
 var title=rec[1]+' | The Rate Update',desc=rec[2];
 if(document.title!==title)document.title=title;
 document.querySelectorAll('meta[property="og:title"],meta[name="twitter:title"]').forEach(function(e){if(e.content!==title)e.content=title;});
 var m=document.querySelector('meta[name="description"]');if(!m){m=el('meta');m.name='description';document.head.appendChild(m);}if(m.content!==desc)m.content=desc;
 document.querySelectorAll('meta[property="og:description"],meta[name="twitter:description"]').forEach(function(e){if(e.content!==desc)e.content=desc;});
}
function styles(){
 if(document.getElementById('tru-program-159-css'))return;
 var s=el('style');s.id='tru-program-159-css';s.textContent=[
 '#tru-program-159,#tru-payment-compare-159{box-sizing:border-box;max-width:1080px;width:100%;margin:20px auto;padding:18px;border:1px solid #cbd8e4;border-radius:12px;border-left:4px solid #d4a24a;background:#f5f8fc;color:#103860;text-align:left;overflow-wrap:anywhere}',
 '#tru-program-159 h2,#tru-payment-compare-159 h2{color:#103860!important;margin:0 0 8px!important;font:800 22px/1.3 Roboto,Arial,sans-serif!important;text-align:left!important}',
 '#tru-program-159 p,#tru-payment-compare-159 p{color:#33475b;font:400 15px/1.5 Roboto,Arial,sans-serif;margin:0 0 12px!important}',
 '#tru-program-159 .tru-p159-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
 '#tru-program-159 a{display:flex;align-items:center;box-sizing:border-box;padding:10px 12px;min-height:44px;border:1px solid #a8bfd4;border-radius:7px;color:#103860!important;background:#fff;font:700 14px/1.35 Roboto,Arial,sans-serif;text-decoration:none!important}',
 '#tru-program-159 a:hover,#tru-program-159 a:focus-visible,#tru-payment-compare-159 input:focus-visible,#tru-payment-compare-159 select:focus-visible{outline:2px solid #d4a24a;outline-offset:2px}',
 '#tru-payment-compare-159 .tru-pc-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:12px 0}',
 '#tru-payment-compare-159 .tru-pc-panel{min-width:0;background:#fff;border:1px solid #cbd8e4;padding:14px;border-radius:8px}',
 '#tru-payment-compare-159 label{display:block;margin:8px 0 4px;color:#103860;font:700 14px/1.35 Roboto,Arial,sans-serif}',
 '#tru-payment-compare-159 input,#tru-payment-compare-159 select{box-sizing:border-box;width:100%;max-width:100%;min-width:0;border:1px solid #a8bfd4;border-radius:6px;padding:9px;background:white;color:#103860;font:400 16px/1.35 Roboto,Arial,sans-serif}',
 '#tru-payment-compare-159 .tru-pc-amount{max-width:360px}',
 '#tru-payment-compare-159 h3{font:800 17px/1.3 Roboto,Arial,sans-serif!important;color:#103860!important;margin:0 0 8px!important}',
 '#tru-payment-compare-159 .tru-pc-out{display:block;font:800 23px/1.2 Roboto,Arial,sans-serif;color:#103860;margin:12px 0 4px}',
 '#tru-payment-compare-159 .tru-pc-interest{display:block;font:600 14px/1.4 Roboto,Arial,sans-serif;color:#33475b}',
 '#tru-payment-compare-159 .tru-pc-diff{padding:10px;background:#e3edf6;border-radius:7px;font:700 15px/1.45 Roboto,Arial,sans-serif;color:#103860;margin:12px 0}',
 '#tru-payment-compare-159 small{display:block;color:#46596d;font:400 13px/1.45 Roboto,Arial,sans-serif}',
 '#tru-payment-compare-159 .tru-pc-link{display:inline-block;margin-top:12px;color:#103860;font-weight:700;text-decoration:underline}',
 '@media(max-width:600px){#tru-program-159,#tru-payment-compare-159{padding:12px;margin:14px auto}#tru-program-159 .tru-p159-links{grid-template-columns:1fr}#tru-payment-compare-159 .tru-pc-grid{grid-template-columns:1fr}}'
 ].join('\n');document.head.appendChild(s);
}
function links(){
 if(!rec||document.getElementById('tru-program-159'))return;
 var a=rec[8].charAt(0)==='#'?document.querySelector(rec[8]):Array.from(document.querySelectorAll('h2,h3')).find(function(e){return e.textContent.trim()===rec[8];});
 if(!a||!a.parentElement)return;
 var s=el('section');s.id='tru-program-159';s.setAttribute('aria-labelledby','tru-program-159-title');
 var h=el('h2',rec[3]);h.id='tru-program-159-title';s.appendChild(h);s.appendChild(el('p',rec[4]));
 var row=el('div',null,'tru-p159-links');
 rec.slice(5,8).forEach(function(v){var l=el('a',v[0]);l.href=v[1];l.setAttribute('data-tru-cta','program-compare-159-'+v[1].split('/').pop());row.appendChild(l);});
 s.appendChild(row);styles();a.insertAdjacentElement('beforebegin',s);
}
// Fully amortizing fixed-rate mortgage; input is percentage annual rate.
function payment(principal,annual,years){var n=years*12,r=annual/1200;if(r===0)return principal/n;return principal*r/(-Math.expm1(-n*Math.log1p(r)));}
function calc(){
 if(!isCalc||document.getElementById('tru-payment-compare-159'))return;
 var anchor=document.getElementById('tru-calc-hub');if(!anchor||!anchor.parentElement)return;
 styles();var s=el('section');s.id='tru-payment-compare-159';s.setAttribute('aria-labelledby','tru-pc-title');
 var h=el('h2','Compare Two Mortgage Payments');h.id='tru-pc-title';s.appendChild(h);
 s.appendChild(el('p','Compare two fixed-rate loan scenarios with the same principal. Enter your own rates and terms; defaults are hypothetical examples, not today’s rates.'));
 function field(parent,id,label,type,val,min,max,step){var l=el('label',label);l.htmlFor=id;parent.appendChild(l);var x=el('input');x.id=id;x.type=type;x.value=val;x.min=min;x.max=max;x.step=step;x.inputMode='decimal';parent.appendChild(x);return x;}
 var amountBox=el('div',null,'tru-pc-amount');s.appendChild(amountBox);var amount=field(amountBox,'tru-pc-amount','Loan amount ($)','number','300000','1','100000000','1000');
 var grid=el('div',null,'tru-pc-grid');s.appendChild(grid);var scenarios=[];
 ['A','B'].forEach(function(letter,i){var panel=el('div',null,'tru-pc-panel');grid.appendChild(panel);panel.appendChild(el('h3','Scenario '+letter));
 var rate=field(panel,'tru-pc-rate-'+letter,'Annual interest rate (%)','number',i?'6.5':'6','0','25','0.01');
 var lab=el('label','Loan term');lab.htmlFor='tru-pc-term-'+letter;panel.appendChild(lab);var term=el('select');term.id='tru-pc-term-'+letter;[10,15,20,25,30].forEach(function(y){var o=el('option',y+' years');o.value=y;term.appendChild(o);});term.value='30';panel.appendChild(term);
 var out=el('output','—','tru-pc-out');panel.appendChild(out);out.setAttribute('aria-label','Scenario '+letter+' estimated monthly principal and interest');panel.appendChild(el('small','Monthly principal & interest'));var interest=el('output','—','tru-pc-interest');panel.appendChild(interest);
 scenarios.push({rate:rate,term:term,out:out,interest:interest});});
 var diff=el('div','', 'tru-pc-diff');diff.setAttribute('aria-live','polite');s.appendChild(diff);
 var note=el('small','Estimates assume fixed rates, monthly payments, and no extra payments. Excludes taxes, insurance, HOA dues, mortgage insurance, points, lender fees and closing costs. Not a rate quote, Loan Estimate or commitment to lend. No information is submitted.');s.appendChild(note);
 var l=el('a','Compare actual Loan Estimates with The Rate Update','tru-pc-link');l.href='/compare-loan-estimates';l.setAttribute('data-tru-cta','payment-compare-159-loan-estimate');s.appendChild(l);
 var currency=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',minimumFractionDigits:2,maximumFractionDigits:2});
 function update(){var a=Number(amount.value);var result=[];var valid=amount.value!==''&&Number.isFinite(a)&&a>0&&a<=100000000;
 scenarios.forEach(function(o){var r=Number(o.rate.value),y=Number(o.term.value);if(!valid||o.rate.value===''||!Number.isFinite(r)||r<0||r>25||y<1){o.out.textContent='—';o.interest.textContent='Total interest: —';result.push(null);return;}
 var m=payment(a,r,y);var interest=Math.max(0,m*y*12-a);o.out.textContent=currency.format(m);o.interest.textContent='Estimated total interest: '+currency.format(interest);result.push({m:m,i:interest});});
 if(result[0]&&result[1]){var md=result[1].m-result[0].m,di=result[1].i-result[0].i;diff.textContent='Scenario B − A: '+currency.format(md)+' / month; '+currency.format(di)+' total interest.';}else diff.textContent='Enter a valid loan amount and rate for both scenarios.';}
 [amount].concat(scenarios.flatMap(function(o){return [o.rate,o.term];})).forEach(function(e){e.addEventListener('input',update);e.addEventListener('change',update);});update();
 anchor.insertAdjacentElement('afterend',s);
}
function run(){meta();links();calc();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
 [400,1500,3500,7000,12000,16000].forEach(function(ms){setTimeout(run,ms);});
 if(rec){var title=document.querySelector('title');if(title){var ob=new MutationObserver(meta);ob.observe(title,{childList:true,subtree:true,characterData:true});setTimeout(function(){ob.disconnect();meta();},20000);}}
})();
