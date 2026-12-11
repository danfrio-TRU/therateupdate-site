/* TRU TOP PAGES CTA v1 (Dec 11, 2026) - next steps on two of the site's top pages, based on PostHog Dec 2-11.
 Top pages by visitors: / 177, /wealth-builder 160, /book-a-call 151, /rate-watch 145, /blog 81 (+ daily posts),
 /loan-estimate-review 61 (+ /compare-loan-estimates 26). Wealth Builder, Rate Watch, the TRU Test and every blog post
 already have a clear next step near the top. Two gaps:
 1) /blog (where the show sends viewers to "follow along") had no next step at all, and one post excerpt printed raw
    link code. Adds a "Following along with today's show?" box under the page title: open today's show notes (Dan's
    newest post, found by the "By Dan Frio" byline or the "Prefer to listen" podcast line, shared cache with the homepage strip), Set a Free Rate Alert,
    Book a Free Call. Turns raw <a href> text in post excerpts into a real link (YouTube / therateupdate.com only).
 2) /book-a-call: on a 1920x767 desktop the OnceHub calendar started at 892px, below the screen. Hides the city-skyline
    banner, the empty heading above the title and the Wealth Builder strip on this page only, so the calendar is on
    screen without scrolling. Calendar, hours and text unchanged.
 Clicks tagged data-tru-cta "blog-hub-*" for PostHog. Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
var P=location.pathname.replace(/\/+$/,"")||"/";
function css(t){var s=document.createElement("style");s.textContent=t;(document.head||document.documentElement).appendChild(s)}
function ready(f){if(document.readyState!=="loading")f();else document.addEventListener("DOMContentLoaded",f)}

/* ---------- /book-a-call: calendar above the fold ---------- */
if(P==="/book-a-call"){
 document.documentElement.classList.remove("tru-strip");
 css("html:not(.tru-x) body{padding-top:0!important}a.tru5-strip,body > .section-banner-inner,section.section-banner-inner{display:none!important}.tru-bac-empty{display:none!important}");
 ready(function(){
  [].slice.call(document.querySelectorAll("h2")).forEach(function(h){
   if(h.textContent.replace(/\s+/g,"")!=="")return;var c=h.parentElement;
   if(c&&c.textContent.replace(/\s+/g,"")===""&&!c.querySelector("iframe,img,form,a"))c.classList.add("tru-bac-empty");else h.classList.add("tru-bac-empty");
  });
 });
 return;
}

/* ---------- /blog hub: follow-along box + excerpt fix ---------- */
if(P!=="/blog")return;
css(".tru-bhub{margin:4px 0 22px;padding:16px 20px;background:#103860;border-left:6px solid #C9A227;border-radius:12px;color:#fff;box-shadow:0 6px 18px rgba(16,56,96,.18);font-family:Roboto,-apple-system,'Segoe UI',Arial,sans-serif;display:flex;align-items:center;gap:18px;flex-wrap:wrap}.tru-bhub *{font-family:inherit!important}.tru-bhub .tx{flex:1 1 320px;min-width:0}.tru-bhub .k{display:block;font-size:12px;font-weight:800;letter-spacing:.08em;color:#C9A227;margin-bottom:4px}.tru-bhub .t{display:block;color:#fff!important;font-size:19px;font-weight:800;line-height:1.3;text-decoration:none!important}.tru-bhub .t:hover{text-decoration:underline!important}.tru-bhub .s{display:block;font-size:13.5px;color:#c9d6e3;margin-top:3px}.tru-bhub .a{display:flex;flex-wrap:wrap;gap:10px;flex:0 0 auto}.tru-bhub .a a{display:inline-block;padding:10px 16px;border-radius:8px;font-weight:800;font-size:15px;text-decoration:none!important;white-space:nowrap}.tru-bhub .a .g{background:#C9A227;color:#103860!important}.tru-bhub .a .o{background:transparent;color:#fff!important;border:2px solid #fff}@media (max-width:767px){.tru-bhub{padding:14px}.tru-bhub .t{font-size:17px}.tru-bhub .a{flex:1 1 100%}.tru-bhub .a a{flex:1 1 100%;text-align:center}}");

