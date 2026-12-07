/* TRU FOLD v5 (Dec 7, 2026; v5 also folds on desktop, with per-page "dk" rules that keep every section answering a Google Search Console ranking query open; v4 kept opening summary boxes open; v3 added 18 more pages with a shared rule: reading sections fold, tools/calculators/checkers/videos/forms/CTAs stay open) - phones and desktop, pages listed in CFG.
 Long reading sections fold into tap-to-open headings; a long block of plain article text shows its first
 paragraph plus a "Read more" button. Nothing is removed: every word, heading and schema stays on the page
 for Google, and tools, calculators, videos and call-to-action sections stay open.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
var KEEPALL=/calculator|checker|check the|^\s*watch|your next step|get your real|see your|see what|offer in minutes|request your|quote|talk it through|pick your|run your|join the|send me the deal|want me to check|rather talk|free tools|eligibility and funding|rates today|program fits you|less down than you think|know your credit score|get the cash you need|related .* guides|keep going|what do you want to do|options you are not being told|velocity banking|live and free|quick estimate|prefer to talk|three ways to refinance|30-second|IRRRL is the easiest|no income documents\. no debt/i;
var CFG={
 "/dscr-loans":{keep:/5 to 8 Units Without|DSCR Loan Calculator|rental property in mind|^\s*Watch:/i,
  blocks:[{sel:".content-replace-content",label:"Read the full guide: how DSCR loans work"}],ready:"#tru-dscr-faq"},
 "/home-purchase":{keep:/^\s*Watch:|Your Next Step/i,ready:"#tru-next"},
 "/rate-watch":{h:"h3",only:/Not Only About Refinancing|Questions Homeowners Ask/i,ready:"#tru-next"},
 "/5-day-heloc":{only:/funded faster|HELOC for everything|^\s*The details|^\s*Questions\?/i},
 "/credit-score-to-buy-a-house":{only:/raise your credit score|on a mortgage credit report|common credit mistakes|frequently asked/i}
};
var DK={
 "/fha-refinance":{keep:/three ways|three options|cash.?out|streamline|conventional|calculator|^\s*watch|your next step/i},
 "/loan-programs/usda-loans":{keep:/what is a usda|eligibility|income limits|requirements|check the|checker|^\s*watch|your next step|want me to check/i},
 "/5-day-heloc":{only:/HELOC for everything|^\s*The details|^\s*Questions\?/i}
};
["/first-time-home-buyer","/bank-statement-loans","/buy-before-you-sell","/diy-mortgage","/fha-refinance","/homeowner-options","/investment-property-loans","/loan-programs","/loan-programs/fha-loans","/loan-programs/jumbo-loans","/loan-programs/usda-loans","/loan-programs/va-loans","/loan-programs/conventional-loans","/mortgage-basics/refinance","/no-income-documentation-mortgage","/realtor-referral-network","/rent-vs-buy-a-home","/va-refinance","/down-payment-assistance"].forEach(function(p){if(!CFG[p])CFG[p]={keep:KEEPALL}});
var k=location.pathname.replace(/\/+$/,"")||"/",C=CFG[k];if(!C)return;if(window.innerWidth>767&&DK[k]){var D=DK[k];C={keep:D.keep,only:D.only,h:C.h,blocks:C.blocks,ready:C.ready}}
var css="@media all{.tru-fh{cursor:pointer;position:relative;padding-right:38px!important;-webkit-tap-highlight-color:transparent;border-bottom:1px solid rgba(128,140,160,.25);padding-bottom:10px!important;margin-bottom:6px!important}.tru-fh:after{content:'+';position:absolute;right:4px;top:50%;transform:translateY(-50%);width:26px;height:26px;line-height:23px;text-align:center;border-radius:50%;border:2px solid #C9A227;color:#C9A227;font-size:20px;font-weight:800}.tru-fh.tru-open:after{content:'−'}.tru-fb{display:none}.tru-fb.tru-open{display:block}.tru-more{display:block;width:100%;margin:10px 0 18px;padding:13px 14px;border:2px solid #C9A227;border-radius:10px;background:#fff;color:#103860;font-weight:800;font-size:16px;text-align:left;position:relative;cursor:pointer}.tru-more:after{content:'+';position:absolute;right:14px;top:50%;transform:translateY(-50%);color:#C9A227;font-size:22px}.tru-more.tru-open:after{content:'−'}}";
function addCss(){if(document.getElementById("tru-mf-css"))return;var s=document.createElement("style");s.id="tru-mf-css";s.textContent=css;document.head.appendChild(s)}
function wire(h,b){function tog(){var o=!b.classList.contains("tru-open");b.classList.toggle("tru-open",o);h.classList.toggle("tru-open",o);h.setAttribute("aria-expanded",o?"true":"false")}
 h.setAttribute("role","button");h.setAttribute("tabindex","0");h.setAttribute("aria-expanded","false");
 h.addEventListener("click",function(ev){if(ev.target.closest&&ev.target.closest("a"))return;tog()});
 h.addEventListener("keydown",function(ev){if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();tog()}});
 h._truOpen=function(){if(!b.classList.contains("tru-open"))tog()}}
function foldBlocks(){(C.blocks||[]).forEach(function(cf){var el=document.querySelector(cf.sel);if(!el||el.getAttribute("data-tru-mf"))return;
 while(el.children.length===1&&el.children[0].children.length)el=el.children[0];
 var kids=[].slice.call(el.children),first=null;for(var i=0;i<kids.length;i++){if(kids[i].tagName==="P"&&kids[i].textContent.trim().length>40){first=kids[i];break}}
 if(!first)return;var rest=kids.slice(kids.indexOf(first)+1).filter(function(x){return x.tagName!=="SCRIPT"&&x.tagName!=="STYLE"});if(!rest.length)return;
 var btn=document.createElement("button");btn.type="button";btn.className="tru-more";btn.textContent=cf.label;
 var b=document.createElement("div");b.className="tru-fb";el.insertBefore(btn,rest[0]);el.insertBefore(b,rest[0]);rest.forEach(function(x){b.appendChild(x)});
 wire(btn,b);el.setAttribute("data-tru-mf","1")})}
function foldH2(){var tag=C.h||"h2",stop=tag==="h3"?"h2,h3":"h2";
 function isStop(e){return e.matches(stop)||(e.querySelector&&e.querySelector(stop))}
 [].slice.call(document.querySelectorAll(tag)).forEach(function(h){
 if(h.classList.contains("tru-fh")||h.closest("header,footer,.tru-fb"))return;var t=h.textContent.trim();if(!t||(C.keep&&C.keep.test(t))||(C.only&&!C.only.test(t))||h.offsetHeight===0)return;
 var sib=[],e=h.nextElementSibling;while(e&&!isStop(e)){if(e.tagName!=="SCRIPT"&&e.tagName!=="STYLE")sib.push(e);e=e.nextElementSibling}
 if(!sib.length)return;var tall=0;sib.forEach(function(x){tall+=x.offsetHeight});if(tall<160)return;
 var b=document.createElement("div");b.className="tru-fb";h.parentNode.insertBefore(b,sib[0]);sib.forEach(function(x){b.appendChild(x)});
 h.classList.add("tru-fh");wire(h,b)})}
function run(){addCss();foldBlocks();foldH2()}
function openFor(id){var el=id&&document.getElementById(id);if(!el)return;var fb=el.closest&&el.closest(".tru-fb");var h=fb?fb.previousElementSibling:(el.classList.contains("tru-fh")?el:el.querySelector&&el.querySelector(".tru-fh"));if(h&&h._truOpen)h._truOpen()}
document.addEventListener("click",function(ev){var a=ev.target.closest&&ev.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute("href").slice(1);setTimeout(function(){openFor(id);var el=document.getElementById(id);if(el)el.scrollIntoView({block:"start"})},0)},true);
var n=0,iv=setInterval(function(){n++;if((C.ready?document.querySelector(C.ready):document.readyState==="complete")||n>40){clearInterval(iv);run();if(location.hash)openFor(location.hash.slice(1))}},250);
setTimeout(run,6000);
}();
