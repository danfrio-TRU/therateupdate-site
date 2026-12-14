/* TRU INDICATORS HOME v1 (Dec 14, 2026) - homepage only.
 Highlights the TRU Economic Indicators (TRU Pulse Survey) on the homepage:
 (1) a gold "TRU or FAKE?" ticker line in the hero, under the search box (above the fold);
 (2) a full band "Government Economic Indicators: TRU or FAKE?" mounted as the last child of the hero
     section (full width, flex-wrap), so the bundle's homepage section chain, which pins As Featured In right after the hero, cannot push it down: 7 cards, each with the official number, its source and release date, and a
     "TRU number" slot that says "Being counted" with a link to the survey. Big CTA to /tru-pulse-survey.
 Official numbers are static as of Dec 14, 2026 - update the DATA list when new releases come out.
 TRU numbers: set tru:"x.x%" on a card once survey results are published; until then it reads "Being counted".
 Clicks tagged data-tru-cta home-ind-*. To undo, point the loader back at tru-site-v103.js. */
!function(){
  var k=location.pathname.replace(/\/+$/,"")||"/";
  if(k!=="/"&&k!=="/index")return;
  var AS_OF="Dec 14, 2026";
  var DATA=[
    {t:"Inflation (CPI)",v:"3.7%",s:"BLS, Nov 2026, released Dec 10",q:"How much more do YOUR monthly bills cost than a year ago?",tru:""},
    {t:"Prices next 12 months",v:"3.5%",s:"Univ. of Michigan, Dec prelim (Dec 4)",q:"How much do YOU expect prices to rise next year?",tru:""},
    {t:"Unemployment rate",v:"4.0%",s:"BLS, Nov 2026, released Dec 4",q:"How secure does YOUR job feel?",tru:""},
    {t:"Wage growth",v:"+3.0%",s:"BLS avg. hourly earnings, Nov 2026",q:"How much did YOUR pay change this year?",tru:""},
    {t:"Consumer sentiment",v:"55.7",s:"Univ. of Michigan, Dec prelim (Dec 4)",q:"Is YOUR household better or worse off than a year ago?",tru:""},
    {t:"Home prices",v:"+2.1%",s:"S&P Case-Shiller National, Sept 2026 (Chicago +6.9%)",q:"What are homes near YOU doing?",tru:""},
    {t:"30-year mortgage rate",v:"7.23%",s:"Freddie Mac weekly average, Dec 10",q:"Where do YOU think rates are headed?",tru:""}
  ];
  var css="#tru-ind{background:linear-gradient(160deg,#0B1B2B 0%,#103860 100%);color:#fff;padding:56px 16px 60px;font-family:Inter,Roboto,Arial,sans-serif;position:relative;border-top:4px solid #D4A24A;border-bottom:4px solid #D4A24A}"+
  "#tru-ind .w{max-width:1180px;margin:0 auto}"+
  "#tru-ind .kick{display:inline-flex;gap:8px;align-items:center;background:#D4A24A;color:#0B1B2B;font:700 13px/1 Inter,Roboto,sans-serif;padding:8px 14px;border-radius:999px;letter-spacing:.3px}"+
  "#tru-ind .kick i{width:8px;height:8px;border-radius:50%;background:#c8311f;animation:tip 1.6s infinite}@keyframes tip{50%{opacity:.25}}"+
  "#tru-ind h2{font:700 clamp(30px,4.6vw,50px)/1.05 Oswald,Impact,sans-serif;margin:16px 0 10px;color:#fff;letter-spacing:.2px}"+
  "#tru-ind h2 b{color:#D4A24A}#tru-ind h2 em{font-style:normal;color:#ff6b57}"+
  "#tru-ind .lede{font-size:18px;color:#d9e3ee;max-width:62ch;margin:0 0 26px;line-height:1.5}"+
  "#tru-ind .g{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px}"+
  "#tru-ind .c{background:rgba(255,255,255,.06);border:1px solid rgba(212,162,74,.35);border-radius:14px;padding:16px 16px 14px;display:flex;flex-direction:column;gap:8px}"+
  "#tru-ind .c h3{font:700 14px/1.2 Inter,Roboto,sans-serif;text-transform:uppercase;letter-spacing:.6px;color:#D4A24A;margin:0}"+
  "#tru-ind .row{display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:stretch}"+
  "#tru-ind .gov,#tru-ind .tru{border-radius:10px;padding:10px;text-align:center}"+
  "#tru-ind .gov{background:#fff;color:#0B1B2B}#tru-ind .tru{background:rgba(31,138,76,.18);border:1px dashed #3fbf74;color:#fff;text-decoration:none;display:block}"+
  "#tru-ind .tru:hover{background:rgba(31,138,76,.32)}"+
  "#tru-ind .lab{display:block;font:700 10px/1 Inter,Roboto,sans-serif;letter-spacing:.8px;text-transform:uppercase;opacity:.75;margin-bottom:6px}"+
  "#tru-ind .num{display:block;font:700 30px/1 Oswald,Impact,sans-serif}"+
  "#tru-ind .tru .num{font-size:16px;line-height:1.25;padding-top:4px;color:#7fe0a6}"+
  "#tru-ind .src{font-size:12px;color:#b9c7d6;line-height:1.35}"+
  "#tru-ind .q{font-size:14px;color:#fff;line-height:1.4;margin-top:auto}"+
  "#tru-ind .fin{background:#D4A24A;border-color:#D4A24A;color:#0B1B2B!important;text-decoration:none!important}#tru-ind .fin h3{color:#0B1B2B}#tru-ind .fin .big{font:700 28px/1.1 Oswald,Impact,sans-serif}#tru-ind .fin .q{color:#0B1B2B}#tru-ind .fin .go{font-weight:800;font-size:15px}#tru-ind .fin:hover{filter:brightness(1.06)}"+
  "#tru-ind .cta{display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-top:28px}"+
  "#tru-ind .btn{display:inline-block;background:#D4A24A;color:#0B1B2B!important;font:800 19px/1 Inter,Roboto,sans-serif;padding:18px 28px;border-radius:12px;text-decoration:none!important;box-shadow:0 6px 20px rgba(212,162,74,.35)}"+
  "#tru-ind .btn:hover{filter:brightness(1.07)}"+
  "#tru-ind .why{font-size:14px;color:#d9e3ee;max-width:52ch;line-height:1.45}"+
  "#tru-ind .note{font-size:12px;color:#9fb1c4;margin-top:18px}"+
  "#tru-ind-tick{display:flex;justify-content:center;margin:10px auto 0;padding:0 12px}"+
  "#tru-ind-tick a{display:inline-flex;flex-wrap:wrap;justify-content:center;gap:8px;align-items:center;background:rgba(11,27,43,.85);border:2px solid #D4A24A;color:#fff!important;text-decoration:none!important;border-radius:999px;padding:9px 18px;font:600 15px/1.3 Inter,Roboto,sans-serif}"+
  "#tru-ind-tick b{color:#D4A24A}#tru-ind-tick u{text-decoration:none;color:#7fe0a6;font-weight:700}"+
  "@media(max-width:600px){#tru-ind{padding:40px 14px 44px}#tru-ind .btn{width:100%;text-align:center}#tru-ind-tick a{font-size:13px;border-radius:14px}}";
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function band(){
    var cards=DATA.map(function(d,i){
      return '<div class="c"><h3>'+esc(d.t)+'</h3><div class="row">'+
        '<div class="gov"><span class="lab">Official</span><span class="num">'+esc(d.v)+'</span></div>'+
        '<a class="tru" href="/tru-pulse-survey" data-tru-cta="home-ind-card-'+(i+1)+'"><span class="lab">TRU number</span><span class="num">'+(d.tru?esc(d.tru):'Being counted. Add yours &rarr;')+'</span></a>'+
        '</div><div class="src">'+esc(d.s)+'</div><div class="q">'+esc(d.q)+'</div></div>';
    }).join("");
    var s=document.createElement("section");s.id="tru-ind";s.setAttribute("aria-labelledby","tru-ind-h");
    s.innerHTML='<div class="w"><span class="kick"><i></i>TRU ECONOMIC INDICATORS &middot; LIVE SURVEY</span>'+
      '<h2 id="tru-ind-h">Government Economic Indicators: <b>TRU</b> or <em>FAKE?</em></h2>'+
      '<p class="lede">Washington says inflation is 3.7% and paychecks are up 3%. Does that match your grocery bill, your rent and your paycheck? Help us find out the <strong>TRU numbers</strong>. Answer 14 quick questions and we compare what real buyers and homeowners say against the official numbers, every month on The Rate Update.</p>'+
      '<div class="g">'+cards+'<a class="c fin" href="/tru-pulse-survey" data-tru-cta="home-ind-card-8"><h3>Your numbers</h3><span class="big">14 questions.<br>2 minutes.</span><span class="q">Tell us what you really pay, earn and expect. We publish the TRU numbers next to the official ones.</span><span class="go">Take the TRU Pulse Survey &rarr;</span></a></div>'+
      '<div class="cta"><a class="btn" href="/tru-pulse-survey" data-tru-cta="home-ind-main">Help Us Find the TRU Numbers &rarr;</a>'+
      '<div class="why">2 minutes. No credit pull. Thinking about buying or refinancing? Your answers also show where rates and prices are really hitting people like you.</div></div>'+
      '<div class="note">Official numbers as of '+AS_OF+'. Sources: U.S. Bureau of Labor Statistics, University of Michigan Surveys of Consumers, S&amp;P CoreLogic Case-Shiller, Freddie Mac Primary Mortgage Market Survey. The Freddie Mac figure is a national weekly average, not a rate offer.</div></div>';
    return s;
  }
  function tick(){
    var d=document.createElement("div");d.id="tru-ind-tick";
    d.innerHTML='<a href="#tru-ind" data-tru-cta="home-ind-tick"><b>TRU or FAKE?</b> Government says inflation is 3.7%. <u>What do YOUR bills say? &darr;</u></a>';
    d.querySelector("a").addEventListener("click",function(e){var t=document.getElementById("tru-ind");if(t){e.preventDefault();t.scrollIntoView({behavior:"smooth",block:"start"})}});
    return d;
  }
  function hero(){return document.querySelector("section.is-section.stackable-hero-d")}
  function run(){
    if(document.getElementById("tru-ind"))return true;
    var h=hero();
    if(!h)return false;
    var st=document.createElement("style");st.textContent=css+"section.stackable-hero-d{flex-wrap:wrap}#tru-ind{flex:0 0 100%;width:100%;margin:28px 0 -30px;z-index:1}";document.head.appendChild(st);
    h.appendChild(band());
    var anchor=document.getElementById("tru-hsearch")||document.getElementById("tru-hero-sub");
    if(anchor&&anchor.parentNode&&!document.getElementById("tru-ind-tick"))anchor.parentNode.insertBefore(tick(),anchor.nextSibling);
    return true;
  }
  function place(){var b=document.getElementById("tru-ind"),h=hero();if(b&&h&&b.parentNode!==h)h.appendChild(b);if(!document.getElementById("tru-ind-tick")){var a=document.getElementById("tru-hsearch")||document.getElementById("tru-hero-sub");if(a&&a.parentNode)a.parentNode.insertBefore(tick(),a.nextSibling)}}
  function go(){var n=0;(function t(){if((document.getElementById("tru-hsearch")||n>=30)&&run())return;if(++n<60)setTimeout(t,150)})();
    window.addEventListener("load",function(){setTimeout(place,800);setTimeout(place,3000)})}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(go,300)});else setTimeout(go,300);
}();
