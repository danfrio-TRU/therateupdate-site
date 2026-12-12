/* TRU WB POLISH v2 (Dec 12, 2026) - /wealth-builder only. Replaces wb-polish-v1. Dan: Step 1 was confusing.
 1) Step 1 reads as "enter YOUR numbers": eyebrow "STEP 1 · ENTER YOUR NUMBERS", "Your ..." labels, gold-outlined boxes,
    and the boxes start EMPTY with gray examples (pre-filled sample numbers made it look already done).
    Until all 3 money boxes are filled, the result panel says "Your TRU Numbers will appear here".
 2) Debts are front and center: a highlighted gold box inside the form, "Have car loans, credit cards or student
    loans? Add them", with total balance + total monthly payments. The estimate pays off mortgage + those debts
    (balance added, their monthly payments added to the money working against the balance).
 3) Result panel "YOUR TRU NUMBERS": payoff years, what is working against the balance, "About $X less interest*"
    (mortgage only, same 6.99% demo rate both sides; hidden when debts are added because their rates are unknown).
 4) Strongest next step for an unfamiliar product: gold "Review My Numbers With Dan (free call)" first, green
    "Apply now" second, then "Watch how it works first (17 min)". data-tru-cta wb-run-review / wb-run-apply / wb-run-watch.
 5) Kept from v1: $ and commas as people type, years-left box, "household" pay, step-bar "Your next step" chip,
    closer-look message when spending >= pay. The folded full calculator is renamed "advanced calculator".
 Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
var P=location.pathname.replace(/\/+$/,"");if(P!=="/wealth-builder")return;
var RATE=0.0699;
var s=document.createElement("style");
s.textContent=[
".wb4-m{position:relative;display:block}.wb4-m>i{position:absolute;left:14px;top:50%;transform:translateY(-50%);font-style:normal;font-size:20px;font-weight:500;color:#13233a;pointer-events:none}.wb4-m>input{padding-left:30px!important}",
"#wb3-run a[data-wb3=run-next],#wb3-run .tru-wbrf{display:none!important}",
"#wb3-run .wb5-eye{display:inline-block;background:#e0b445;color:#0f2a4a;font-size:12px;font-weight:800;letter-spacing:.1em;padding:5px 10px;border-radius:6px;margin:0 0 8px}",
"#wb3-run .wb5-sub{margin:-6px 0 16px;color:#4a5a70;font-size:15px}",
"#wb3-run .wb3-in input{border:2px solid #e0b445!important;background:#fffdf6!important}",
"#wb3-run .wb3-in input:focus{outline:none;border-color:#0f2a4a!important;box-shadow:0 0 0 3px rgba(224,180,69,.35)}",
"#wb3-run .wb3-in input::placeholder{color:#a3adba;font-weight:400}",
"#wb5-debt{border:2px dashed #e0b445;background:#fff8e6;border-radius:12px;padding:14px 14px 12px}",
"#wb5-debt .h{display:flex;align-items:flex-start;gap:10px;margin:0 0 10px}",
"#wb5-debt .h b{display:block;font-size:17px;font-weight:800;color:#0f2a4a;line-height:1.25}",
"#wb5-debt .h small{display:block;font-size:13px;color:#6b5a2a;margin-top:2px}",
"#wb5-debt .ic{flex:none;width:34px;height:34px;border-radius:8px;background:#0f2a4a;color:#e0b445;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px}",
"#wb5-debt .row{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
"#wb5-debt label{font-size:13.5px!important}",
"#wb5-debt input{font-size:18px!important;padding:10px 12px 10px 28px!important}",
"@media(max-width:600px){#wb5-debt .row{grid-template-columns:1fr}}",
".wb3-out .k{font-size:13px!important}",
".wb3-out .sv{font-size:22px;font-weight:800;color:#e0b445;margin-top:4px}",
".wb3-out .wait{font-size:26px;font-weight:800;line-height:1.2;color:#fff}",
".wb3-out .wait-s{font-size:15px;color:#cfdbea;margin-top:6px}",
"#wb5-cta{display:none;flex-direction:column;gap:10px;margin-top:14px}",
"#wb5-cta.on{display:flex}",
"#wb5-cta a{text-decoration:none!important;border-radius:10px;text-align:center;font-weight:800}",
"#wb5-cta a.rv{background:#e0b445;color:#0f2a4a!important;font-size:18px;padding:15px 16px;box-shadow:0 6px 16px rgba(0,0,0,.25)}",
"#wb5-cta a.rv small{display:block;font-size:12.5px;font-weight:600;color:#3d3216;margin-top:2px}",
"#wb5-cta a.ap{background:#13804a;color:#fff!important;font-size:16px;padding:12px 16px}",
"#wb5-cta a.wt{background:transparent;color:#cfdbea!important;font-size:14.5px;font-weight:600;text-decoration:underline!important;padding:2px}",
"#wb3-steps a.wb4-next{background:#13804a!important;color:#fff!important}"
].join("");
(document.head||document.documentElement).appendChild(s);
function money(n){return "$"+Math.round(n).toLocaleString("en-US")}
function num(el){return el?(+(String(el.value).replace(/[^0-9.]/g,""))||0):0}
function fmt(el){var v=String(el.value).replace(/[^0-9]/g,"");el.value=v?(+v).toLocaleString("en-US"):""}
function moneyInput(id,ph){var w=document.createElement("span");w.className="wb4-m";w.innerHTML='<i>$</i><input id="'+id+'" type="text" inputmode="numeric" autocomplete="off" placeholder="'+ph+'">';return w}
function go(){
 var run=document.getElementById("wb3-run");
 if(!run||!run.getAttribute("data-first")||!run.querySelector(".tru-wbrf"))return false;
 if(run.getAttribute("data-wb5"))return true;run.setAttribute("data-wb5","1");
 // heading: eyebrow + subline (H2 text kept for Google)
 var hd=run.querySelector(".wb3-h");
 if(hd){var eye=document.createElement("div");eye.className="wb5-eye";eye.textContent="STEP 1 · ENTER YOUR NUMBERS";hd.parentNode.insertBefore(eye,hd);
  var sub=document.createElement("p");sub.className="wb5-sub";sub.textContent="Use your real numbers to see your TRU Numbers. 30 seconds, no credit pull, no contact info needed.";hd.parentNode.insertBefore(sub,hd.nextSibling)}
 // money boxes: empty, with examples
 var box={},PH={"wb3-b":"e.g. 300,000","wb3-p":"e.g. 8,500","wb3-s":"e.g. 5,000"};
 var LB={"wb3-b":"Your mortgage balance","wb3-p":"Your monthly household take-home pay","wb3-s":"Your monthly spending, including car and card payments (not your mortgage)"};
 ["wb3-b","wb3-p","wb3-s"].forEach(function(id){
  var o=document.getElementById(id);if(!o)return;
  var lab=o.closest("label");var w=moneyInput("wb5-"+id.slice(4),PH[id]);
  o.parentNode.replaceChild(w,o);box[id]=w.querySelector("input");
  if(lab&&lab.firstChild&&lab.firstChild.nodeType===3)lab.firstChild.nodeValue=LB[id];
 });
 var bl=box["wb3-b"].closest("label");
 var yl=document.createElement("label");
 yl.innerHTML='Years left on your mortgage<input id="wb4-y" type="text" inputmode="numeric" autocomplete="off" placeholder="e.g. 25">';
 bl.parentNode.insertBefore(yl,bl.nextSibling);
 var Y=document.getElementById("wb4-y");
 // highlighted debt box at the end of the inputs
 var inCol=bl.parentNode;
 var dbx=document.createElement("div");dbx.id="wb5-debt";
 dbx.innerHTML='<div class="h"><span class="ic">+</span><span><b>Have car loans, credit cards or student loans? Add them.</b><small>Most families do. The Wealth Builder can pay these off along with your mortgage. Optional.</small></span></div><div class="row"><label>Total balance of those debts</label><label>Total monthly payments on them</label></div>';
 var dl=dbx.querySelectorAll("label");
 dl[0].appendChild(moneyInput("wb5-db","e.g. 35,000"));dl[1].appendChild(moneyInput("wb5-dp","e.g. 900"));
 inCol.appendChild(dbx);
 var DB=document.getElementById("wb5-db"),DP=document.getElementById("wb5-dp");
 // result panel
 var out=document.getElementById("wb3-res");
 var cta=document.createElement("div");cta.id="wb5-cta";
 cta.innerHTML='<a class="rv" href="/book-a-call" data-tru-cta="wb-run-review">Review My Numbers With Dan<small>Free call. Bring these numbers; Dan checks them against your real TRU Rate.</small></a>'+
  '<a class="ap" href="/apply-now" data-tru-cta="wb-run-apply">Apply now: one application, 30+ lenders</a>'+
  '<a class="wt" href="#wb3-watch" data-tru-cta="wb-run-watch">Not sure yet? Watch how it works first (17 min)</a>';
 out.parentNode.insertBefore(cta,out.nextSibling);
 function calc(){
  var filled=box["wb3-b"].value&&box["wb3-p"].value&&box["wb3-s"].value;
  if(!filled){
   out.innerHTML='<div class="k">YOUR TRU NUMBERS</div><div class="wait">Your TRU Numbers will appear here</div><div class="wait-s">Fill in your mortgage balance, take-home pay and monthly spending. Add any car, card or student loan debt too.</div>';
   cta.classList.remove("on");return}
  cta.classList.add("on");
  var M=num(box["wb3-b"]),D=num(DB),Pm=num(DP),B=M+D,S=num(box["wb3-p"])-num(box["wb3-s"])+Pm,
      yrs=Math.min(40,Math.max(1,num(Y)||30)),r=RATE/12,N=yrs*12;
  var n=0;if(B>0&&S>r*B)n=-Math.log(1-r*B/S)/Math.log(1+r);
  if(n>0&&(D>0||n<N)){
   var line='<div class="k">YOUR TRU NUMBERS</div><div class="y">'+(n/12).toFixed(1)+' years</div>';
   if(D>0){
    line+='<div class="s">to pay off your mortgage <b>and</b> '+money(D)+' in other debts, with '+money(S)+' a month working against everything'+(n<N?', instead of '+yrs+' years left on your mortgage alone.':'.')+'</div>'+
     '<div class="s" style="font-size:13.5px;margin-top:6px">Dan can compare the interest on your car, card and student loans on a free call.</div>';
   }else{
    var pmt=M*r/(1-Math.pow(1+r,-N)),stdInt=pmt*N-M,bal=M,wbInt=0;
    for(var m=0;m<600&&bal>0.005;m++){var i=bal*r;wbInt+=i;bal=bal+i-S}
    var saved=Math.max(0,stdInt-wbInt);
    line+='<div class="s">instead of '+yrs+' years left on your mortgage, with '+money(S)+' a month working against your balance.</div>'+(saved>=1000?'<div class="sv">About '+money(Math.round(saved/1000)*1000)+' less interest*</div>':'');
   }
   out.innerHTML=line;
  }else{
   out.innerHTML='<div class="k">YOUR TRU NUMBERS</div><div class="y" style="font-size:26px">Your numbers need a closer look.</div>'+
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
 [box["wb3-b"],box["wb3-p"],box["wb3-s"],DB,DP].forEach(function(el){if(el)el.addEventListener("input",function(){fmt(el);calc();nudge()})});
 Y.addEventListener("input",function(){Y.value=String(Y.value).replace(/[^0-9]/g,"").slice(0,2);calc();nudge()});
 var f=run.querySelector(".wb3-fine");
 if(f)f.innerHTML="Estimate for illustration only. It uses a "+(RATE*100).toFixed(2)+"% demo rate and assumes your leftover cash goes against the balance every month. *The interest comparison is for your mortgage only, at the same demo rate on both sides. It is not a quote or a commitment to lend. Wealth Builder rates are variable; you get your TRU Rate after you apply or book a consultation.";
 var fs=run.querySelector("#wb3-full>summary b");if(fs)fs.textContent="Want lender-by-lender detail? Open the advanced calculator";
 calc();
 return true;
}
var t=0;(function poll(){if(go()||++t>80)return;setTimeout(poll,250)})();
}();
