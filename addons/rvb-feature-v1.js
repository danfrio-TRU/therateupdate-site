/* TRU RVB FEATURE v1 (Dec 30, 2026): makes the Rent vs Buy ZIP calculator (/rent-vs-buy-a-home) easy to find.
   - Homepage: highlighted "New free tool" bar under the hero search, above "What brings you here?"
   - /mortgage-calculators: featured card right under the Wealth Builder top-program card, and the old
     "Rent or Own Calculator" card renamed to "Rent vs Buy Calculator: Run Your ZIP"
   - Every page: menu links in "Tools & Videos" (under the top program) and "Buy a Home" (under How much house)
   Text and layout only; no form, data or automation changes. PostHog event: rvb_feature_click.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
  if(window.__truRvzFeature)return;window.__truRvbFeature2=1;
  var URL_="/rent-vs-buy-a-home",
      IMG="https://d2vfmc14ehtaht.cloudfront.net/1a8007e60e0d27a133/a873fc3ed6d2bb2dd88b8aa796f825dbf4f764df.jpg",
      TITLE="Rent vs Buy: Run Your ZIP Code",
      DESC="Enter any U.S. ZIP code and see whether buying or renting comes out ahead where you live, with home values, rent, taxes and insurance in one answer.",
      k=(location.pathname.replace(/\/+$/,"")||"/").toLowerCase();

  function css(){
    if(document.getElementById("tru-rvz-css"))return;
    var s=document.createElement("style");s.id="tru-rvz-css";
    s.textContent=
      "a.tru-rvz{display:flex!important;align-items:center;gap:18px;background:#fffcf5;border:2px solid #D4A24A;border-radius:14px;padding:14px 18px;margin:0 auto 18px;max-width:1080px;text-align:left;box-shadow:0 6px 20px rgba(11,27,43,.12);color:#0B1B2B;text-decoration:none!important}"+
      ".tru-rvz:hover{box-shadow:0 8px 26px rgba(11,27,43,.2)}"+
      "a.tru-rvz img{width:190px!important;max-width:34%!important;height:auto!important;aspect-ratio:16/9;object-fit:cover;border-radius:9px;flex:none;margin:0!important;display:block}"+
      "a.tru-rvz .rb{display:block;flex:1;min-width:0}"+
      ".tru-rvz .rk{display:inline-block;background:#103860;color:#fff;font:800 11.5px/1 Roboto,Arial,sans-serif;letter-spacing:.6px;padding:5px 9px;border-radius:4px;text-transform:uppercase}"+
      ".tru-rvz .rt{display:block;font:700 22px/1.2 Oswald,Roboto,Arial,sans-serif;color:#103860;margin:7px 0 4px}"+
      ".tru-rvz .rd{display:block;font:15px/1.45 Roboto,Arial,sans-serif;color:#33475b}"+
      ".tru-rvz .rbtn{flex:none;background:#D4A24A;color:#0B1B2B;font:800 16px/1 Roboto,Arial,sans-serif;padding:14px 20px;border-radius:8px;white-space:nowrap}"+
      "#tru-rvz-home{margin-top:6px}"+
      "#tru-rvz-calc{margin:0 0 20px;max-width:none}"+
      ".tru-rvz-nav{font-weight:700!important;color:#b07d1e!important}"+
      "@media(max-width:760px){a.tru-rvz{flex-direction:column!important;align-items:stretch;gap:10px;padding:12px}a.tru-rvz img{width:100%!important;max-width:none!important}.tru-rvz .rt{font-size:20px}.tru-rvz .rbtn{text-align:center}}";
    document.head.appendChild(s);
  }
  function track(where){try{window.posthog&&window.posthog.capture("rvb_feature_click",{where:where})}catch(e){}}
  function card(id,kicker,where){
    var a=document.createElement("a");a.id=id;a.className="tru-rvz";a.href=URL_;a.setAttribute("data-tru-cta","rvb-"+where);
    a.innerHTML='<img src="'+IMG+'" alt="Rent vs Buy calculator: run your ZIP code" width="1280" height="720" loading="lazy">'+
      '<span class="rb"><span class="rk">'+kicker+'</span><span class="rt">'+TITLE+'</span><span class="rd">'+DESC+'</span></span>'+
      '<span class="rbtn">Run My ZIP Code &rarr;</span>';
    a.addEventListener("click",function(){track(where)});
    return a;
  }
  function home(){
    if(k!=="/"&&k!=="/index")return true;
    if(document.getElementById("tru-rvz-home"))return true;
    var doors=document.getElementById("tru-doors");if(!doors||!doors.parentNode)return false;
    doors.parentNode.insertBefore(card("tru-rvz-home","New free tool &middot; Buyers &amp; renters","home"),doors);
    return true;
  }
  function calc(){
    if(k!=="/mortgage-calculators")return true;
    var done=!!document.getElementById("tru-rvz-calc");
    if(!done){
      var wb=document.getElementById("tru-vbc-card");if(!wb||!wb.parentNode)return false;
      wb.parentNode.insertBefore(card("tru-rvz-calc","Featured free calculator &middot; New","calc"),wb.nextSibling);
    }
    var cards=document.querySelectorAll("a.tch-card"),ok=false;
    for(var i=0;i<cards.length;i++){
      if(cards[i].pathname!==URL_)continue;
      var st=cards[i].querySelector("strong"),sp=cards[i].querySelector(".tch-b > span");
      if(st)st.textContent="Rent vs Buy Calculator: Run Your ZIP";
      if(sp)sp.textContent="Any U.S. ZIP code: see whether buying or renting wins where you live.";
      var im=cards[i].querySelector("img");if(im)im.alt="Rent vs Buy calculator thumbnail: free TRU calculator";
      ok=true;
    }
    return ok;
  }
  function navItem(where){
    var li=document.createElement("li");li.className="nav-item";
    var a=document.createElement("a");a.className="nav-link text-nowrap tru-rvz-nav";a.href=URL_;
    a.setAttribute("data-tru-cta","rvb-nav-"+where);
    a.textContent="NEW: Rent vs Buy, Run Your ZIP";
    a.addEventListener("click",function(){track("nav-"+where)});
    li.appendChild(a);return li;
  }
  function nav(){
    var top=document.getElementById("navbar-top");if(!top)return false;
    if(top.querySelector(".tru-rvz-nav"))return true;
    var links=top.querySelectorAll("a"),toolsMenu=null,buy=null,i,p,li0;
    for(i=0;i<links.length;i++){
      p=links[i].pathname;li0=links[i].closest("li");
      if(!(li0&&li0.parentNode&&li0.parentNode.classList&&li0.parentNode.classList.contains("dropdown-menu")))continue;
      if(p==="/mortgage-calculators"&&!toolsMenu)toolsMenu=li0.parentNode;
      if(p==="/how-much-house-can-i-afford"&&!buy)buy=li0;
    }
    var placed=false;
    if(toolsMenu){
      var after=null,items=toolsMenu.querySelectorAll(":scope > li > a");
      for(i=0;i<items.length;i++){if(items[i].pathname==="/wealth-builder"){after=items[i].closest("li");break}}
      toolsMenu.insertBefore(navItem("tools"),after?after.nextSibling:toolsMenu.firstChild);placed=true;
    }
    if(buy){buy.parentNode.insertBefore(navItem("buy"),buy.nextSibling);placed=true}
    return placed;
  }
  var n=0;
  function run(){
    css();
    var a=home(),b=calc(),c=nav();
    if(!(a&&b&&c)&&++n<40)setTimeout(run,250);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
}();
