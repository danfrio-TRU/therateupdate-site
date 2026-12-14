/* TRU HOME SHOW NOTES v4 (Dec 14, 2026): also counts a post as Dan's when it carries the show-notes hero byline "Dan Frio, The Rate Update" or a data-tru-show-notes marker (the Dec 14 post had neither "By Dan Frio" nor the podcast line, so the strip kept showing Dec 11). Looks at the newest 5 posts instead of 3. Cache key tru_shownotes_v3.
 v3 (Dec 11, 2026): same as v2, but a post also counts as Dan's when it carries the "Prefer to listen" podcast line (the Dec 11 Week in Review post had no "By Dan Frio" byline, so the strip skipped it and showed Dec 10), and the date falls back to the "Published on" date in the /blog list. Cache key bumped to tru_shownotes_v2.
 v2 notes (Dec 11, 2026; v2 sits inside the site header at a fixed height, with its space reserved by the TRU NO-SHIFT block in the Custom Header Snippet, so other homepage banners moving around can no longer shift it) - homepage only. A "Follow along with today's show" strip right under the
 menu, linking to Dan's newest Daily Mortgage Update blog post, so viewers told "it's at the top of therateupdate.com"
 find it in one click. Picks the newest post on /blog whose page carries the "By Dan Frio" byline (skips LenderHomePage
 stock posts), shows its thumbnail (og:image), title and date; label reads TODAY'S SHOW NOTES when the post date is
 today in Chicago time, otherwise LATEST SHOW NOTES with the date. The strip's space is reserved before anything loads,
 so the page does not jump. Result cached in the browser for 15 minutes. Falls back to a plain link to /blog.
 Clicks tagged data-tru-cta "home-show-notes" / "home-show-notes-all" for PostHog.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
var k=location.pathname.replace(/\/+$/,"")||"/";if(k!=="/"&&k!=="/index")return;
if(document.getElementById("tru-shownotes"))return;
var hdr=document.querySelector("header");if(!hdr||!hdr.parentNode)return;
var CSS="#tru-shownotes{max-width:1140px;margin:14px auto 4px;padding:0 12px;box-sizing:border-box}#tru-shownotes .sn{display:flex;align-items:center;gap:16px;height:96px;box-sizing:border-box;overflow:hidden;background:#fff;border:2px solid #C9A227;border-radius:14px;padding:10px 16px;box-shadow:0 6px 18px rgba(16,56,96,.12);text-decoration:none!important;font-family:Roboto,-apple-system,'Segoe UI',Arial,sans-serif;color:#103860}#tru-shownotes .th{flex:0 0 136px;width:136px;height:76px;border-radius:8px;background:#103860 center/cover no-repeat;position:relative}#tru-shownotes .th:after{content:'\\25B6';position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:30px;height:30px;line-height:30px;text-align:center;border-radius:50%;background:rgba(204,0,0,.92);color:#fff;font-size:13px}#tru-shownotes .tx{flex:1 1 auto;min-width:0}#tru-shownotes .ey{display:block;font-size:12px;font-weight:800;letter-spacing:.08em;color:#c00;text-transform:uppercase;margin-bottom:3px}#tru-shownotes .ey b{color:#103860}#tru-shownotes .tt{display:block;font-size:19px;font-weight:800;line-height:1.25;color:#103860;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#tru-shownotes .sb{display:block;font-size:13.5px;color:#4a5b6d;margin-top:3px}#tru-shownotes .bt{flex:0 0 auto;display:flex;flex-direction:column;align-items:flex-end;gap:6px}#tru-shownotes .go{display:inline-block;background:#C9A227;color:#103860!important;font-weight:800;font-size:15px;padding:11px 18px;border-radius:8px;white-space:nowrap}#tru-shownotes .all{font-size:13px;font-weight:700;color:#103860!important;text-decoration:underline!important}@media (max-width:767px){#tru-shownotes{margin:10px auto 2px}#tru-shownotes .sn{flex-wrap:wrap;gap:10px;height:178px;padding:10px 12px;align-content:center}#tru-shownotes .th{flex-basis:96px;width:96px;height:54px}#tru-shownotes .tx{flex:1 1 calc(100% - 110px)}#tru-shownotes .tt{white-space:normal;font-size:16px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}#tru-shownotes .sb{display:none}#tru-shownotes .bt{flex:1 1 100%;flex-direction:row;align-items:center;justify-content:space-between}#tru-shownotes .go{flex:1 1 auto;text-align:center}}";
var st=document.createElement("style");st.id="tru-shownotes-css";st.textContent=CSS;(document.head||document.documentElement).appendChild(st);
var w=document.createElement("div");w.id="tru-shownotes";
w.innerHTML='<div class="sn" role="region" aria-label="Today\'s show notes"><a class="th" href="/blog" data-tru-cta="home-show-notes" aria-hidden="true" tabindex="-1"></a><div class="tx"><span class="ey">&#9679; Follow along with today\'s show</span><a class="tt" href="/blog" data-tru-cta="home-show-notes" style="text-decoration:none">Daily Mortgage Update: rates, the bond market and what it means for you</a><span class="sb">The charts, numbers and links Dan covers on the daily show, in one place.</span></div><div class="bt"><a class="go" href="/blog" data-tru-cta="home-show-notes">Read Today\'s Show Notes &rarr;</a><a class="all" href="/blog" data-tru-cta="home-show-notes-all">All daily updates</a></div></div>';
hdr.appendChild(w);
function chicagoToday(){try{return new Date().toLocaleDateString("en-US",{timeZone:"America/Chicago",month:"long",day:"numeric",year:"numeric"})}catch(e){return""}}
function fill(p){if(!p||!p.u)return;var go=w.querySelectorAll("a[href='/blog'][data-tru-cta='home-show-notes']");
 for(var i=0;i<go.length;i++)go[i].setAttribute("href",p.u);
 if(p.t)w.querySelector(".tt").textContent=p.t;
 if(p.i)w.querySelector(".th").style.backgroundImage="url('"+p.i.replace(/'/g,"%27")+"')";
 var today=p.d&&p.d===chicagoToday();
 w.querySelector(".ey").innerHTML="&#9679; "+(today?"Today's show notes":"Latest show notes")+(p.d&&!today?" <b>&middot; "+p.d.replace(/, \d{4}$/,"")+"</b>":"")+" &middot; follow along with the show";
 w.querySelector(".go").innerHTML=(today?"Read Today's Show Notes":"Read the Show Notes")+" &rarr;"}
var MO=["January","February","March","April","May","June","July","August","September","October","November","December"];function pubDate(a){for(var e=a,k=0;k<7&&e;k++,e=e.parentElement){var tx=e.textContent||"",all=tx.match(/Published on \d{1,2}\/\d{1,2}\/\d{4}/g);if(all&&all.length>1)return "";if(all){var x=all[0].match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);return MO[+x[1]-1]+" "+(+x[2])+", "+x[3]}}return ""}
var KEY="tru_shownotes_v3";
try{var c=JSON.parse(localStorage.getItem(KEY)||"null");if(c&&Date.now()-c.at<9e5){fill(c.p);return}}catch(e){}
function parse(h){return new DOMParser().parseFromString(h,"text/html")}
function run(){fetch("/blog",{credentials:"same-origin"}).then(function(r){return r.text()}).then(function(h){
 var D=parse(h),seen={},list=[],dates={};[].slice.call(D.querySelectorAll('a[href*="/blog/"]')).forEach(function(a){if(a.closest("nav,header,footer,aside"))return;var u=a.getAttribute("href").replace(/^https?:\/\/[^\/]+/,"").split("#")[0];if(!/^\/blog\/./.test(u)||seen[u])return;seen[u]=1;dates[u]=pubDate(a);list.push(u)});
 list=list.slice(0,5);var n=0;
 (function next(){if(n>=list.length)return;var u=list[n++];fetch(u,{credentials:"same-origin"}).then(function(r){return r.text()}).then(function(t){
  var m=t.match(/(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),\s+([A-Z][a-z]+ \d{1,2}, \d{4})\s*(?:&middot;|·)\s*By Dan Frio/);
  if(!m&&!/By Dan Frio|Prefer to listen|Dan Frio, The Rate Update|data-tru-show-notes/.test(t))return next();
  var P=parse(t);var og=P.querySelector('meta[property="og:image"]');var h1=P.querySelector("h1");var ot=P.querySelector('meta[property="og:title"]');
  var p={u:u,t:((h1&&h1.textContent)||(ot&&ot.getAttribute("content"))||"").replace(/\s+/g," ").trim(),i:og?og.getAttribute("content"):"",d:m?m[1]:(dates[u]||"")};
  fill(p);try{localStorage.setItem(KEY,JSON.stringify({at:Date.now(),p:p}))}catch(e){}
 }).catch(next)})();
}).catch(function(){})}
if(document.readyState==="complete")setTimeout(run,300);else window.addEventListener("load",function(){setTimeout(run,300)});
}();
