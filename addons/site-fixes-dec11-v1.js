/* TRU SITE FIXES DEC11 v1 (Dec 11, 2026) - three small fixes from PostHog Dec 2-11.
 1) Every page, desktop menu: in "Refinance & Equity" the Wealth Builder link had no left padding, so it sat out of
    line with the other items. All desktop dropdown links now get the same 16px padding.
 2) /rate-watch: 145 visitors, median 12 seconds on the page, about 3 in 100 clicked through to sign up. The
    "Start My Free Rate Alert" button was already on the first screen but small and navy; it is now larger and gold.
    Link unchanged (rw2.therateupdate.com). Clicks tagged data-tru-cta "rw-top".
 3) /wealth-builder: 160 visitors, median 23 seconds; only 2 reached Apply or Book a Call. Most arrive from YouTube,
    having just watched the show, and Step 1 was the 17-minute video again. Step 1 is now "Run my numbers" (the
    30-second estimate), with Apply now / Book a free call right under the result; the video is Step 2. Intro line,
    step buttons and step numbers updated to match. Nothing removed; FAQs, Learn More and schema unchanged.
 Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
var P=location.pathname.replace(/\/+$/,"")||"/";
function css(t){var s=document.createElement("style");s.textContent=t;(document.head||document.documentElement).appendChild(s)}
function ready(f){if(document.readyState!=="loading")f();else document.addEventListener("DOMContentLoaded",f)}

/* 1) menu alignment, desktop only */
css("@media (min-width:992px){#navbar-top .dropdown-menu .nav-link{padding-left:16px!important;padding-right:16px!important}}");

/* 2) Rate Watch top button */
if(P==="/rate-watch"){
 css("a.tru-rw-big{display:inline-block!important;background:#C9A227!important;color:#103860!important;font-size:20px!important;font-weight:800!important;padding:16px 34px!important;border-radius:10px!important;border:0!important;box-shadow:0 8px 20px rgba(16,56,96,.22)!important;text-decoration:none!important;transition:transform .15s}a.tru-rw-big:hover{transform:translateY(-2px)}@media (max-width:767px){a.tru-rw-big{display:block!important;font-size:18px!important;padding:15px 18px!important;text-align:center}}");
 ready(function(){
  var a=[].slice.call(document.querySelectorAll("a")).filter(function(x){return /Start My Free Rate Alert/.test(x.textContent)})[0];
  if(a){a.classList.add("tru-rw-big");if(!a.getAttribute("data-tru-cta"))a.setAttribute("data-tru-cta","rw-top")}
 });
 return;
}

/* 3) Wealth Builder: run my numbers first */
if(P!=="/wealth-builder")return;
css(".tru-wbrf{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.tru-wbrf a{display:inline-block;padding:11px 18px;border-radius:8px;font-weight:800;font-size:15px;text-decoration:none!important}.tru-wbrf a.ap{background:#178a4c;color:#fff!important}.tru-wbrf a.bk{background:#fff;color:#0f2a4a!important;border:2px solid #0f2a4a}@media (max-width:600px){.tru-wbrf a{flex:1 1 100%;text-align:center}}");
function wb(){
 var run=document.getElementById("wb3-run"),watch=document.getElementById("wb3-watch"),nav=document.getElementById("wb3-steps");
 if(!run||!watch||!nav)return false;
 if(run.getAttribute("data-first"))return true;run.setAttribute("data-first","1");
 watch.parentNode.insertBefore(run,watch);
 var rn=run.querySelector(".wb3-h .wb3-num");if(rn)rn.textContent="1";
 var wn=watch.querySelector(".wb3-h .wb3-num");if(wn)wn.textContent="2";
 var wl=watch.querySelector(".wb3-h b");if(wl)wl.textContent="STEP 2 · WATCH HOW IT WORKS (17 MIN)";
 var wx=watch.querySelector('a[data-wb3="watch-next"]');if(wx){wx.setAttribute("href","#wb3-next");wx.textContent="Next: Get your TRU Rate ↓"}
 var aW=nav.querySelector('[data-wb3="nav-watch"]'),aR=nav.querySelector('[data-wb3="nav-run"]');
 if(aW&&aR){nav.insertBefore(aR,aW);var s1=aR.querySelector("span"),s2=aW.querySelector("span");if(s1)s1.textContent="1";if(s2)s2.textContent="2"}
 var rx=run.querySelector('a[data-wb3="run-next"]');
 if(rx&&!run.querySelector(".tru-wbrf")){var d=document.createElement("div");d.className="tru-wbrf";
  d.innerHTML='<a class="ap" href="/apply-now" data-tru-cta="wb-run-apply">Apply now</a><a class="bk" href="/book-a-call" data-tru-cta="wb-run-call">Book a free call</a>';
  rx.parentNode.insertBefore(d,rx.nextSibling)}
 var sub=document.querySelector(".wbl-sub");
 if(sub&&/Watch this first/.test(sub.textContent))sub.innerHTML="Planning to refinance? <b>Run your numbers first.</b> In 30 seconds, see what the Wealth Builder could save you. Then watch Dan explain how it works, who it fits and who should skip it.";
 return true;
}
var tries=0;(function poll(){if(wb()||++tries>60)return;setTimeout(poll,250)})();
}();
