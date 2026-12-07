/* TRU MOBILE NAV FIX v2 (Dec 7, 2026; v2 handles taps at document level so pages where the old block did attach its handler no longer open-then-close) - every page; acts only below 992px wide.
 The older TRU phone-menu block hides every dropdown on phones and replaces it with tap-to-expand parents, but it
 called bootstrap.Dropdown.getOrCreateInstance, which does not exist in the site's Bootstrap 4.5.2. It threw on the
 first menu item, so only "Buy a Home" was converted and the tap handler was never attached: no phone visitor could
 open any menu section (PostHog rage clicks on Free Tools, Refinance & Equity, Investors, Learn). This finishes the
 conversion without that call and attaches the tap/keyboard handler. Desktop menus are untouched.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
function small(){return window.innerWidth<992}
var CSS="@media (max-width:991.98px){#navbar-top .nav-link,#navbar-top .dropdown-item{min-height:44px;display:flex;align-items:center;padding:11px 16px;line-height:1.25}.navbar-toggler{min-width:44px;min-height:44px}#navbar-top .tru-nav-parent{position:relative;padding-right:48px;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}#navbar-top .tru-nav-parent *{pointer-events:none}#navbar-top .tru-nav-parent:after{content:'';position:absolute;right:20px;top:50%;width:9px;height:9px;margin-top:-6px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg);transition:transform .18s ease}#navbar-top .tru-open>.tru-nav-parent:after{transform:rotate(-135deg);margin-top:-2px}#navbar-top .dropdown-menu{display:none!important;position:static!important;transform:none!important;float:none;border:0;box-shadow:none;margin:0;padding:0 0 4px 12px}#navbar-top .tru-open>.dropdown-menu{display:block!important}}";
function convert(nav){
 [].slice.call(nav.getElementsByTagName("a")).forEach(function(a){
  if(a.getAttribute("data-toggle")!=="dropdown"&&a.getAttribute("data-bs-toggle")!=="dropdown"&&!a.classList.contains("tru-nav-parent"))return;
  if(!a.classList.contains("tru-nav-parent")){a.classList.add("tru-nav-parent");a.setAttribute("aria-expanded","false")}
  if(small()&&a.getAttribute("href")==="#")a.removeAttribute("href");
  a.setAttribute("role","button");a.setAttribute("tabindex","0");a.setAttribute("aria-haspopup","true");
 })}
function toggle(p){var li=p.parentNode,open=li.classList.contains("tru-open");
 [].slice.call(li.parentNode.children).forEach(function(s){if(s!==li){s.classList.remove("tru-open","show");var q=s.querySelector(".tru-nav-parent");q&&q.setAttribute("aria-expanded","false")}});
 li.classList.toggle("tru-open",!open);li.classList.remove("show");var m=li.querySelector(".dropdown-menu");m&&m.classList.remove("show");
 p.setAttribute("aria-expanded",open?"false":"true")}
function init(){var nav=document.getElementById("navbar-top");if(!nav)return false;
 if(!document.getElementById("tru-navfix2-css")){var s=document.createElement("style");s.id="tru-navfix2-css";s.textContent=CSS;document.head.appendChild(s)}
 convert(nav);
 if(nav.getAttribute("data-tru-navfix2"))return true;nav.setAttribute("data-tru-navfix2","1");
 document.addEventListener("click",function(e){if(!small())return;var p=e.target&&e.target.closest?e.target.closest("#navbar-top .tru-nav-parent"):null;if(!p)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();toggle(p)},true);
 document.addEventListener("keydown",function(e){if(!small()||(e.key!=="Enter"&&e.key!==" "))return;var p=e.target&&e.target.closest?e.target.closest("#navbar-top .tru-nav-parent"):null;if(p){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();toggle(p)}},true);
 return true}
var n=0,iv=setInterval(function(){if(init()||++n>50)clearInterval(iv)},200);
document.addEventListener("DOMContentLoaded",init);window.addEventListener("load",function(){var nav=document.getElementById("navbar-top");nav&&convert(nav)});
}();
