/* TRU BLOG CTA v2 (Dec 7, 2026; v2 also fixes the gerrymandering post's phone layout: its two-column grid squeezed the article to about 155px wide and the page to about 36,500px tall on a 390px phone, so below 992px the article now runs full width with the sidebar under it) - a mid-article "your mortgage" box on three high-traffic posts whose readers rarely reach the
 bottom banner: the D303 referendum post (Kane County readers, tied to property taxes and the monthly payment), the Illinois
 gerrymandering post and the election results post. Wording stays neutral on the referendum and on politics. Each box goes
 before a set heading, about a third to halfway down the post; if that heading is missing the box goes after the 2nd H2.
 Clicks are tagged data-tru-cta for PostHog. Nothing else on the page changes.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
var P=location.pathname.replace(/\/+$/,"");
var CFG={
"/blog/d303-referendum-2026-enrollment-down-spending-up":{before:/^\s*5\.\s*Six answers/i,id:"d303",
 k:"KANE COUNTY HOMEOWNERS",h:"Property taxes are part of your mortgage payment",
 p:"Whatever happens with the referendum, your property tax bill flows into your escrow, so a change in taxes changes your monthly payment. Dan can show you where you stand: your rate, your escrow and whether a lower payment is possible with 30+ lenders competing.",
 a:[["Book a Free Payment Review","/book-a-call"],["Set a Free Rate Alert","/rate-watch"]]},
"/blog/why-illinois-became-the-perfect-example-of-gerrymandering-in-america":{fix:"@media (max-width:991px){main.wrap{display:block!important;width:auto!important;max-width:100%!important}main.wrap>article.card{display:block!important;width:auto!important;max-width:100%!important}main.wrap>article.card>*{max-width:100%!important;width:auto!important}main.wrap>aside.sidebar{width:auto!important;max-width:100%!important;margin-top:24px}}@media (max-width:767px){main.wrap{padding-left:0!important;padding-right:0!important}main.wrap>article.card>.content{padding-left:14px!important;padding-right:14px!important}}",before:/^\s*Race, the Voting Rights Act/i,id:"gerry",
 k:"ILLINOIS HOMEOWNERS AND BUYERS",h:"One thing you can control: what you pay on your mortgage",
 p:"Already have a loan offer? Put your Loan Estimate to the TRU Test and 30+ lenders compete on your rate and fees. Waiting on a better rate? Set an alert and hear from Dan when your number is available.",
 a:[["Put My Offer to the TRU Test","/loan-estimate-review"],["Set a Free Rate Alert","/rate-watch"]]},
"/blog/election-results-mortgage-rates":{before:/^\s*Will business costs keep rates high/i,id:"elect",
 k:"WATCHING RATES THIS WEEK?",h:"Get an alert when your target rate is available",
 p:"Headlines like these move mortgage rates day to day. Tell Dan the rate or monthly savings you are waiting for and get one alert when it hits. Already have an offer? Put it to the TRU Test.",
 a:[["Set My Rate Alert, Free","/rate-watch"],["Put My Offer to the TRU Test","/loan-estimate-review"]]}
};
var c=CFG[P];if(!c)return;
if(c.fix){var fx=document.createElement("style");fx.id="tru-bcta-fix";fx.textContent=c.fix;(document.head||document.documentElement).appendChild(fx)}
var CSS=".tru-bcta{max-width:760px;margin:28px auto;padding:20px 22px;background:#103860;border-left:6px solid #C9A227;border-radius:12px;color:#fff;text-align:left;box-shadow:0 6px 18px rgba(16,56,96,.18)}.tru-bcta .k{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.08em;color:#C9A227;margin-bottom:6px}.tru-bcta h3{color:#fff!important;font-size:22px;font-weight:800;line-height:1.25;margin:0 0 8px!important}.tru-bcta p{color:#e8eef5!important;font-size:16px;line-height:1.55;margin:0 0 14px!important}.tru-bcta .a{display:flex;flex-wrap:wrap;gap:10px}.tru-bcta .a a{display:inline-block;padding:11px 18px;border-radius:8px;font-weight:800;font-size:15px;text-decoration:none!important;background:#C9A227;color:#103860!important}.tru-bcta .a a+a{background:transparent;color:#fff!important;border:2px solid #fff}.tru-bcta .f{font-size:11.5px;color:#b9c6d4!important;margin:12px 0 0!important}@media (max-width:767px){.tru-bcta{margin:22px 4px;padding:16px}.tru-bcta h3{font-size:19px}.tru-bcta .a a{flex:1 1 100%;text-align:center}}";
function box(){var d=document.createElement("aside");d.className="tru-bcta";d.id="tru-bcta-"+c.id;d.setAttribute("aria-label","Mortgage help from Dan Frio");
 var h='<span class="k">'+c.k+'</span><h3>'+c.h+'</h3><p>'+c.p+'</p><div class="a">';
 c.a.forEach(function(x,i){h+='<a href="'+x[1]+'" data-tru-cta="blog-'+c.id+'-'+(i+1)+'">'+x[0]+' →</a>'});
 h+='</div><p class="f">No obligation. Not all borrowers qualify. Mortgage products are originated by PBT Bancorp, NMLS #257781. Dan Frio, NMLS #246527. Equal Housing Lender.</p>';
 d.innerHTML=h;return d}
function go(){if(document.getElementById("tru-bcta-"+c.id))return true;
 var hs=[].slice.call(document.querySelectorAll("h2")).filter(function(h){return !h.closest("header,footer,nav,.fw-container")&&h.offsetHeight});
 if(hs.length<2)return false;
 var t=null;for(var i=0;i<hs.length;i++){if(c.before.test(hs[i].textContent)){t=hs[i];break}}
 if(!t)t=hs[2]||hs[hs.length-1];
 var anchor=t;var sec=t.closest("section.section");if(sec&&sec.querySelector("h2")===t)anchor=sec;
 if(!document.getElementById("tru-bcta-css")){var s=document.createElement("style");s.id="tru-bcta-css";s.textContent=CSS;document.head.appendChild(s)}
 anchor.parentNode.insertBefore(box(),anchor);return true}
var n=0,iv=setInterval(function(){if(go()||++n>40)clearInterval(iv)},250);
}();
