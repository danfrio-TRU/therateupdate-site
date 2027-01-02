/* TRU Conversion Paths v1, Jan 1 2027.
 * Adds intent-specific links and labels to established public paths.
 * No form handling, new telemetry calls, cookies, financial inputs or destination changes.
 * Existing data-tru-cta labels are preserved. */
(function(){
'use strict';
var p=location.pathname.replace(/\/+$/,'')||'/';
var pages=["/","/index","/todays-rates","/mortgage-calculators","/mortgage-basics","/blog","/mortgage-rate-videos","/watch-2027-mortgage-rates-housing-forecast","/apply-now","/start-your-mortgage-application","/get-pre-approved","/book-a-call","/book-an-appointment","/rate-watch","/compare-loan-estimates","/refinance-calculator","/dscr-loans","/loan-estimate-review","/diy-mortgage","/loan-programs","/loan-programs/conventional-loans","/loan-programs/fha-loans","/loan-programs/va-loans","/loan-programs/usda-loans","/loan-programs/jumbo-loans","/fha-streamline-calculator","/fha-refinance","/va-refinance","/down-payment-assistance","/reverse-mortgage","/bank-statement-loans","/no-income-documentation-mortgage","/wealth-builder","/buy-before-you-sell","/dscr-5-8-units","/dscr-cash-out-refinance","/dscr-calculator","/mortgage-payment-calculator","/home-buyer","/home-buyers","/homeowners","/investors","/homeowner-options","/refinance-rates","/home-purchase","/home-refinance","/about-us","/first-time-home-buyer","/5-day-heloc","/mortgage-basics/credit","/renovation-loans","/homeowners-insurance"];
if(pages.indexOf(p)<0&&!/^\/blog\/.+/.test(p))return;
var key=p==='/index'||p==='/'?'home':p.indexOf('/blog/')===0?'blog-article':p.replace(/^\//,'').replace(/[^a-z0-9-]+/gi,'-').toLowerCase();
function el(tag,text,cls){var n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;}
function label(a,kind){if(!a||!kind)return;var placement=a.closest('header,nav')?'nav':a.closest('footer')?'footer':a.closest('#tru-apply')?'application-chooser':a.closest('#tru-payment-compare-159')?'payment-compare':a.closest('#tru-market-center-v1')?'market-center':a.closest('#tru-doors')?'home-journey':a.closest('#tru-conversion-161,#tru-calc-jump-161')?'next-step':'content';if(!a.hasAttribute('data-tru-cta'))a.setAttribute('data-tru-cta','journey-'+key+'-'+kind+'-'+placement);if(!a.hasAttribute('data-tru-journey'))a.setAttribute('data-tru-journey',kind);if(!a.hasAttribute('data-tru-placement'))a.setAttribute('data-tru-placement',placement);}
function classify(a){
 var h=a.getAttribute('href');if(!h||h==='#')return null;
 if(h.toLowerCase().indexOf('tel:')===0)return 'phone';
 var u;try{u=new URL(h,location.href);}catch(e){return null;}
 if(u.protocol!=='https:'&&u.protocol!=='http:')return null;
 var host=u.hostname.toLowerCase(),path=u.pathname.replace(/\/+$/,'')||'/';
 if(host==='therateupdate.com'||host==='www.therateupdate.com'){
 return ({'/apply-now':'apply-start','/start-your-mortgage-application':'apply-start','/get-pre-approved':'preapproval','/book-a-call':'consultation','/book-an-appointment':'consultation','/rate-watch':'rate-alert','/loan-estimate-review':'loan-review','/compare-loan-estimates':'loan-comparison','/diy-mortgage':'self-guided','/mortgage-calculators':'calculators','/todays-rates':'market-rates','/watch-2027-mortgage-rates-housing-forecast':'watch-forecast'})[path]||null;
 }
 if(host==='crm.therateupdate.com'){if(path==='/apply')return 'secure-application';if(path==='/quote')return 'quick-quote';}
 if(host==='rw2.therateupdate.com'&&path==='/')return 'rate-alert-setup';
 if(host==='oncehub.com'&&path.toLowerCase()==='/truwithalanplatt')return 'consultation-booking';
 if(host==='loansifternow.optimalblue.com'&&path.indexOf('/consumer/quick-quotes/')===0)return 'live-pricing';
 return null;
}
function tag(){document.querySelectorAll('a[href]').forEach(function(a){var c=classify(a);if(c)label(a,c);});}
function css(){
 if(document.getElementById('tru-conversion-161-css'))return;
 var s=el('style');s.id='tru-conversion-161-css';s.textContent=[
 '#tru-conversion-161,#tru-calc-jump-161{box-sizing:border-box;max-width:1080px;width:100%;margin:16px auto;padding:16px;border:1px solid #cbd8e4;border-left:4px solid #d4a24a;border-radius:10px;background:#f5f8fc;color:#103860;text-align:left}',
 '#tru-conversion-161 h2{font:800 21px/1.3 Roboto,Arial,sans-serif!important;margin:0 0 6px!important;color:#103860!important}',
 '#tru-conversion-161 p,#tru-calc-jump-161 p{font:400 15px/1.5 Roboto,Arial,sans-serif;margin:0 0 10px!important;color:#33475b}',
 '#tru-conversion-161 .tru-conversion-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
 '#tru-conversion-161 a,#tru-calc-jump-161 a{display:block;box-sizing:border-box;min-height:44px;padding:10px 12px;border:1px solid #a8bfd4;border-radius:7px;background:#fff;color:#103860!important;font:700 14px/1.35 Roboto,Arial,sans-serif;text-decoration:none!important}',
 '#tru-conversion-161 a strong,#tru-conversion-161 a span{display:block}#tru-conversion-161 a span{margin-top:3px;font-weight:400;color:#46596d}',
 '#tru-conversion-161 a:hover,#tru-conversion-161 a:focus-visible,#tru-calc-jump-161 a:hover,#tru-calc-jump-161 a:focus-visible{outline:2px solid #d4a24a;outline-offset:2px}',
 '#tru-calc-jump-161 a{display:inline-flex;align-items:center;min-height:44px}',
 '#tru-payment-compare-159 .tru-pc-link-161{display:inline-block;margin:12px 12px 0 0;color:#103860;font-weight:700;text-decoration:underline}',
 '@media(max-width:600px){#tru-conversion-161,#tru-calc-jump-161{padding:12px}#tru-conversion-161 .tru-conversion-links{grid-template-columns:1fr}}'
 ].join('\n');document.head.appendChild(s);
}
function link(text,href,cta,kind){var a=el('a',text);a.href=href;a.setAttribute('data-tru-cta',cta);a.setAttribute('data-tru-journey',kind);return a;}
function watch(){
 if(p!=='/watch-2027-mortgage-rates-housing-forecast'||document.getElementById('tru-conversion-161'))return;
 var frame=document.querySelector('iframe[src*="CPhMJqVYaig"]');if(!frame)return;
 var a=frame.closest('.content-replace-content');if(!a)return;
 css();var s=el('div');s.id='tru-conversion-161';s.setAttribute('role','region');s.setAttribute('aria-labelledby','tru-conversion-161-heading');var h=el('h2','Choose your next mortgage step');h.id='tru-conversion-161-heading';s.appendChild(h);s.appendChild(el('p','Use the market outlook to decide what information you need next. You can start with a rate alert, a loan estimate review or a conversation.'));
 var row=el('div',null,'tru-conversion-links');
 [
 ['Track my target rate','Set up a free Rate Watch alert.','/rate-watch','rate-alert'],
 ['Compare an existing offer','Learn how the TRU Test works.','/compare-loan-estimates','loan-comparison'],
 ['Talk through my options','Schedule a free call with the team.','/book-a-call','consultation']
 ].forEach(function(v){var l=link(null,v[2],'watch-forecast-'+v[3],v[3]);l.appendChild(el('strong',v[0]));l.appendChild(el('span',v[1]));row.appendChild(l);});s.appendChild(row);a.appendChild(s);
}
function cardAdd(){
 var specs={
 '/blog': ['tru-2027-authority',[['Set a free rate alert','/rate-watch','blog-hub-rate-alert','rate-alert'],['Talk to a mortgage advisor','/book-a-call','blog-hub-consultation','consultation']]],
 '/mortgage-basics':['tru-2027-authority',[['Get pre-approved','/get-pre-approved','education-preapproval','preapproval'],['Have a mortgage offer? Compare it','/compare-loan-estimates','education-loan-comparison','loan-comparison']]],
 '/mortgage-rate-videos':['tru-search-opportunities-v1',[['Set a free rate alert','/rate-watch','videos-feature-rate-alert','rate-alert'],['Review my Loan Estimate','/loan-estimate-review','videos-feature-loan-review','loan-review']]]
 };
 var spec=specs[p];if(!spec)return;var parent=document.getElementById(spec[0]);if(!parent)return;
 var row=parent.querySelector('.tru-2027-links')||parent.querySelector('.tru-so-links')||parent.querySelector('div');if(!row)return;
 // Reuse existing card styles/structure only; do not insert into unknown markup.
 if(row.querySelectorAll('a').length<1)return;
 spec[1].forEach(function(v){if(!row.querySelector('a[href="'+v[1]+'"]'))row.appendChild(link(v[0],v[1],v[2],v[3]));});
}
function calculator(){
 if(p!=='/mortgage-calculators')return;
 var hub=document.getElementById('tru-calc-hub'),comp=document.getElementById('tru-payment-compare-159');if(!hub||!comp)return;
 css();
 if(!document.getElementById('tru-calc-jump-161')){var w=el('div');w.id='tru-calc-jump-161';w.setAttribute('role','region');w.setAttribute('aria-label','Compare mortgage payments');w.appendChild(el('p','Comparing two rates or loan terms? Run a side-by-side principal and interest estimate without entering contact information.'));w.appendChild(link('Compare two mortgage payments','#tru-payment-compare-159','calculator-payment-compare-jump','calculator-interaction'));var intro=hub.querySelector('p');if(intro)intro.insertAdjacentElement('afterend',w);else hub.prepend(w);}
 if(!comp.querySelector('[data-tru-cta="payment-compare-rate-alert"]')){var a=link('Waiting for a rate? Set a free alert','/rate-watch','payment-compare-rate-alert','rate-alert');a.className='tru-pc-link-161';comp.appendChild(a);}
}
function apply(){
 if(p!=='/start-your-mortgage-application'&&p!=='/apply-now')return;
 var chooser=document.getElementById('tru-apply');if(!chooser)return;
 var words={'Create your account':'Start a secure application','Tell us your numbers':'Get a quick quote','Review your options':'Talk to a mortgage advisor'};
 chooser.querySelectorAll('a.door h2').forEach(function(h){var k=h.textContent.trim();if(words[k]&&h.children.length===0)h.textContent=words[k];});
}
function rates(){
 if(p!=='/todays-rates')return;
 var a=document.querySelector('a[data-tru-cta="lockcall-apply"]');if(a&&a.textContent.trim()==='Lock in my rate'&&a.children.length===0)a.textContent='Start my mortgage application';
}
function run(){watch();cardAdd();calculator();apply();rates();tag();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
 [400,1500,3500,7000,12000].forEach(function(ms){setTimeout(run,ms);});
 // Tag dynamically inserted eligible links on direct user interaction without additional analytics calls.
 document.addEventListener('pointerdown',function(ev){if(ev.target&&ev.target.closest){var a=ev.target.closest('a[href]');if(a)label(a,classify(a));}},true);
 document.addEventListener('click',function(ev){if(ev.target&&ev.target.closest){var a=ev.target.closest('a[href]');if(a)label(a,classify(a));}},true);
})();
