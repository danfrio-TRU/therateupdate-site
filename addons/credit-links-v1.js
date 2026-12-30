/* TRU CREDIT LINKS v1 (Dec 30, 2026) - helps visitors and Google find /bad-credit-mortgage (new Dec 30, hub 5).
 - Every page: a "Bad Credit? Scores From 500" link in the "Buy a Home" menu, right after the credit score link
   (or after Down Payment Assistance, or at the end of that menu). No duplicate if a menu link already exists.
 - /first-time-home-buyer: a 7th card in "Ways to need less cash up front" (#byh-more): "Credit score under 620?".
 - /credit-score-to-buy-a-house: a callout under the H1 for readers who need a loan now.
 data-tru-cta crl-*; PostHog event credit_links_click {cta}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
  if(window.__truCrl)return;window.__truCrl=1;
  var U="/bad-credit-mortgage",P=location.pathname.replace(/\/+$/,"")||"/";
  function track(c){try{if(window.posthog&&posthog.capture)posthog.capture("credit_links_click",{cta:c,page:P})}catch(e){}}
  function nav(){
    var top=document.getElementById("navbar-top");if(!top)return false;
    if(top.querySelector('a[href$="'+U+'"]'))return true;
    var links=top.querySelectorAll("a"),buyMenu=null,after=null,dpa=null,i,p,li;
    for(i=0;i<links.length;i++){
      p=links[i].pathname;li=links[i].closest("li");
      if(!(li&&li.parentNode&&li.parentNode.classList&&li.parentNode.classList.contains("dropdown-menu")))continue;
      if(p==="/first-time-home-buyer"&&!buyMenu)buyMenu=li.parentNode;
      if((p==="/credit-score-to-buy-a-house"||p==="/mortgage-basics/credit")&&!after)after=li;
      if(p==="/down-payment-assistance"&&!dpa)dpa=li;
    }
    if(!buyMenu)return false;
    if(after&&after.parentNode!==buyMenu)after=null;
    if(!after&&dpa&&dpa.parentNode===buyMenu)after=dpa;
    var n=document.createElement("li");n.className="nav-item";
    var a=document.createElement("a");a.className="nav-link text-nowrap";a.href=U;a.textContent="Bad Credit? Scores From 500";
    a.setAttribute("data-tru-cta","crl-nav");a.addEventListener("click",function(){track("nav")});
    n.appendChild(a);
    buyMenu.insertBefore(n,after?after.nextSibling:null);
    return true;
  }
  function buyerCard(){
    if(P!=="/first-time-home-buyer")return true;
    var g=document.querySelector("#byh-more .byh-g");if(!g)return false;
    if(g.querySelector('a[href="'+U+'"]'))return true;
    var a=document.createElement("a");a.href=U;a.setAttribute("data-tru-cta","crl-buyer-card");
    a.innerHTML='<span class="t">Credit score under 620?</span><span class="d">FHA goes to 500, VA works with scores in the 500s, and some programs need no score at all.</span><span class="go">Bad credit options &rarr;</span>';
    a.addEventListener("click",function(){track("buyer-card")});
    g.appendChild(a);return true;
  }
  function creditCallout(){
    if(P!=="/credit-score-to-buy-a-house")return true;
    if(document.getElementById("crl-callout"))return true;
    var h1=document.querySelector("h1");if(!h1)return false;
    var d=document.createElement("div");d.id="crl-callout";
    d.style.cssText="background:#fff8ea;border-left:5px solid #D4A24A;border-radius:10px;padding:12px 16px;margin:10px 0 16px;font-size:16px;line-height:1.5;color:#33475b";
    d.innerHTML='<b style="color:#103860">Need a loan now, not later?</b> You may not have to wait for a higher score. FHA goes to 500, and some programs need no score at all. <a href="'+U+'" data-tru-cta="crl-credit-callout" style="color:#103860;font-weight:700;border-bottom:2px solid #D4A24A;text-decoration:none">See bad credit mortgage options &rarr;</a>';
    d.querySelector("a").addEventListener("click",function(){track("credit-callout")});
    h1.parentNode.insertBefore(d,h1.nextSibling);return true;
  }
  var k=0;
  function run(){var a=nav(),b=buyerCard(),c=creditCallout();if(!(a&&b&&c)&&++k<40)setTimeout(run,250)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
}();
