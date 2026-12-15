/* TRU INDICATORS v3 (Dec 15, 2026): same as v2, but after drawing it reads the live numbers from the Google Sheet
 "TRU Economic Indicators - Website Feed" (kept current weekdays 11:30am CT by the Zapier workflow of the same name)
 and updates the cards in place; the sheet's tru column fills the TRU slots. If the sheet can't be read, the built-in
 numbers below stay. Cached 30 min per browser (sessionStorage tru_ind_v3).
 v2 (Dec 14, 2026). Replaces tru-indicators-home-v1 (too tall: ~950px desktop, ~2,500px phone).
 Homepage: gold "TRU or FAKE?" pill under the hero search box, plus a compact strip (~230px desktop, under one
 screen on phones) at the bottom of the hero: 4 official numbers (CPI, 30-yr rate, home prices, wages), each with
 "TRU: ?" and one button to /tru-pulse-survey. Mounted as the last child of the hero section (flex-wrap) so the
 bundle's homepage section chain cannot push it down.
 /tru-pulse-survey: the full 7-indicator grid sits above the survey card; its button starts the survey (#tpStart)
 and the grid hides once the survey starts.
 Official numbers are static as of AS_OF; update DATA after new releases. Set tru on an item once survey results are
 published (shown instead of "?"). Clicks tagged data-tru-cta home-ind-* / pulse-ind-*. Undo: loader back to v103. */
