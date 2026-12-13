/* TRU BLOG NEXT v5 (Dec 13, 2026; v5: investor box leads with the on-site DSCR calculator - the Airbnb DSCR post is the top investor page on Google; v4: v4: rates/market posts are scored too, so a rates post no longer falls to the investor box; v3: buyer box leads with the on-site affordability calculator and links the first-time buyer guide; new Loan Estimate topic (loan estimate / closing costs / fees posts) offers the free LE Review; 'First-time buyers' added to the Start here row) - v2 (Dec 12, 2026; v2: the box matches the post's topic - investor, homeowner, buyer, or rates/market -
 and adds a "Start here" row linking the 3 audience guides on every post, so ~480 posts pass link strength to
 /home-buyers, /homeowners and /investors) - v1 (Dec 11, 2026): one "next step" box on every /blog/ post, placed where readers actually are.
 PostHog (Dec 3-11) showed blog readers scroll about 15-20% of a post, and the first next step (bottom banner) sits
 70-80% down, so every blog visitor left without a next step. The box goes before the first article H2 that sits at
 least 900px below the H1 (skipping an H2 that repeats the title); if there is none, after the 3rd paragraph.
 Skips posts that already have TRU BLOG CTA (D303, gerrymandering, election results). Clicks tagged data-tru-cta
 "blog-next-1/2" for PostHog. Nothing else on the page changes.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
var P=location.pathname.replace(/\/+$/,"");
if(!/^\/blog\/./.test(P))return;
if(["/blog/d303-referendum-2026-enrollment-down-spending-up","/blog/why-illinois-became-the-perfect-example-of-gerrymandering-in-america","/blog/election-results-mortgage-rates"].indexOf(P)>-1)return;
var CSS=".tru-bnext{max-width:760px;margin:26px auto;padding:18px 22px;background:#103860;border-left:6px solid #C9A227;border-radius:12px;color:#fff;text-align:left;box-shadow:0 6px 18px rgba(16,56,96,.18);font-family:Roboto,-apple-system,'Segoe UI',Arial,sans-serif}.tru-bnext *{font-family:inherit!important}.tru-bnext .k{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.08em;color:#C9A227;margin-bottom:6px}.tru-bnext .t{display:block;color:#fff!important;font-size:21px;font-weight:800;line-height:1.25;margin:0 0 6px}.tru-bnext p{color:#e8eef5!important;font-size:15.5px;line-height:1.5;margin:0 0 12px!important}.tru-bnext .a{display:flex;flex-wrap:wrap;gap:10px}.tru-bnext .a a{display:inline-block;padding:10px 18px;border-radius:8px;font-weight:800;font-size:15px;text-decoration:none!important;background:#C9A227;color:#103860!important}.tru-bnext .a a+a{background:transparent;color:#fff!important;border:2px solid #fff}.tru-bnext .sh{margin:12px 0 0!important;padding-top:10px;border-top:1px solid rgba(255,255,255,.18);font-size:13.5px;color:#cfdbea!important}.tru-bnext .sh a,aside#tru-bnext p.sh a[href],body aside#tru-bnext .sh a:link,body aside#tru-bnext .sh a:visited{color:#f3d28d!important;font-weight:700;text-decoration:underline!important;margin:0 4px}.tru-bnext .f{font-size:11.5px;color:#b9c6d4!important;margin:10px 0 0!important}@media (max-width:767px){.tru-bnext{margin:20px 4px;padding:15px}.tru-bnext .t{font-size:18px}.tru-bnext .a a{flex:1 1 100%;text-align:center}}";
var TOP={
 inv:{k:"FOR REAL ESTATE INVESTORS",t:"Qualify on the rent, not your tax returns",p:"DSCR loans on 1 to 8 units, plus bank statement and no-doc options. See which program fits your next deal, or talk it through with Dan.",a:[["/dscr-calculator","Run My DSCR Numbers →"],["/dscr-loans","See DSCR Loans →"]]},
 own:{k:"FOR HOMEOWNERS",t:"Lower your payment, tap your equity, or pay your home off faster",p:"Compare your options side by side: refinance, a HELOC that keeps your low rate, or the Wealth Builder first-lien HELOC.",a:[["/wealth-builder","See the Wealth Builder →"],["/homeowners","Homeowner Guide →"]]},
 buy:{k:"FOR HOME BUYERS",t:"Know what you can afford before you shop",p:"Run your numbers in about a minute, then get pre-approved with one application and one credit pull across 30+ lenders. Buying your first home? Start with the <a href=\"/first-time-home-buyer\" data-tru-cta=\"blog-next-fthb\" style=\"color:#f3d28d!important;text-decoration:underline\">first-time buyer guide</a>.",a:[["/how-much-house-can-i-afford","See What I Can Afford →"],["/get-pre-approved","Get Pre-Approved →"]]},
 le:{k:"GOT A LOAN ESTIMATE?",t:"Get a free second opinion before you sign or lock",p:"Send us your Loan Estimate and we will check the rate, points and fees line by line against 30+ lenders. Free, with no obligation.",a:[["/loan-estimate-review","Get My Free LE Review →"],["/compare-loan-estimates","Compare Loan Estimates →"]]},
 rate:{k:"WHAT THIS MEANS FOR YOUR RATE",t:"Know where your rate stands before the market moves again",p:"See today\'s rates from 30+ lenders, or tell Dan the rate or monthly savings you are waiting for and get one free alert when it hits. No application, no credit pull.",a:[["/rate-watch","Set a Free Rate Alert →"],["/todays-rates","See Today\'s Rates →"]]}
};
function topic(){
 var h=((document.querySelector("h1")||{}).textContent||"")+" "+document.title+" "+location.pathname.replace(/-/g," ");
 var b=(document.body.innerText||"").slice(0,6000);
 function sc(re){return ((h.match(re)||[]).length*4)+((b.match(re)||[]).length)}
 var s={inv:sc(/\b(dscr|investor|investment propert|rental|airbnb|short.term rental|bank statement|no.doc|no income|units?\b|flip|landlord|portfolio)/gi),
        own:sc(/\b(refinanc|heloc|home equity|cash.out|velocity banking|wealth builder|pay off your (home|mortgage)|reverse mortgage|homeowner|equity|streamline)/gi),
        rate:sc(/\b(mortgage rates?|rates? (today|forecast|outlook)|bonds?|treasur(y|ies)|10.year|the fed\b|federal reserve|fomc|inflation|mbs|yields?|cpi|jobs report)/gi),
        le:sc(/\b(loan estimate|closing disclosure|closing costs?|lender fees|origination charges?|section [a-h]\b|box [a-h]\b|junk fees)/gi),
        buy:sc(/\b(first.time|home ?buyer|buying a (home|house)|buy a (home|house)|down payment|pre.?approv|pre.?qualif|afford|how much house|rent vs\.? buy|fha loan|va loan|usda|starter home)/gi)};
 var best="rate",m=6;for(var k in s){if(s[k]>m){m=s[k];best=k}}
 return best}
function box(){var c=TOP[topic()];var d=document.createElement("aside");d.className="tru-bnext";d.id="tru-bnext";d.setAttribute("aria-label","Your next step with Dan Frio");
 d.innerHTML='<span class="k">'+c.k+'</span><span class="t">'+c.t+'</span><p>'+c.p+'</p><div class="a"><a href="'+c.a[0][0]+'" data-tru-cta="blog-next-1">'+c.a[0][1]+'</a><a href="'+c.a[1][0]+'" data-tru-cta="blog-next-2">'+c.a[1][1]+'</a></div>'+
 '<p class="sh">Start here: <a style="color:#f3d28d!important" href="/home-buyers" data-tru-cta="blog-start-buy">Buying a home</a> · <a style="color:#f3d28d!important" href="/first-time-home-buyer" data-tru-cta="blog-start-fthb">First-time buyers</a> · <a style="color:#f3d28d!important" href="/homeowners" data-tru-cta="blog-start-own">I own a home</a> · <a style="color:#f3d28d!important" href="/investors" data-tru-cta="blog-start-inv">I invest</a> · <a style="color:#f3d28d!important" href="/book-a-call" data-tru-cta="blog-start-book">Book a free call</a></p>'+
 '<p class="f">Not all borrowers qualify. Mortgage products are originated by PBT Bancorp, NMLS #257781. Dan Frio, NMLS #246527. Equal Housing Lender.</p>';
 d.setAttribute("data-topic",topic());
 return d}
function top(el){return el.getBoundingClientRect().top+(window.pageYOffset||0)}
function go(){if(document.getElementById("tru-bnext"))return true;
 var h1=[].slice.call(document.querySelectorAll("h1")).filter(function(h){return !h.closest("header,footer,nav")&&h.offsetHeight})[0];
 if(!h1)return false;
 var ht=h1.textContent.trim().toLowerCase().slice(0,40),y=top(h1);
 var hs=[].slice.call(document.querySelectorAll("h2")).filter(function(h){return !h.closest("header,footer,nav,aside,.fw-container,.tru-bcta")&&h.offsetHeight&&h.textContent.trim().toLowerCase().slice(0,40)!==ht});
 var t=null;for(var i=0;i<hs.length;i++){if(top(hs[i])-y>=900){t=hs[i];break}}
 if(!t){var ps=[].slice.call(document.querySelectorAll("article p, .content p, main p")).filter(function(p){return p.offsetHeight&&p.textContent.trim().length>80&&!p.closest("header,footer,nav,aside")});
  if(ps.length<4)return false;var p3=ps[2];p3.parentNode.insertBefore(box(),p3.nextSibling)}
 else{var anchor=t,sec=t.closest("section.section");if(sec&&sec.querySelector("h2")===t)anchor=sec;anchor.parentNode.insertBefore(box(),anchor)}
 if(!document.getElementById("tru-bnext-css")){var s=document.createElement("style");s.id="tru-bnext-css";s.textContent=CSS;document.head.appendChild(s)}
 return true}
var n=0,iv=setInterval(function(){if(go()||++n>40)clearInterval(iv)},250);
}();
