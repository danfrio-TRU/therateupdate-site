/* TRU 2027 freshness and authority navigation, Jan 1 2027.
 * Scoped to known published pages; no rates, loan limits, calculator math, form
 * submissions or historical article dates changed. Preserve source years. */
(function(){
'use strict';
var p=location.pathname.replace(/\/+$/,'')||'/';
var titles={
'/fha-streamline-calculator':'FHA Streamline Refinance Calculator 2027 | The Rate Update',
'/loan-programs/usda-loans':'USDA Loan Guide 2027: Eligibility & Income Limits | The Rate Update',
'/fha-refinance':'FHA Cash-Out Refinance 2027: Rules & Calculator | The Rate Update',
'/renovation-loans':'Renovation Loans 2027: HomeStyle vs FHA 203(k) | The Rate Update',
'/homeowners-insurance':'Home Insurance Guide 2027: 2026 Costs by State | The Rate Update',
'/mortgage-basics/credit':'Mortgage Credit Score Guide 2027 | The Rate Update',
'/mortgage-basics':'Mortgage Education Center 2027: Home Loan Guides | The Rate Update',
'/todays-rates':'Mortgage Rates Today: Daily Rates & Market Analysis | The Rate Update',
'/mortgage-calculators':'Free Mortgage Calculators 2027: Payment, Refi & HELOC | The Rate Update',
'/loan-programs':'Mortgage Loan Programs 2027: FHA, VA, USDA & More | The Rate Update'
};
var descriptions={
'/fha-streamline-calculator':'Estimate FHA Streamline refinance payments, maximum loan amount, potential MIP refund and closing costs. Compare your refinance options for 2027.',
'/loan-programs/usda-loans':'Plan a USDA purchase in 2027. Check property eligibility by address, review published FY2026 income limits and explore zero-down loan requirements if eligible.',
'/fha-refinance':'Compare FHA cash-out refinance, Streamline and conventional options. Review the 2027 FHA loan limits already presented in this guide and estimate your costs.',
'/renovation-loans':'Planning a renovation in 2027? Compare HomeStyle and FHA 203(k) financing, repair scope and costs. See the source dates and verify current program availability.',
'/homeowners-insurance':'Plan your homeowners insurance budget for 2027 using the published 2026 state cost comparison, lender requirements and ways to shop for coverage.',
'/mortgage-basics/credit':'Explore mortgage credit scores by loan type, the published 2025–2026 credit changes, and questions to ask your lender when preparing to buy in 2027.',
'/mortgage-basics':'Learn how mortgages work with Dan Frio: credit, closing costs, loan programs, PMI, appraisals, refinancing and free calculators. Start your 2027 home loan research.',
'/todays-rates':'Track daily national mortgage rate trends, Treasury yields and MBS analysis. Compare your payment, watch Dan Frio’s latest forecast and explore personalized pricing.',
'/mortgage-calculators':'Free mortgage calculators for 2027 planning: estimate payments, affordability, refinance savings, HELOCs, DSCR and reverse mortgages. No application required.',
'/loan-programs':'Compare conventional, FHA, VA, USDA, jumbo, renovation and specialty home loan programs for your 2027 mortgage planning with Dan Frio.'
};
var changes={
'/fha-refinance':{'FHA Cash-Out Refinance: 2026 Rules, Limits and Costs':'FHA Cash-Out Refinance: 2027 Rules, Limits and Costs'},
'/renovation-loans':{'Fannie Mae HomeStyle vs FHA 203(k): Side-by-Side for 2026':'Fannie Mae HomeStyle vs FHA 203(k): Side-by-Side','What is the Limited 203(k) maximum in 2026?':'What is the Limited 203(k) maximum in the published guide?','A renovation loan lets you buy a home that needs work, or refinance the one you have, and roll the repair costs into a single mortgage. You close once, the contractor is paid in draws as the work is done, and your payment is based on the finished home. Here is how the main programs compare in 2026.':'A renovation loan lets you buy a home that needs work, or refinance the one you have, and roll the repair costs into a single mortgage. You close once, the contractor is paid in draws as the work is done, and your payment is based on the finished home. Use this comparison as a 2027 planning guide; program source dates are shown below.'},
'/homeowners-insurance':{'Homeowners Insurance Cost by State (2026): Lender Rules and How to Save':'Homeowners Insurance Guide 2027: 2026 Costs by State and Ways to Save'},
'/mortgage-basics/credit':{'Credit Score Needed to Buy a House':'Credit Score Needed to Buy a House: 2027 Guide'},
'/mortgage-basics':{'Mortgage Basics':'Mortgage Education Center'}
};
var cards={
'/todays-rates':['How to use today’s mortgage rates','National rate indexes describe market trends, not an individual rate quote. Compare your loan amount, term, APR, points and fees for the same scenario; use the date shown with each index. Dan Frio, NMLS #246527, hosts The Rate Update.',['Mortgage Education Center','/mortgage-basics'],['Compare Loan Estimates','/compare-loan-estimates'],['Market dashboard','https://command.therateupdate.com']],
'/mortgage-basics':['Choose your 2027 mortgage starting point','Learn the basics first, then compare mortgage programs and run your numbers. The library is written for buyers, homeowners and investors.',['Compare loan programs','/loan-programs'],['Use free calculators','/mortgage-calculators'],['Follow daily mortgage rates','/todays-rates']],
'/mortgage-calculators':['From estimate to informed decision','Choose the tool for your situation, then review the loan program, actual terms and costs before deciding. Calculators provide estimates only.',['Mortgage Education Center','/mortgage-basics'],['Compare loan programs','/loan-programs'],['Today’s mortgage rates','/todays-rates']],
'/loan-programs':['Plan your mortgage in 2027','Use the guides to understand loan terminology, estimate your payment and review your options. Program eligibility and actual terms vary.',['Mortgage Education Center','/mortgage-basics'],['Mortgage calculators','/mortgage-calculators'],['Today’s mortgage rates','/todays-rates']],
'/about-us':['Follow Dan’s mortgage market analysis','Explore Dan Frio’s forecasts, educational guides and tools.',['Watch the 2027 forecast','/watch-2027-mortgage-rates-housing-forecast'],['Mortgage Education Center','/mortgage-basics'],['Daily mortgage updates','/blog']],
'/blog':['Mortgage research and tools','Follow the latest articles and compare the market with your own mortgage scenario.',['Watch the 2027 forecast','/watch-2027-mortgage-rates-housing-forecast'],['Mortgage Education Center','/mortgage-basics'],['Today’s mortgage rates','/todays-rates']],
'/loan-programs/usda-loans':['2027 planning note','The income figures below are labeled FY2026, their published effective year. Confirm the current county limit and property eligibility before applying.',['Mortgage Education Center','/mortgage-basics'],['Compare loan programs','/loan-programs']],
'/renovation-loans':['2027 planning note','The published program comparison includes source dates from 2026. Confirm current limits, eligible work and lender requirements before selecting a renovation mortgage.',['Mortgage calculators','/mortgage-calculators'],['Compare loan programs','/loan-programs']],
'/homeowners-insurance':['2027 planning note','The state averages are 2026 source data, not 2027 premium quotes. Request actual quotes for your property and coverage.',['Mortgage Education Center','/mortgage-basics'],['Mortgage payment calculator','/mortgage-payment-calculator']],
'/mortgage-basics/credit':['2027 planning note','The program thresholds and credit score changes below are dated to their published 2025–2026 sources. Verify the current scoring model and lender requirements before applying.',['Compare loan programs','/loan-programs'],['Mortgage Education Center','/mortgage-basics']],
'/fha-streamline-calculator':['2027 planning note','The calculator estimates your refinance. Check the date shown for any market rate snapshot and use today’s rates for current market context.',['Today’s mortgage rates','/todays-rates'],['Refinance calculator','/refinance-calculator']]
};
function meta(){
 if(!titles[p])return;
 if(document.title!==titles[p])document.title=titles[p];
 document.querySelectorAll('meta[property="og:title"],meta[name="twitter:title"]').forEach(function(x){if(x.content!==titles[p])x.content=titles[p]});
 var d=descriptions[p]; if(!d)return;
 var m=document.querySelector('meta[name="description"]');
 if(!m){m=document.createElement('meta');m.name='description';document.head.appendChild(m);}
 if(m.content!==d)m.content=d;
 document.querySelectorAll('meta[property="og:description"],meta[name="twitter:description"]').forEach(function(x){if(x.content!==d)x.content=d});
}
function addHome(){
 if(p!=='/'&&p!=='/index')return;
 var grid=document.querySelector('#tru-market-center-v1 .tru-mc-grid');
 if(!grid||grid.querySelector('[data-tru-cta="market-center-education"]'))return;
 [['Mortgage Education Center','2027 home loan guides and credit basics','/mortgage-basics','education'],['2027 Mortgage Forecast','Watch Dan’s year-end market outlook','/watch-2027-mortgage-rates-housing-forecast','forecast'],['Compare Loan Programs','Explore purchase, refinance and specialty options','/loan-programs','programs']].forEach(function(v){
 var a=document.createElement('a');a.href=v[2];a.setAttribute('data-tru-cta','market-center-'+v[3]);var b=document.createElement('strong');b.textContent=v[0];var s=document.createElement('span');s.textContent=v[1];a.appendChild(b);a.appendChild(s);grid.appendChild(a);
 });
}
function card(){
 var c=cards[p],id='tru-2027-authority';if(!c||document.getElementById(id))return;
 var h=document.querySelector('h1');if(!h)return;
 var s=document.createElement('section');s.id=id;s.setAttribute('aria-labelledby',id+'-title');
 var t=document.createElement('h2');t.id=id+'-title';t.textContent=c[0];s.appendChild(t);
 var q=document.createElement('p');q.textContent=c[1];s.appendChild(q);
 var links=document.createElement('div');links.className='tru-2027-links';
 c.slice(2).forEach(function(v){var a=document.createElement('a');a.href=v[1];a.textContent=v[0];a.setAttribute('data-tru-cta','authority-2027-'+v[1].split('/').pop());links.appendChild(a);});
 s.appendChild(links);
 var style=document.getElementById(id+'-css');if(!style){style=document.createElement('style');style.id=id+'-css';style.textContent='#'+id+'{box-sizing:border-box;max-width:1080px;width:100%;margin:14px auto 18px;background:#f5f8fc;border:1px solid #cbd8e4;border-left:4px solid #d4a24a;border-radius:10px;padding:16px;color:#103860;text-align:left}#'+id+' h2{font:800 20px/1.3 Roboto,Arial,sans-serif!important;margin:0 0 6px!important;color:#103860!important}#'+id+' p{font:400 15px/1.5 Roboto,Arial,sans-serif;color:#33475b;margin:0 0 10px!important}#'+id+' .tru-2027-links{display:flex;gap:8px;flex-wrap:wrap}#'+id+' a{display:inline-block;padding:8px 12px;border:1px solid #a8bfd4;border-radius:6px;color:#103860!important;background:#fff;font:700 14px/1.3 Roboto,Arial,sans-serif;text-decoration:none!important}#'+id+' a:hover,#'+id+' a:focus-visible{outline:2px solid #d4a24a}@media(max-width:600px){#'+id+'{padding:12px}#'+id+' .tru-2027-links{display:grid;grid-template-columns:1fr}#'+id+' a{min-height:40px;display:flex;align-items:center}}';document.head.appendChild(style);}
 // Keep the rate table and calculators above this supplementary material.
 var anchor = p==='/todays-rates'?document.getElementById('tru-rates-page'):p==='/mortgage-calculators'?document.getElementById('tru-calc-hub'):p==='/mortgage-basics'?document.getElementById('tru-mbg'):null;
 if(anchor&&anchor.parentElement){anchor.insertAdjacentElement('afterend',s);return;}
 var previous=document.getElementById('tru-search-opportunities-v1');
 if(previous){previous.insertAdjacentElement('afterend',s);return;}
 h.insertAdjacentElement('afterend',s);
}
function run(){
 meta();
 if(changes[p])document.querySelectorAll('h1,h2,h3,p').forEach(function(el){var k=el.textContent.trim();if(Object.prototype.hasOwnProperty.call(changes[p],k)&&el.children.length===0)el.textContent=changes[p][k];});
 addHome();card();
}
if(!titles[p]&&!cards[p]&&p!=='/'&&p!=='/index')return;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
[400,1500,3500,7000,12000,16000].forEach(function(ms){setTimeout(run,ms);});
 // Older bundled title rules poll for 12 seconds; restore our specific titles
 // after such changes without observing unrelated page mutations.
 if(titles[p]){var title=document.querySelector('title');if(title){var observer=new MutationObserver(meta);observer.observe(title,{childList:true,subtree:true,characterData:true});setTimeout(function(){observer.disconnect();meta();},20000);}}
})();