function fixExcerpts(){
 var re=/<a\s+href="(https:\/\/(?:youtu\.be|(?:www\.)?youtube\.com|(?:www\.)?therateupdate\.com)\/[^"<>\s]*)"[^>]*>([^<]{1,80})<\/a>/i;
 var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),hits=[],n;
 while(n=w.nextNode()){if(n.parentElement&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentElement.tagName))continue;if(re.test(n.nodeValue))hits.push(n)}
 hits.forEach(function(t){var v=t.nodeValue,m=v.match(re);if(!m)return;var f=document.createDocumentFragment();
  f.appendChild(document.createTextNode(v.slice(0,m.index)));var a=document.createElement("a");a.href=m[1];a.textContent=m[2];
  if(!/therateupdate\.com/.test(m[1])){a.target="_blank";a.rel="noopener"}f.appendChild(a);
  f.appendChild(document.createTextNode(v.slice(m.index+m[0].length)));t.parentNode.replaceChild(f,t)});
}

function box(){
 if(document.getElementById("tru-bhub"))return null;var h1=document.querySelector("h1");if(!h1)return null;
 var d=document.createElement("aside");d.className="tru-bhub";d.id="tru-bhub";d.setAttribute("aria-label","Follow along with today's show");
 d.innerHTML='<div class="tx"><span class="k">FOLLOWING ALONG WITH TODAY\'S SHOW?</span><a class="t" data-tru-cta="blog-hub-show" href="/blog">Open the latest show notes &rarr;</a><span class="s">Every chart from the show, plus what it means for your rate.</span></div><div class="a"><a class="g" data-tru-cta="blog-hub-ratewatch" href="/rate-watch">Set a Free Rate Alert</a><a class="o" data-tru-cta="blog-hub-call" href="/book-a-call">Book a Free Call</a></div>';
 h1.parentNode.insertBefore(d,h1.nextSibling);return d;
}
var MO=["January","February","March","April","May","June","July","August","September","October","November","December"];function pubDate(a){for(var e=a,k=0;k<7&&e;k++,e=e.parentElement){var tx=e.textContent||"",all=tx.match(/Published on \d{1,2}\/\d{1,2}\/\d{4}/g);if(all&&all.length>1)return "";if(all){var x=all[0].match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);return MO[+x[1]-1]+" "+(+x[2])+", "+x[3]}}return ""}
function fill(d,p){if(!d||!p||!p.u)return;var a=d.querySelector(".t");a.href=p.u;a.textContent=p.t?p.t+" →":"Open the latest show notes →";
 var s=d.querySelector(".s");if(p.d)s.textContent="Show notes from "+p.d+": every chart, plus what it means for your rate."}

ready(function(){
 try{fixExcerpts()}catch(e){}
 var d=box();if(!d)return;
 var KEY="tru_shownotes_v2";
 try{var c=JSON.parse(localStorage.getItem(KEY)||"null");if(c&&c.p&&Date.now()-c.at<9e5){fill(d,c.p);return}}catch(e){}
 var seen={},list=[],dates={};
 [].slice.call(document.querySelectorAll('a[href*="/blog/"]')).forEach(function(a){if(a.closest("nav,header,footer,aside"))return;var u=(a.getAttribute("href")||"").replace(/^https?:\/\/[^\/]+/,"").split("#")[0].split("?")[0];if(!/^\/blog\/./.test(u)||seen[u])return;seen[u]=1;dates[u]=pubDate(a);list.push(u)});
 if(list.length){var a0=d.querySelector(".t");a0.href=list[0]}
 list=list.slice(0,3);var i=0;
 (function next(){if(i>=list.length)return;var u=list[i++];fetch(u,{credentials:"same-origin"}).then(function(r){return r.text()}).then(function(t){
  var m=t.match(/(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday),\s+([A-Z][a-z]+ \d{1,2}, \d{4})\s*(?:&middot;|·)\s*By Dan Frio/);
  if(!m&&!/By Dan Frio|Prefer to listen/.test(t))return next();
  var D=new DOMParser().parseFromString(t,"text/html"),og=D.querySelector('meta[property="og:image"]'),h=D.querySelector("h1");
  var p={u:u,t:((h&&h.textContent)||"").replace(/\s+/g," ").trim(),i:og?og.getAttribute("content"):"",d:m?m[1]:(dates[u]||"")};
  fill(d,p);try{localStorage.setItem(KEY,JSON.stringify({at:Date.now(),p:p}))}catch(e){}
 }).catch(next)})();
});
}();
