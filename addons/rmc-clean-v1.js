/* TRU RMC CLEAN v1 (Dec 7, 2026) - /reverse-mortgage-calculator only, every device.
 The page carried the same embedded "TRU Guide" report as /reverse-mortgage, so two pages competed in Google for the
 same reverse mortgage guide content. This removes the repeated report sections (top bar, ribbon, hero, jump menu,
 basics, how it works, HECM vs private, spouse and heirs, its FAQ, guide cards, second CTA) and adds a link to the
 main guide at /reverse-mortgage. Kept: the calculator and its own sections and FAQ schema (#tru-rmc), "What it costs"
 (#costs - the page ranks for reverse mortgage cost searches), the balance illustration (#numbers), sources, the
 credibility strip and the disclosure footer.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
!function(){
if(location.pathname.replace(/\/+$/,"")!=="/reverse-mortgage-calculator")return;
var DROP="header.topbar,.ribbon,section.hero,nav.jump,#basics,#how-it-works,#eligibility,#family,#fit,#faq,section.resources,section.cta";
function link(){var c=document.getElementById("costs");if(!c||document.getElementById("tru-rmc-guide"))return;
 var a=document.createElement("div");a.id="tru-rmc-guide";
 a.style.cssText="max-width:960px;margin:28px auto;padding:18px 22px;border:1px solid #d9e1ea;border-left:4px solid #C9A227;border-radius:12px;background:#f5f8fb;font-size:17px;line-height:1.5;color:#0B1B2B";
 a.innerHTML='<strong style="color:#103860;font-size:19px">Want the full picture first?</strong><br>Who qualifies, how you receive the money, HECM vs. private reverse mortgages, what happens to heirs, and the top 10 questions are all in my complete guide. <a href="/reverse-mortgage" style="color:#103860;font-weight:800">Read the full reverse mortgage guide &rarr;</a>';
 c.parentNode.insertBefore(a,c)}
function clean(){var art=document.querySelector("article.tru-report");if(!art)return false;
 [].slice.call(art.children).forEach(function(el){if(el.matches(DROP))art.removeChild(el)});link();return true}
var n=0,iv=setInterval(function(){if(clean()||++n>60)clearInterval(iv)},200);
setTimeout(clean,4000);
}();