!function(){
  var k=location.pathname.replace(/\/+$/,"")||"/";
  var HOME=(k==="/"||k==="/index"),PULSE=(k==="/tru-pulse-survey");
  if(!HOME&&!PULSE)return;
  var AS_OF="Dec 14, 2026";
  var DATA=[
    {id:"cpi",t:"Inflation (CPI)",sh:"Inflation",v:"3.7%",s:"BLS, Nov 2026, released Dec 10",ss:"BLS, Nov",q:"How much more do YOUR monthly bills cost than a year ago?",home:1,tru:""},
    {id:"exp",t:"Prices next 12 months",v:"3.5%",s:"Univ. of Michigan, Dec prelim (Dec 4)",q:"How much do YOU expect prices to rise next year?",tru:""},
    {id:"unemp",t:"Unemployment rate",v:"4.0%",s:"BLS, Nov 2026, released Dec 4",q:"How secure does YOUR job feel?",tru:""},
    {id:"wage",t:"Wage growth",sh:"Paychecks",v:"+3.0%",s:"BLS avg. hourly earnings, Nov 2026",ss:"BLS, Nov",q:"How much did YOUR pay change this year?",home:4,tru:""},
    {id:"sent",t:"Consumer sentiment",v:"55.7",s:"Univ. of Michigan, Dec prelim (Dec 4)",q:"Is YOUR household better or worse off than a year ago?",tru:""},
    {id:"hpi",t:"Home prices",sh:"Home prices",v:"+2.1%",s:"S&P Case-Shiller National, Sept 2026 (Chicago +6.9%)",ss:"Case-Shiller, Sept",q:"What are homes near YOU doing?",home:3,tru:""},
    {id:"rate",t:"30-year mortgage rate",sh:"30-yr rate",v:"7.23%",s:"Freddie Mac weekly average, Dec 10",ss:"Freddie Mac, Dec 10",q:"Where do YOU think rates are headed?",home:2,tru:""}
  ];
  var SRC='Official numbers as of '+AS_OF+'. Sources: U.S. Bureau of Labor Statistics, University of Michigan Surveys of Consumers, S&amp;P CoreLogic Case-Shiller, Freddie Mac Primary Mortgage Market Survey (a national weekly average, not a rate offer).';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function css(t){var s=document.createElement("style");s.textContent=t;document.head.appendChild(s)}
  var BASE=".tind{font-family:Inter,Roboto,Arial,sans-serif;color:#fff;background:linear-gradient(160deg,#0B1B2B 0%,#103860 100%)}"+
    ".tind .kick{display:inline-flex;gap:7px;align-items:center;background:#D4A24A;color:#0B1B2B;font:700 11px/1 Inter,Roboto,sans-serif;padding:6px 11px;border-radius:999px;letter-spacing:.4px}"+
    ".tind .kick i{width:7px;height:7px;border-radius:50%;background:#c8311f;animation:tip 1.6s infinite}@keyframes tip{50%{opacity:.25}}"+
    ".tind h2 b{color:#D4A24A}.tind h2 em{font-style:normal;color:#ff6b57}"+
    ".tind .btn{display:inline-block;background:#D4A24A;color:#0B1B2B!important;font:800 17px/1.15 Inter,Roboto,sans-serif;padding:15px 22px;border-radius:11px;text-decoration:none!important;text-align:center;border:0;cursor:pointer;box-shadow:0 6px 18px rgba(212,162,74,.3)}"+
    ".tind .btn:hover{filter:brightness(1.07)}.tind .note{font-size:11px;color:#9fb1c4;line-height:1.4}";

  /* ---------- HOMEPAGE: pill + compact strip ---------- */
  function homeStrip(){
    var items=DATA.filter(function(d){return d.home}).sort(function(a,b){return a.home-b.home});
    var s=document.createElement("section");s.id="tru-ind";s.className="tind";s.setAttribute("aria-labelledby","tru-ind-h");
    s.innerHTML='<div class="w"><div class="hd"><span class="kick"><i></i>TRU ECONOMIC INDICATORS</span>'+
      '<h2 id="tru-ind-h">Government numbers: <b>TRU</b> or <em>FAKE?</em></h2>'+
      '<p>Does Washington\'s math match your bills? Help us find the TRU numbers.</p></div>'+
      '<div class="g">'+items.map(function(d){return '<a class="c" data-ind="'+d.id+'" href="/tru-pulse-survey" data-tru-cta="home-ind-'+d.id+'"><span class="l">'+esc(d.sh)+'</span><span class="n"><span class="o">'+esc(d.v)+'</span><span class="t">TRU: '+(d.tru?esc(d.tru):'?')+'</span></span><span class="s">'+esc(d.ss)+'</span></a>'}).join("")+'</div>'+
      '<div class="ct"><a class="btn" href="/tru-pulse-survey" data-tru-cta="home-ind-main">Help Us Find the TRU Numbers &rarr;</a><span class="m">2 minutes &middot; no credit pull &middot; <a href="/tru-pulse-survey" data-tru-cta="home-ind-all">see all 7 indicators</a></span></div>'+
      '<div class="note">'+SRC+'</div></div>';
    return s;
  }
  var HCSS=BASE+"section.stackable-hero-d{flex-wrap:wrap}"+
    "#tru-ind{flex:0 0 100%;width:100%;margin:24px 0 -30px;z-index:1;border-top:3px solid #D4A24A;border-bottom:3px solid #D4A24A;padding:22px 16px 16px}"+
    "#tru-ind .w{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:minmax(230px,300px) 1fr auto;gap:14px 22px;align-items:center}"+
    "#tru-ind h2{font:700 27px/1.05 Oswald,Impact,sans-serif;margin:8px 0 4px;color:#fff}"+
    "#tru-ind .hd p{margin:0;font-size:14px;color:#d9e3ee;line-height:1.4}"+
    "#tru-ind .g{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}"+
    "#tru-ind .c{display:flex;flex-direction:column;gap:4px;background:rgba(255,255,255,.07);border:1px solid rgba(212,162,74,.4);border-radius:11px;padding:10px 12px;color:#fff!important;text-decoration:none!important}"+
    "#tru-ind .c:hover{background:rgba(255,255,255,.13)}"+
    "#tru-ind .l{font:700 11px/1 Inter,Roboto,sans-serif;letter-spacing:.6px;text-transform:uppercase;color:#D4A24A}"+
    "#tru-ind .n{display:flex;flex-direction:column;gap:4px}"+
    "#tru-ind .o{font:700 26px/1 Oswald,Impact,sans-serif}"+
    "#tru-ind .t{font:700 15px/1 Oswald,Impact,sans-serif;color:#7fe0a6}"+
    "#tru-ind .s{font-size:11px;color:#b9c7d6}"+
    "#tru-ind .ct{display:flex;flex-direction:column;gap:7px;align-items:stretch}"+
    "#tru-ind .m{font-size:12px;color:#d9e3ee;text-align:center}#tru-ind .m a{color:#D4A24A!important}"+
    "#tru-ind .note{grid-column:1/-1}"+
    "@media(max-width:1100px){#tru-ind .w{grid-template-columns:1fr 1fr}#tru-ind .g{grid-column:1/-1;order:2}#tru-ind .ct{order:1}#tru-ind .note{order:3}}"+
    "@media(max-width:700px){#tru-ind{padding:18px 12px 12px}#tru-ind .w{grid-template-columns:1fr;gap:12px}#tru-ind h2{font-size:24px}#tru-ind .g{grid-template-columns:1fr 1fr;gap:8px}#tru-ind .c{padding:9px 10px}#tru-ind .o{font-size:23px}#tru-ind .t{font-size:14px}#tru-ind .ct{order:3}#tru-ind .note{order:4;font-size:10px}}"+
    "#tru-ind-tick{display:flex;justify-content:center;margin:10px auto 0;padding:0 12px}"+
    "#tru-ind-tick a{display:inline-flex;flex-wrap:wrap;justify-content:center;gap:6px 8px;align-items:center;background:rgba(11,27,43,.85);border:2px solid #D4A24A;color:#fff!important;text-decoration:none!important;border-radius:999px;padding:8px 16px;font:600 15px/1.3 Inter,Roboto,sans-serif}"+
    "#tru-ind-tick b{color:#D4A24A}#tru-ind-tick u{text-decoration:none;color:#7fe0a6;font-weight:700}"+
    "@media(max-width:600px){#tru-ind-tick a{font-size:13px;border-radius:14px;padding:7px 12px}}";
  function tick(){
    var d=document.createElement("div");d.id="tru-ind-tick";
    d.innerHTML='<a href="#tru-ind" data-tru-cta="home-ind-tick"><b>TRU or FAKE?</b> Government says inflation is <span id="tru-ind-tick-cpi">3.7%</span>. <u>What do YOUR bills say? &darr;</u></a>';
    d.querySelector("a").addEventListener("click",function(e){var t=document.getElementById("tru-ind");if(t){e.preventDefault();t.scrollIntoView({behavior:"smooth",block:"center"})}});
    return d;
  }
  function hero(){return document.querySelector("section.is-section.stackable-hero-d")}
  function addTick(){if(document.getElementById("tru-ind-tick"))return;var a=document.getElementById("tru-hsearch")||document.getElementById("tru-hero-sub");if(a&&a.parentNode)a.parentNode.insertBefore(tick(),a.nextSibling)}
  function runHome(){
    if(document.getElementById("tru-ind"))return true;
    var h=hero();if(!h)return false;
    css(HCSS);h.appendChild(homeStrip());addTick();loadFeed();return true;
  }
  function placeHome(){var b=document.getElementById("tru-ind"),h=hero();if(b&&h&&b.parentNode!==h)h.appendChild(b);addTick()}

  /* ---------- /tru-pulse-survey: full grid above the survey ---------- */
  var PCSS=BASE+"#tru-ind-full{border-radius:16px;padding:24px 20px 18px;margin:0 0 22px;border:2px solid #D4A24A}"+
    "#tru-ind-full .hh{font:700 clamp(24px,3.6vw,36px)/1.08 Oswald,Impact,sans-serif!important;margin:10px 0 6px!important;color:#fff!important;border:0!important;padding:0!important;background:none!important;text-transform:none!important;letter-spacing:.2px!important}#tru-ind-full .hh:before,#tru-ind-full .hh:after{display:none!important}html body section#tru-ind-full.tind .hh b{color:#D4A24A!important;-webkit-text-fill-color:#D4A24A!important}html body section#tru-ind-full.tind .hh em{color:#ff6b57!important;-webkit-text-fill-color:#ff6b57!important;font-style:normal!important}#tru-ind-full h3{border:0!important;padding:0!important;background:none!important}#tru-ind-full h3:before{display:none!important}"+
    "#tru-ind-full .lede{font-size:15px;color:#d9e3ee;margin:0 0 16px;line-height:1.45;max-width:70ch}"+
    "#tru-ind-full .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}"+
    "#tru-ind-full .c{background:rgba(255,255,255,.06);border:1px solid rgba(212,162,74,.35);border-radius:12px;padding:12px;display:flex;flex-direction:column;gap:7px}"+
    "#tru-ind-full h3{font:700 12px/1.2 Inter,Roboto,sans-serif;text-transform:uppercase;letter-spacing:.6px;color:#D4A24A;margin:0}"+
    "#tru-ind-full .row{display:grid;grid-template-columns:1fr 1fr;gap:7px}"+
    "#tru-ind-full .gov,#tru-ind-full .tru{border-radius:9px;padding:8px;text-align:center}"+
    "#tru-ind-full .gov{background:#fff;color:#0B1B2B}#tru-ind-full .tru{background:rgba(31,138,76,.18);border:1px dashed #3fbf74}"+
    "#tru-ind-full .lab{display:block;font:700 9px/1 Inter,Roboto,sans-serif;letter-spacing:.8px;text-transform:uppercase;opacity:.75;margin-bottom:5px}"+
    "#tru-ind-full .num{display:block;font:700 26px/1 Oswald,Impact,Arial,sans-serif!important}#tru-ind-full .tru .num{color:#7fe0a6}"+
    "#tru-ind-full .src{font-size:11px;color:#b9c7d6;line-height:1.35}#tru-ind-full .q{font-size:13px;line-height:1.4;margin-top:auto}"+
    "#tru-ind-full .ct{margin:16px 0 10px}"+
    "@media(max-width:600px){#tru-ind-full{padding:16px 12px 14px}#tru-ind-full .lede{font-size:14px;margin-bottom:12px}#tru-ind-full .g{grid-template-columns:1fr;gap:7px}#tru-ind-full .c{display:grid;grid-template-columns:1fr 148px;gap:2px 10px;align-items:center;padding:9px 10px}#tru-ind-full .c h3{grid-column:1;grid-row:1;font-size:11px}#tru-ind-full .src{grid-column:1;grid-row:2;font-size:10px}#tru-ind-full .row{grid-column:2;grid-row:1/3;gap:5px}#tru-ind-full .q{display:none}#tru-ind-full .gov,#tru-ind-full .tru{padding:6px 4px}#tru-ind-full .lab{font-size:8px;margin-bottom:3px}#tru-ind-full .num{font-size:20px}#tru-ind-full .btn{width:100%}}";
  function runPulse(){
    if(document.getElementById("tru-ind-full"))return true;
    var p=document.getElementById("tru-pulse"),st=document.getElementById("tpStart");
    if(!p||!p.parentNode||!st)return false;
    css(PCSS);
    var s=document.createElement("section");s.id="tru-ind-full";s.className="tind";
    s.innerHTML='<span class="kick"><i></i>TRU ECONOMIC INDICATORS</span><div class="hh" role="heading" aria-level="2">Government numbers: <b>TRU</b> or <em>FAKE?</em></div>'+
      '<p class="lede">These are the official numbers. Your answers below build the TRU numbers next to them, from real buyers and homeowners. We compare the two every month on The Rate Update.</p>'+
      '<div class="g">'+DATA.map(function(d){return '<div class="c" data-ind="'+d.id+'"><h3>'+esc(d.t)+'</h3><div class="row"><div class="gov"><span class="lab">Official</span><span class="num o">'+esc(d.v)+'</span></div><div class="tru"><span class="lab">TRU</span><span class="num t">'+(d.tru?esc(d.tru):'?')+'</span></div></div><div class="src s">'+esc(d.s)+'</div><div class="q">'+esc(d.q)+'</div></div>'}).join("")+'</div>'+
      '<div class="ct"><button type="button" class="btn" data-tru-cta="pulse-ind-start">Start the survey: 2 minutes &darr;</button></div><div class="note">'+SRC+'</div>';
    p.parentNode.insertBefore(s,p);
    s.querySelector(".btn").addEventListener("click",function(){var b=document.getElementById("tpStart");if(b)b.click();s.style.display="none";var q=document.getElementById("tru-pulse");if(q)q.scrollIntoView({behavior:"smooth",block:"start"})});
    st.addEventListener("click",function(){s.style.display="none"});
    loadFeed();
    return true;
  }


  /* ---------- live numbers from the feed sheet ---------- */
  var FEED="https://docs.google.com/spreadsheets/d/1DaalKcMEX2yKQZcK6v-1Gx1gMLm9M8i0115rT4rEYTg/gviz/tq?tqx=out:csv&sheet=Sheet1";
  function csv(t){var rows=[],row=[],f="",q=false;for(var i=0;i<t.length;i++){var c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===","){row.push(f);f=""}else if(c==="\n"){row.push(f);rows.push(row);row=[];f=""}else if(c!=="\r")f+=c}if(f||row.length){row.push(f);rows.push(row)}return rows}
  function shortSrc(s){return String(s).replace(/^S&P Case-Shiller National,\s*/,"Case-Shiller, ").replace(/\s*\(.*\)$/,"").replace(/^BLS avg\. hourly earnings,/,"BLS,").replace(/^Freddie Mac weekly average,/,"Freddie Mac,").replace(/^Univ\. of Michigan,/,"UMich,").replace(/ (\d{4})$/,"")}
  function apply(map){
    DATA.forEach(function(d){var m=map[d.id];if(!m)return;if(m.official){d.v=m.official}if(m.source){d.s=m.source;d.ss=shortSrc(m.source)}d.tru=m.tru||d.tru});
    [].forEach.call(document.querySelectorAll("[data-ind]"),function(el){var d=null;DATA.forEach(function(x){if(x.id===el.getAttribute("data-ind"))d=x});if(!d)return;
      var o=el.querySelector(".o"),t=el.querySelector(".t"),s=el.querySelector(".s");
      if(o)o.textContent=d.v;if(s)s.textContent=PULSE?d.s:d.ss;if(t)t.textContent=(HOME?"TRU: ":"")+(d.tru||"?");});
    var tc=document.getElementById("tru-ind-tick-cpi");if(tc&&map.cpi&&map.cpi.official)tc.textContent=map.cpi.official;
  }
  function loadFeed(){
    try{var c=sessionStorage.getItem("tru_ind_v3");if(c){c=JSON.parse(c);if(Date.now()-c.t<18e5){apply(c.m);return}}}catch(e){}
    if(!window.fetch)return;
    var ctl=window.AbortController?new AbortController():null;var to=setTimeout(function(){if(ctl)ctl.abort()},6000);
    fetch(FEED,{signal:ctl?ctl.signal:undefined,credentials:"omit"}).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(t){
      clearTimeout(to);if(/^\s*</.test(t))return;var rows=csv(t);if(rows.length<2)return;var h=rows[0].map(function(x){return x.trim().toLowerCase()});
      var map={};rows.slice(1).forEach(function(r){var o={};h.forEach(function(k,i){o[k]=(r[i]||"").trim()});if(o.id)map[o.id]=o});
      apply(map);try{sessionStorage.setItem("tru_ind_v3",JSON.stringify({t:Date.now(),m:map}))}catch(e){}
    }).catch(function(){clearTimeout(to)});
  }
  function go(){
    var n=0;(function t(){var ok=HOME?((document.getElementById("tru-hsearch")||n>=30)&&runHome()):runPulse();if(ok)return;if(++n<60)setTimeout(t,150)})();
    if(HOME)window.addEventListener("load",function(){setTimeout(placeHome,800);setTimeout(placeHome,3000)});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(go,300)});else setTimeout(go,300);
}();
