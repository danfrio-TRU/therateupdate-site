/* TRU WB POLISH v1 (Dec 12, 2026) - /wealth-builder only. Client-experience pass on the "Run my numbers" estimate.
 1) Money boxes show $ and commas as people type (200000 -> $200,000).
 2) New box "Years left on your current mortgage" (default 30) so the comparison matches the visitor's real loan.
 3) Result adds "about $X less interest", both sides at the same demo rate.
 4) Result box: one gold "Apply now" + "Book a free call"; the scroll-down "Get my real TRU Rate" button is hidden.
 5) Once someone runs their numbers, the step bar's "Run my numbers" chip becomes "Your next step: Apply or book a call".
 6) "Monthly take-home pay" -> "Monthly household take-home pay".
 A blank box asks the visitor to fill it in; spending >= pay still shows "Your numbers need a closer look" + Book a call.
 Runs after wb-3step-v3 and site-fixes-dec11-v1. Undo: point the loader back at v53.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
var P=location.pathname.replace(/\/+$/,"");if(P!=="/wealth-builder")return;
var RATE=0.0699;
var s=document.createElement("style");
s.textContent=".wb4-m{position:relative;display:block}.wb4-m>i{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-style:normal;font-size:20px;font-weight:500;color:#13233a;pointer-events:none}.wb4-m>input{padding-left:30px!important}"+
"#wb3-run a[data-wb3=run-next]{display:none!important}"+
"#wb3-run .tru-wbrf a.ap{background:#e0b445!important;color:#0f2a4a!important;font-size:18px!important;padding:14px 26px!important}"+
"#wb3-run .tru-wbrf a.bk{background:#fff!important;color:#0f2a4a!important;border:2px solid #fff!important;font-size:16px!important;padding:13px 20px!important}"+
".wb3-out .sv{font-size:22px;font-weight:800;color:#e0b445;margin-top:4px}"+
"#wb3-steps a.wb4-next{background:#13804a!important;color:#fff!important}";
(document.head||document.documentElement).appendChild(s);
function money(n){return "$"+Math.round(n).toLocaleString("en-US")}
function num(el){return +(String(el.value).replace(/[^0-9.]/g,""))||0}
function fmt(el){var v=String(el.value).replace(/[^0-9]/g,"");el.value=v?(+v).toLocaleString("en-US"):""}
function go(){
 var run=document.getElementById("wb3-run");
 if(!run||!run.getAttribute("data-first")||!run.querySelector(".tru-wbrf"))return false;
 if(run.getAttribute("data-wb4"))return true;run.setAttribute("data-wb4","1");
 var box={};
 ["wb3-b","wb3-p","wb3-s"].forEach(function(id){
  var o=document.getElementById(id);if(!o)return;
  var n=o.cloneNode(false);n.type="text";n.setAttribute("inputmode","numeric");n.setAttribute("autocomplete","off");
  n.value=(+o.value||0).toLocaleString("en-US");
  var w=document.createElement("span");w.className="wb4-m";w.innerHTML="<i>$</i>";
  o.parentNode.replaceChild(w,o);w.appendChild(n);box[id]=n;
 });
 var pl=box["wb3-p"]&&box["wb3-p"].closest("label");
 if(pl&&pl.firstChild&&pl.firstChild.nodeType===3)pl.firstChild.nodeValue="Monthly household take-home pay";
 var bl=box["wb3-b"]&&box["wb3-b"].closest("label");
 var yl=document.createElement("label");
 yl.innerHTML='Years left on your current mortgage<input id="wb4-y" type="text" inputmode="numeric" autocomplete="off" value="30">';
 if(bl)bl.parentNode.insertBefore(yl,bl.nextSibling);
 var Y=document.getElementById("wb4-y");
 var out=document.getElementById("wb3-res");
 function calc(){
  var B=num(box["wb3-b"]),S=num(box["wb3-p"])-num(box["wb3-s"]),yrs=Math.min(40,Math.max(1,num(Y)||30)),r=RATE/12,N=yrs*12;
  if(!box["wb3-b"].value||!box["wb3-p"].value||!box["wb3-s"].value){
   out.innerHTML='<div class="k">ESTIMATED PAYOFF</div><div class="y" style="font-size:26px">Fill in all the boxes</div><div class="s">Your balance, take-home pay and monthly spending give you your estimate in seconds.</div>';return}
  var n=0;if(B>0&&S>r*B)n=-Math.log(1-r*B/S)/Math.log(1+r);
  if(n>0&&n<N){
   var pmt=B*r/(1-Math.pow(1+r,-N)),stdInt=pmt*N-B;
   var bal=B,wbInt=0;for(var m=0;m<600&&bal>0.005;m++){var i=bal*r;wbInt+=i;bal=bal+i-S}
   var saved=Math.max(0,stdInt-wbInt);
   out.innerHTML='<div class="k">ESTIMATED PAYOFF</div><div class="y">'+(n/12).toFixed(1)+' years</div>'+
    '<div class="s">instead of '+yrs+' years left on your current mortgage, with '+money(S)+' a month working against your balance.</div>'+
    (saved>=1000?'<div class="sv">About '+money(Math.round(saved/1000)*1000)+' less interest*</div>':'');
  }else{
   out.innerHTML='<div class="y" style="font-size:26px">Your numbers need a closer look.</div>'+
    '<div class="s">'+(B>0&&S>r*B?'At these numbers the Wealth Builder would not beat the '+yrs+' years left on your mortgage. ':'What is left over each month is too small for this quick estimate. ')+'Book a call and Dan will look at your other options with you.</div>';
  }
 }
 var touched=false;
 function nudge(){
  if(touched)return;touched=true;
  var nav=document.getElementById("wb3-steps"),aR=nav&&nav.querySelector('[data-wb3="nav-run"]');
  if(aR){aR.className="wb4-next";aR.setAttribute("href","#wb3-next");aR.setAttribute("data-wb3","nav-next-after-run");
   aR.innerHTML='<span>✓</span>Your next step<small>Apply or book a call</small>';
   var aN=nav.querySelector('[data-wb3="nav-next"]');if(aN)aN.style.display="none";
   nav.style.gridTemplateColumns="repeat(2,minmax(0,1fr))";}
 }
 [box["wb3-b"],box["wb3-p"],box["wb3-s"]].forEach(function(el){if(el)el.addEventListener("input",function(){fmt(el);calc();nudge()})});
 Y.addEventListener("input",function(){Y.value=String(Y.value).replace(/[^0-9]/g,"").slice(0,2);calc();nudge()});
 var f=run.querySelector(".wb3-fine");
 if(f)f.innerHTML="Estimate for illustration only. *Both the payoff and the interest comparison use the same "+(RATE*100).toFixed(2)+"% demo rate and assume your leftover cash goes against the balance every month. It is not a quote or a commitment to lend. Wealth Builder rates are variable; you get your TRU Rate after you apply or book a consultation.";
 calc();
 return true;
}
var t=0;(function poll(){if(go()||++t>80)return;setTimeout(poll,250)})();
}();
