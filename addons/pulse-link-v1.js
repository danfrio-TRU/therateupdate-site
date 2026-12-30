/* TRU PULSE LINK v1 (Dec 30, 2026): one menu link to MBS Pulse (https://command.therateupdate.com/, Dan's free
   market-data site) in the "Tools & Videos" menu, placed after the Rent vs Buy link (or the top program, or at the
   end). Purpose: a sitewide followed link from therateupdate.com to the subdomain for Google. Kept to one link
   (Dan, Dec 30: keep added content lean). Text only; no form, data or automation changes.
   PostHog event: pulse_link_click. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
  if(window.__truPulseLink)return;window.__truPulseLink=1;
  var URL_="https://command.therateupdate.com/";
  function item(){
    var li=document.createElement("li");li.className="nav-item";
    var a=document.createElement("a");a.className="nav-link text-nowrap tru-pulse-nav";a.href=URL_;
    a.setAttribute("data-tru-cta","pulse-nav");
    a.textContent="MBS Pulse: Today's Mortgage Rates";
    a.addEventListener("click",function(){try{window.posthog&&window.posthog.capture("pulse_link_click",{where:"nav"})}catch(e){}});
    li.appendChild(a);return li;
  }
  function nav(){
    var top=document.getElementById("navbar-top");if(!top)return false;
    if(top.querySelector(".tru-pulse-nav"))return true;
    var links=top.querySelectorAll("a"),menu=null,i,li0;
    for(i=0;i<links.length;i++){
      li0=links[i].closest("li");
      if(!(li0&&li0.parentNode&&li0.parentNode.classList&&li0.parentNode.classList.contains("dropdown-menu")))continue;
      if(links[i].pathname==="/mortgage-calculators"){menu=li0.parentNode;break}
    }
    if(!menu)return false;
    var after=menu.querySelector(".tru-rvz-nav"),a2;
    if(after)after=after.closest("li");
    if(!after){a2=menu.querySelectorAll(":scope > li > a");for(i=0;i<a2.length;i++){if(a2[i].pathname==="/wealth-builder"){after=a2[i].closest("li");break}}}
    menu.insertBefore(item(),after?after.nextSibling:null);
    return true;
  }
  var n=0;
  function run(){if(!nav()&&++n<40)setTimeout(run,250)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else setTimeout(run,300);
}();
