/* Verified TRU episode archive. Update records with confirmed YouTube metadata and live links. */
(function(){
'use strict';
var records=[
  {
    "id": "CPhMJqVYaig",
    "title": "Should You Buy a House Now or Wait? Mortgage Rates and Home Prices in 2027",
    "published": "2026-12-31T14:48:05Z",
    "duration": "PT12M35S",
    "thumb": "https://i.ytimg.com/vi/CPhMJqVYaig/maxresdefault.jpg",
    "article": "/blog/mortgage-rates-2027-year-end-review-housing-forecast",
    "watch": "/watch-2027-mortgage-rates-housing-forecast",
    "related": null,
    "description": "Dan Frio reviews mortgage rates, the housing market, and whether to buy a home now or wait in 2027."
  },
  {
    "id": "I756RevLygo",
    "title": "Mortgage Rates Rising Into 2 Fed Hikes: Can You Still Afford to Buy a House?",
    "published": "2026-12-30T15:54:52Z",
    "duration": "PT12M",
    "thumb": "https://i.ytimg.com/vi/I756RevLygo/maxresdefault.jpg",
    "article": "/blog/mortgage-rates-2-fed-hikes-rent-vs-buy-your-zip",
    "watch": "/watch-mortgage-rates-fed-hikes-rent-vs-buy",
    "related": null,
    "description": "Dan Frio’s December 30 mortgage market update on Fed expectations, mortgage rates and comparing renting versus buying."
  },
  {
    "id": "iRATuLN5XzI",
    "title": "How to Use Your Home Equity Without Losing Your Low Mortgage Rate",
    "published": "2026-12-29T19:00:04Z",
    "duration": "PT6M18S",
    "thumb": "https://i.ytimg.com/vi/iRATuLN5XzI/maxresdefault.jpg",
    "article": "/blog/how-to-use-your-home-equity-without-losing-your-low-mortgage-rate",
    "watch": "/watch-home-equity-keep-low-mortgage-rate",
    "related": null,
    "description": "Dan Frio explains home equity financing, HELOC options and ways to compare restructuring existing debt with keeping a current mortgage."
  },
  {
    "id": "Z_MqkAiC0j4",
    "title": "Home Sales Crashed but Prices Went UP: Housing Market Crash or Time to Buy?",
    "published": "2026-12-29T16:35:50Z",
    "duration": "PT11M15S",
    "thumb": "https://i.ytimg.com/vi/Z_MqkAiC0j4/maxresdefault.jpg",
    "article": "/blog/home-sales-hit-a-16-year-low-so-why-no-housing-crash",
    "watch": "/watch-home-sales-housing-market-december-2026",
    "related": null,
    "description": "Dan Frio discusses home sales, home prices, Treasury auctions and housing-market questions."
  },
  {
    "id": "rKja9e-ajZw",
    "title": "Should You Refinance or Get a HELOC? Check This ONE Number Before You Sign",
    "published": "2026-12-29T15:45:32Z",
    "duration": "PT1M51S",
    "thumb": "https://i.ytimg.com/vi/rKja9e-ajZw/maxresdefault.jpg",
    "article": null,
    "watch": null,
    "related": [
      "/refinance-calculator",
      "Refinance calculator"
    ],
    "description": null
  },
  {
    "id": "VQ6QnWVbmsE",
    "title": "Housing Market Crash 2027: Is It Finally Coming? Should You Buy a House Now?",
    "published": "2026-12-28T15:17:12Z",
    "duration": "PT11M5S",
    "thumb": "https://i.ytimg.com/vi/VQ6QnWVbmsE/maxresdefault.jpg",
    "article": "/blog/housing-market-crash-worse-than-2008-home-prices-end-2026-up-again",
    "watch": null,
    "related": null,
    "description": null
  },
  {
    "id": "LlPKoxxMD2w",
    "title": "Should I Buy a House or Rent in Chicago? Why NOBODY Is Selling Right Now",
    "published": "2026-12-28T15:00:26Z",
    "duration": "PT11M45S",
    "thumb": "https://i.ytimg.com/vi/LlPKoxxMD2w/maxresdefault.jpg",
    "article": null,
    "watch": null,
    "related": [
      "/rent-vs-buy-a-home",
      "Rent vs. buy"
    ],
    "description": null
  },
  {
    "id": "9mK3WsGqDnY",
    "title": "Mortgage Rates and the Housing Market Crash: Should You Buy a House Now?",
    "published": "2026-12-24T14:30:58Z",
    "duration": "PT12M2S",
    "thumb": "https://i.ytimg.com/vi/9mK3WsGqDnY/maxresdefault.jpg",
    "article": "/blog/mortgage-rates-christmas-eve-santa-vs-grinch-new-home-sales",
    "watch": null,
    "related": null,
    "description": null
  },
  {
    "id": "bV6XF9L8Ieg",
    "title": "Buying a House for the First Time? Why Your Lender Keeps Asking for More",
    "published": "2026-12-23T19:00:10Z",
    "duration": "PT18M29S",
    "thumb": "https://i.ytimg.com/vi/bV6XF9L8Ieg/maxresdefault.jpg",
    "article": null,
    "watch": null,
    "related": [
      "/mortgage-basics/application-checklist",
      "Application checklist"
    ],
    "description": null
  },
  {
    "id": "lvfwJvsgkAo",
    "title": "Mortgage Rates After PCE: Your Bills Are Up 3.4% but Target Stock Is Up 54%",
    "published": "2026-12-23T14:55:16Z",
    "duration": "PT11M17S",
    "thumb": "https://i.ytimg.com/vi/lvfwJvsgkAo/maxresdefault.jpg",
    "article": "/blog/mortgage-rates-after-pce-core-inflation-3-year-high",
    "watch": null,
    "related": null,
    "description": null
  },
  {
    "id": "aa81wPBdjzo",
    "title": "USDA Loan Changes: $0 Down Still Exists...But Does Your Town Still Qualify?",
    "published": "2026-12-22T19:00:17Z",
    "duration": "PT5M1S",
    "thumb": "https://i.ytimg.com/vi/aa81wPBdjzo/maxresdefault.jpg",
    "article": null,
    "watch": null,
    "related": [
      "/loan-programs/usda-loans",
      "USDA loans"
    ],
    "description": null
  },
  {
    "id": "5AKv0TZGnZ4",
    "title": "Mortgage Rates Could SKYROCKET If Inflation Runs Hot...or DROP If It Cools",
    "published": "2026-12-22T15:39:49Z",
    "duration": "PT9M33S",
    "thumb": "https://i.ytimg.com/vi/5AKv0TZGnZ4/maxresdefault.jpg",
    "article": "/blog/mortgage-rates-today-our-pce-inflation-forecast-hot-or-cool",
    "watch": null,
    "related": null,
    "description": null
  }
];
var path=location.pathname.replace(/\/+$/,'')||'/', hub='/mortgage-rate-videos', current=records.find(function(r){return r.watch===path||r.article===path;});
function node(tag,txt,cls){var n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n;}
function link(url,label,cls){var a=node('a',label,cls);a.href=url;return a;}
function css(){if(document.getElementById('tru-episodes-css'))return;var s=node('style');s.id='tru-episodes-css';s.textContent=`
#tru-episode-library-162{box-sizing:border-box;max-width:1160px;margin:22px auto 30px;padding:18px;color:#103860;font-family:Roboto,Arial,sans-serif}
#tru-episode-library-162 h1{font-size:clamp(28px,3.5vw,42px)!important;color:#103860!important;line-height:1.2!important;margin:0 0 10px!important;text-align:left!important}
#tru-episode-library-162 .tru-ep-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
#tru-episode-library-162 .tru-ep-card{display:flex;flex-direction:column;min-width:0;border:1px solid #d8e4ee;border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 3px 10px #163c6010}
#tru-episode-library-162 .tru-ep-image{display:block;aspect-ratio:16/9;background:#e9eff5;overflow:hidden}
#tru-episode-library-162 img{width:100%;height:100%;object-fit:cover;display:block}
#tru-episode-library-162 .tru-ep-copy{padding:15px;display:flex;flex-direction:column;flex:1;gap:9px;text-align:left}
#tru-episode-library-162 h2{font:700 18px/1.35 Roboto,Arial,sans-serif!important;color:#103860!important;margin:0!important}
#tru-episode-library-162 .tru-ep-date{font:400 13px/1.4 Roboto,Arial,sans-serif;color:#53657a}
#tru-episode-library-162 .tru-ep-primary{display:block;padding:10px 12px;background:#103860;color:white!important;border-radius:7px;text-align:center;font-weight:700;text-decoration:none!important;margin-top:auto}
#tru-episode-library-162 .tru-ep-secondary,.tru-ep-cross a{color:#103860!important;font-weight:700;text-decoration:underline!important}
.tru-ep-cross{max-width:1080px;margin:12px auto;padding:13px 17px;background:#f4f8fc;border-left:4px solid #d4a24a;border-radius:7px;font-size:15px;color:#103860;text-align:left}
@media(max-width:850px){#tru-episode-library-162 .tru-ep-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){#tru-episode-library-162 .tru-ep-grid{grid-template-columns:1fr}#tru-episode-library-162{padding:12px;margin:12px auto}}
`+(path===hub?'body > .section-banner-inner{display:none!important}':'')+(current&&current.watch===path?'body > .section-banner-inner,body > .tru5-strip{display:none!important}body > section.is-section.py-5.last-box.scroll-target{padding-top:12px!important}h1.content-replace-title{font-size:clamp(24px,3vw,36px)!important;line-height:1.18!important}':''); document.head.appendChild(s);}
function duration(d){var m=d.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);return m?[m[1]?m[1]+'h':'',m[2]?m[2]+'m':'',m[3]?m[3]+'s':''].filter(Boolean).join(' '):'';}
function archive(){if(document.getElementById('tru-episode-library-162'))return;var h=Array.from(document.querySelectorAll('h1')).find(function(n){return n.textContent.trim().toLowerCase()==='mortgage rate videos';});var target=Array.from(document.querySelectorAll('body > section')).find(function(n){return /Begin Your Home Loan Process Today/i.test(n.textContent);});if(!h||!target)return;var wrap=node('div');wrap.id='tru-episode-library-162';wrap.setAttribute('role','region');wrap.setAttribute('aria-label','Recent mortgage rate episodes');h.textContent='Mortgage Rate Videos & Show Notes';wrap.appendChild(h);wrap.appendChild(node('p','Watch Dan Frio’s latest mortgage market updates, read companion analysis and explore the tools mentioned in the show.'));var grid=node('div',null,'tru-ep-grid');records.forEach(function(r){var card=node('article',null,'tru-ep-card');card.dataset.videoId=r.id;var url=r.watch||r.article||'https://www.youtube.com/watch?v='+r.id;var imgLink=link(url,null,'tru-ep-image');imgLink.setAttribute('aria-label','View episode: '+r.title);var img=node('img');img.src=r.thumb;img.alt=r.title;img.loading='lazy';img.width=1280;img.height=720;imgLink.appendChild(img);card.appendChild(imgLink);var copy=node('div',null,'tru-ep-copy');copy.appendChild(node('div',new Date(r.published).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'America/Chicago'})+' · '+duration(r.duration),'tru-ep-date'));copy.appendChild(node('h2',r.title));copy.appendChild(link(url,r.watch?'Watch episode':r.article?'Watch & read':'Watch on YouTube','tru-ep-primary'));if(r.watch&&r.article)copy.appendChild(link(r.article,'Read companion article','tru-ep-secondary'));else if(r.article)copy.appendChild(link('https://www.youtube.com/watch?v='+r.id,'Watch on YouTube','tru-ep-secondary'));else if(r.related)copy.appendChild(link(r.related[0],'Related resource: '+r.related[1],'tru-ep-secondary'));card.appendChild(copy);grid.appendChild(card);});wrap.appendChild(grid);target.before(wrap);}
function cross(){if(document.getElementById('tru-episode-cross-162'))return;var anchor,items=[];if(current&&current.article===path){if(current.watch&&!Array.from(document.querySelectorAll('a[href]')).some(function(a){return new URL(a.href,location.href).pathname===current.watch;}))items.push([current.watch,'Watch this episode']);items.push([hub,'Browse recent episodes']);anchor=document.querySelector('h1');}else if(['/','/index','/blog','/todays-rates'].indexOf(path)>=0){anchor=document.querySelector('#tru-market-center-v1,#tru-2027-authority,#tru-search-opportunities-v1');items.push([hub,'Browse recent episodes and show notes']);}if(!anchor||!items.length)return;var box=node('div',null,'tru-ep-cross');box.id='tru-episode-cross-162';items.forEach(function(item,i){if(i)box.appendChild(document.createTextNode(' · '));box.appendChild(link(item[0],item[1]));});anchor.after(box);}
function schema(){if(!current||current.watch!==path)return;var id=current.id==='CPhMJqVYaig'?'tru-forecast-video-schema':'tru-episode-video-schema';var sc=document.getElementById(id);if(!sc){sc=node('script');sc.id=id;sc.type='application/ld+json';document.head.appendChild(sc);}sc.textContent=JSON.stringify({'@context':'https://schema.org','@type':'VideoObject',name:current.title,description:current.description,thumbnailUrl:[current.thumb],uploadDate:current.published,duration:current.duration,embedUrl:'https://www.youtube.com/embed/'+current.id,url:'https://therateupdate.com'+current.watch});}
function run(){css();if(path===hub)archive();else cross();schema();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
[500,1500,3500,6500,11000].forEach(function(t){setTimeout(run,t);});
})();