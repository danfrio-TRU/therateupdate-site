/* TRU BLOG NEXT v1 (Dec 11, 2026) - one "next step" box on every /blog/ post, placed where readers actually are.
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
var CSS=".tru-bnext{max-width:760px;margin:26px auto;padding:18px 22px;background:#103860;border-left:6px solid #C9A227;border-radius:12px;color:#fff;text-align:left;box-shadow:0 6px 18px rgba(16,56,96,.18);font-family:Roboto,-apple-system,'Segoe UI',Arial,sans-serif}.tru-bnext *{font-family:inherit!important}.tru-bnext .k{display:inline-block;font-size:12px;font-weight:800;letter-spacing:.08em;color:#C9A227;margin-bottom:6px}.tru-bnext .t{display:block;color:#fff!important;font-size:21px;font-weight:800;line-height:1.25;margin:0 0 6px}.tru-bnext p{color:#e8eef5!important;font-size:15.5px;line-height:1.5;margin:0 0 12px!important}.tru-bnext .a{display:flex;flex-wrap:wrap;gap:10px}.tru-bnext .a a{display:inline-block;padding:10px 18px;border-radius:8px;font-weight:800;font-size:15px;text-decoration:none!important;background:#C9A227;color:#103860!important}.tru-bnext .a a+a{background:transparent;color:#fff!important;border:2px solid #fff}.tru-bnext .f{font-size:11.5px;color:#b9c6d4!important;margin:10px 0 0!important}@media (max-width:767px){.tru-bnext{margin:20px 4px;padding:15px}.tru-bnext .t{font-size:18px}.tru-bnext .a a{flex:1 1 100%;text-align:center}}";
function box(){var d=document.createElement("aside");d.className="tru-bnext";d.id="tru-bnext";d.setAttribute("aria-label","Your next step with Dan Frio");
 d.innerHTML='<span class="k">WHAT THIS MEANS FOR YOUR RATE</span><span class="t">Know where your rate stands before the market moves again</span><p>See today\'s rates from 30+ lenders, or tell Dan the rate or monthly savings you are waiting for and get one free alert when it hits. No application, no credit pull.</p><div class="a"><a href="/rate-watch" data-tru-cta="blog-next-1">Set a Free Rate Alert →</a><a href="/todays-rates" data-tru-cta="blog-next-2">See Today\'s Rates →</a></div><p class="f">Not all borrowers qualify. Mortgage products are originated by PBT Bancorp, NMLS #257781. Dan Frio, NMLS #246527. Equal Housing Lender.</p>';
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
