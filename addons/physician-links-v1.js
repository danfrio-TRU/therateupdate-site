/* TRU PHYSICIAN LINKS v1 (Dec 30, 2026) - helps visitors and Google find /physician-mortgage-loans (new Dec 30).
 - Every page: a "Doctor Loans: 0% Down" link in the "Buy a Home" menu, right after the bad credit link
   (or after Down Payment Assistance, or at the end of that menu). No duplicate if a menu link already exists.
 - /first-time-home-buyer: a card in "Ways to need less cash up front" (#byh-more): "Doctor or dentist?".
 - /bank-statement-loans: a callout under the H1 for doctors who land on the self-employed hub.
 data-tru-cta phl-*; PostHog event physician_links_click {cta}.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
  if(window.__truPhl)return;window.__truPhl=1;
  var U="/physician-mortgage-loans",P=location.pathname.replace(/\/+$/,"")||"/";
  function track(c){try{if(window.posthog&&posthog.capture)posthog.capture("physician_links_click",{cta:c,page:P})}catch(e){}}
  function nav(){
    var top=document.getElementById("navbar-top");if(!top)return false;
    if(top.querySelector('a[href$="'+U+'"]'))return true;
    var links=top.querySelectorAll("a"),buyMenu=null,after=null,dpa=null,i,p,li;
    for(i=0;i<links.length;i++){
      p=links[i].pathname;li=links[i].closest("li");
      if(!(li&&li.parentNode&&li.parentNode.classList&&li.parentNode.classList.contains("dropdown-menu")))continue;
      if(p==="/first-time-home-buyer"&&!buyMenu)buyMenu=li.parentNode;
      if(p==="/bad-credit-mortgage"&&!after)after=li;
      if(p==="/down-payment-assistance"&&!dpa)dpa=li;
    }
    if(!buyMenu)return false;
    if(after&&after.parentNode!==buyMenu)after=null;
    if(!after&&dpa&&dpa.parentNode===buyMenu)after=dpa;
    var n=document.createElement("li");n.className="nav-item";
    var a=document.createElement("a");a.className="nav-link text-nowrap";a.href=U;a.textContent="Doctor Loans: 0% Down";
    a.setAttribute("data-tru-cta","phl-nav");a.addEventListener("click",function(){track("nav")});
    n.appendChild(a);
    buyMenu.insertBefore(n,after?after.nextSibling:null);
    return true;
  }
  function buyerCard(){
    if(P!=="/first-time-home-buyer")return true;
    var g=document.querySelector("#byh-more .byh-g");if(!g)return false;
    if(g.querySelector('a[href="'+U+'"]'))return true;
    var a=document.createElement("a");a.href=U;a.setAttribute("data-tru-cta","phl-buyer-card");
    a.innerHTML='<span class="t">Doctor or dentist?</span><span class="d">Physician loans go up to 100% financing with no PMI, and a signed contract can count as income.</span><span class="go">Doctor loans &rarr;</span>';
    a.addEventListener("click",function(){track("buyer-card")});
    g.appendChild(a);return true;
  }
  function creditCallout(){
    if(P!=="/bank-statement-loans")return true;
    if(document.getElementById("phl-callout"))return true;
    var h1=document.querySelector("h1");if(!h1)return false;
    var d=document.createElement("div");d.id="phl-callout";
    d.style.cssText="background:#fff8ea;border-left:5px solid #D4A24A;border-radius:10px;padding:12px 16px;margin:10px 0 16px;font-size:16px;line-height:1.5;color:#33475b";
    d.innerHTML='<b style="color:#103860">Physician, dentist or CRNA?</b> Even as a 1099 or contract doctor, a physician loan may fit better: up to 100% financing and no PMI. <a href="'+U+'" data-tru-cta="phl-bsl-callout" style="color:#103860;font-weight:700;border-bottom:2px solid #D4A24A;text-decoration:none">See doctor loans &rarr;</a>';
    d.querySelector("a").addEventListener("click",function(){track("bsl-callout")});
    h1.parentNode.insertBefore(d,h1.nextSibling);return true;
  }
  var k=0;
  function run(){var a=nav(),b=buyerCard(),c=creditCallout();if(!(a&&b&&c)&&++k<40)setTimeout(run,250)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
}();
