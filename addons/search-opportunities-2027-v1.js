/* TRU search opportunity pass v1 | 2027-01-01
 * Only selected URLs. No changes to rates, calculators, lead routing or qualification rules.
 * Evergreen metadata, helpful cross-links, a single verified watch page and VideoObject.
 */
(function(){
  'use strict';
  var path=location.pathname.replace(/\/+$/,'')||'/';
  var watch='/watch-2027-mortgage-rates-housing-forecast';
  var article='/blog/mortgage-rates-2027-year-end-review-housing-forecast';
  var data={
    '/refinance-rates':{
      title:'Refinance Rates Today: Compare Rates & Costs | The Rate Update',
      desc:'Explore refinance rates, compare payment and closing costs with our free calculator, and see options across 30+ lenders. Your actual rate depends on your loan.',
      heading:'Compare refinance payments and costs',
      text:'A lower rate is only part of the decision. Compare a potential refinance with your current mortgage, estimated closing costs and home equity alternatives before you decide.',
      links:[['Compare refinance options','/refinance-calculator'],['Today’s mortgage rates','/todays-rates']]
    },
    '/loan-programs/usda-loans':{
      title:'USDA Eligibility Map & Income Limits | The Rate Update',
      desc:'Check USDA property eligibility by address, find the household income limit for your county, and review zero-down loan requirements if you qualify.',
      heading:'Check USDA property and income eligibility',
      text:'Use the address and household income checks on this page. Eligibility depends on the property location, household income and other USDA requirements. The income-limit guide below is labeled by its publication year.',
      links:[['Estimate your mortgage payment','/mortgage-payment-calculator']]
    },
    '/fha-streamline-calculator':{
      title:'FHA Streamline Refinance Calculator + MIP Refund | The Rate Update',
      desc:'Estimate FHA Streamline refinance payment, maximum loan amount, potential MIP refund and closing costs. Check eligibility and compare your options.',
      heading:'Compare FHA Streamline with other refinance options',
      text:'Use the calculator below to estimate your FHA Streamline numbers; compare other refinance paths if you want to evaluate costs and savings side by side.',
      links:[['Compare refinance options','/refinance-calculator'],['Today’s mortgage rates','/todays-rates']]
    },
    '/dscr-5-8-units':{
      title:'5–8 Unit DSCR Loans: Rental Income & Eligibility | The Rate Update',
      desc:'Compare 5–8 unit DSCR loan guidelines for rental buildings and eligible mixed-use properties, including rent coverage, investor experience and short-term rental restrictions.',
      heading:'Can short-term rental income qualify a 5–8 unit DSCR loan?',
      text:'The three 5–8 unit programs compared on this page do not allow short-term rental income. If your property relies on nightly or vacation rental income, ask about alternative financing before relying on projected rents.',
      links:[['Run the DSCR calculator','/dscr-calculator'],['Explore DSCR loan options','/dscr-loans']]
    },
    '/todays-rates':{
      heading:'Follow the market and run your numbers',
      text:'See how market movements could affect your mortgage decision. Watch Dan’s latest year-end forecast or compare your own payment options.',
      links:[['Watch the 2027 mortgage forecast',watch],['Mortgage calculators','/mortgage-calculators'],['Compare refinance options','/refinance-calculator']]
    },
    '/mortgage-rate-videos':{
      heading:'Featured episode: 2027 mortgage rates and housing forecast',
      text:'Watch Dan Frio’s December 31 year-end review, or read the full market analysis and show notes.',
      links:[['Watch the full episode',watch],['Read the show notes',article]]
    }
  };
  data[article]={heading:'Watch the full 2027 mortgage and housing forecast',text:'Prefer to watch the show? Open the dedicated video page for this episode, with a direct link back to these notes.',links:[['Watch the episode',watch],['Today’s mortgage rates','/todays-rates']]};
  if(!data[path]&&path!==watch)return;
  var id='tru-search-opportunities-v1';
  function style(){
    if(document.getElementById(id+'-style'))return;
    var s=document.createElement('style');s.id=id+'-style';
    s.textContent='#'+id+'{max-width:1080px;margin:12px auto 20px;padding:16px 18px;border:1px solid #d5e0ea;border-left:5px solid #d4a24a;background:#f7fafc;border-radius:10px;color:#103860;text-align:left}#'+id+' h2{font:800 20px/1.3 Roboto,Arial,sans-serif!important;margin:0 0 6px!important;color:#103860!important}#'+id+' p{font:400 15px/1.5 Roboto,Arial,sans-serif;color:#33475b;margin:0 0 10px!important}#'+id+' .tru-search-links{display:flex;flex-wrap:wrap;gap:8px 12px}#'+id+' a{color:#103860!important;font-weight:700;text-decoration:underline!important;line-height:1.45}'+(path===watch?'body > .section-banner-inner,body > .tru5-strip{display:none!important}body > section.is-section.py-5{padding-top:12px!important}h1.content-replace-title{font-size:clamp(24px,3vw,36px)!important;line-height:1.18!important}':'');
    document.head.appendChild(s);
  }
  function meta(item){
    if(item.title&&document.title!==item.title)document.title=item.title;
    if(item.desc){var m=document.querySelector('meta[name="description"]');if(m&&m.content!==item.desc)m.content=item.desc;}
  }
  function addBox(item){
    if(document.getElementById(id))return true;
    var h=Array.from(document.querySelectorAll('h1')).find(function(x){return x.getBoundingClientRect().height>0&&x.textContent.trim()&&!/Begin Your Home Loan Process Today/i.test(x.textContent);});
    if(!h||!h.parentNode)return false;
    var sec=document.createElement('section');sec.id=id;sec.setAttribute('aria-labelledby',id+'-heading');
    var title=document.createElement('h2');title.id=id+'-heading';title.textContent=item.heading;sec.appendChild(title);
    var p=document.createElement('p');p.textContent=item.text;sec.appendChild(p);
    var links=document.createElement('div');links.className='tru-search-links';
    item.links.forEach(function(l){var a=document.createElement('a');a.textContent=l[0];a.href=l[1];a.setAttribute('data-tru-cta','search-opportunity-'+l[1].replace(/[^a-z0-9]+/gi,'-'));links.appendChild(a);});sec.appendChild(links);
    h.parentNode.insertBefore(sec,h.nextSibling);return true;
  }
  function videoSchema(){
    if(document.getElementById('tru-forecast-video-schema'))return;
    var v=document.querySelector('iframe[src*="CPhMJqVYaig"]');if(!v)return;
    var sc=document.createElement('script');sc.id='tru-forecast-video-schema';sc.type='application/ld+json';
    sc.textContent=JSON.stringify({'@context':'https://schema.org','@type':'VideoObject','name':'Goodbye 2026: What to Expect for Mortgage Rates and Home Prices in 2027','description':'Dan Frio reviews what moved mortgage rates, real estate and stocks in 2026 and discusses the outlook for 2027.','thumbnailUrl':['https://i.ytimg.com/vi/CPhMJqVYaig/hqdefault.jpg'],'uploadDate':'2026-12-31','embedUrl':'https://www.youtube.com/embed/CPhMJqVYaig','url':'https://www.therateupdate.com'+watch});document.head.appendChild(sc);
  }
  function run(){style();if(path===watch){videoSchema();return;}var item=data[path];meta(item);addBox(item);}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  [700,2500,7000].forEach(function(ms){setTimeout(run,ms);});
})();
