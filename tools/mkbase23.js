const fs=require('fs');
const L=fs.readFileSync(process.argv[2]||'../tru-site-v21.js','utf8').split('\n');
// v21 layout: line0 header comment, lines1-3 TRU WB TOP block, line4 document.write(...), rest JS
const wi=L.findIndex(l=>l.startsWith('document.write('));
let html=JSON.parse(L[wi].slice('document.write('.length,-2));
const r=(a,b)=>{if(html.split(a).length!==2)throw new Error('not unique: '+a);html=html.replace(a,b)};
r('t=["/rate-watch","/apply-now","/loan-estimate-review","/5-day-heloc"]','t=["/rate-watch","/apply-now","/loan-estimate-review","/5-day-heloc","/wealth-builder","/book-a-call"]');
r('if(!a()){var i,o,c,l=!1;','if(!a()&&(window.__truPV||0)>=2){var i,o,c,l=!1;');
// ---- v23 (Dec 7, 2026): make today's add-on fixes permanent in the source
// 1) phone menu: Bootstrap 5-only call threw on Bootstrap 4.5.2 and stopped the menu fix after the first item
r(',window.bootstrap&&window.bootstrap.Dropdown&&window.bootstrap.Dropdown.getOrCreateInstance(t)','');
// 2) reverse mortgage guide: closing tags were double-escaped inside String.raw, so "<\/h2>" showed as text
{const s=html.indexOf('TRU RM GUIDE S'),e=html.indexOf('TRU RM GUIDE E');if(s<0||e<0)throw new Error('rm guide not found');
 const ts=html.indexOf('String.raw`',s),te=html.indexOf('`',ts+11);if(ts<0||te<0||te>e)throw new Error('rm template not found');
 const body=html.slice(ts+11,te);if(/<\/script/i.test(body.split('<\\/').join('</')))throw new Error('script tag in guide');
 html=html.slice(0,ts+11)+body.split('<\\/').join('</')+html.slice(te);}
const pre=`/* TRU PAGE COUNT: counts pages viewed this visit (sessionStorage tru_pv) so the Rate Watch pop-up waits until the 2nd page. (Dec 6, 2026) */
!function(){try{var k="tru_pv";window.__truPV=(parseInt(sessionStorage.getItem(k),10)||0)+1;sessionStorage.setItem(k,String(window.__truPV))}catch(e){window.__truPV=1}}();`;
const btn=`/* TRU WB QUICK RUN: "Run My Numbers" button right under the opening video on /wealth-builder (Dec 6, 2026) */
!function(){if((location.pathname.replace(/\\/+$/,"")||"/")!=="/wealth-builder")return;var n=0;function go(){if(document.getElementById("tru-wbqr"))return;var f=document.querySelector("#tru-calc-videos .tcv-frame");if(!f){if(++n<60)setTimeout(go,250);return}var w=document.createElement("div");w.id="tru-wbqr";w.style.cssText="text-align:center;margin:18px 0 6px";var a=document.createElement("a");a.href="#tru-vbcalc";a.textContent="Run My Wealth Builder Numbers \\u2192";a.style.cssText="display:inline-block;background:#d4a24c;color:#0f2a47;font-weight:800;font-size:18px;padding:15px 30px;border-radius:10px;text-decoration:none;box-shadow:0 6px 18px rgba(18,56,96,.25)";var s=document.createElement("div");s.textContent="Free calculator \\u00b7 no credit pull \\u00b7 takes about 2 minutes";s.style.cssText="margin-top:8px;font-size:13px;color:#5b6b7d";a.addEventListener("click",function(e){var c=document.getElementById("tru-vbcalc");if(c){e.preventDefault();c.scrollIntoView({behavior:"smooth",block:"start"})}try{window.posthog&&posthog.capture("wb_quick_run_click")}catch(x){}});w.appendChild(a);w.appendChild(s);f.parentNode.insertBefore(w,f.nextSibling)}"loading"===document.readyState?document.addEventListener("DOMContentLoaded",go):go()}();`;
const top=L.slice(1,wi).join('\n');
const rest=L.slice(wi+1).join('\n');
const cf=fs.readFileSync('../addons/contrast-fix-v1.js','utf8').replace('TRU CONTRAST FIX v1 (Dec 7, 2026)','TRU CONTRAST FIX (Dec 7, 2026; in the source since v23)');
fs.writeFileSync('base.json',JSON.stringify({header:L[0],top,pre,html,rest,btn,cf}));
console.log('ok',top.length,html.length,rest.length);
