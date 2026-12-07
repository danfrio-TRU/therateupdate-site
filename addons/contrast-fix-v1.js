/* TRU CONTRAST FIX v1 (Dec 7, 2026) - every page, every device.
 The depth-pages style (html.tru-dp .tru-sheet h2) forces headings to navy with !important, which made
 headings that sit on dark navy panels (calculators, checkers, CTA boxes) navy-on-navy and unreadable.
 This finds h1-h3 headings whose text is dark while the panel behind them is dark, and makes that text white.
 Headings on light backgrounds are never touched.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
function rgb(s){var m=s&&s.match(/rgba?\(([^)]+)\)/);if(!m)return null;var v=m[1].split(",").map(Number);if(v.length===4&&v[3]<.35)return null;return v}
function lum(v){function f(x){x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)}return .2126*f(v[0])+.7152*f(v[1])+.0722*f(v[2])}
function bgOf(e){while(e&&e.nodeType===1){var cs=getComputedStyle(e);if(cs.backgroundImage&&cs.backgroundImage.indexOf("gradient")>-1){var g=rgb(cs.backgroundImage);if(g)return g}var b=rgb(cs.backgroundColor);if(b)return b;e=e.parentElement}return [255,255,255]}
function fix(){var hs=document.querySelectorAll("h1,h2,h3");for(var i=0;i<hs.length;i++){var h=hs[i];if(h.getAttribute("data-tru-cf")||!h.offsetHeight)continue;var c=rgb(getComputedStyle(h).color);if(!c)continue;var lc=lum(c),lb=lum(bgOf(h));if(lc<.2&&lb<.12){h.style.setProperty("color","#ffffff","important");h.setAttribute("data-tru-cf","1")}}}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",fix);else fix();
window.addEventListener("load",fix);setTimeout(fix,2500);setTimeout(fix,6000);
document.addEventListener("click",function(){setTimeout(fix,60)},true);
}();
