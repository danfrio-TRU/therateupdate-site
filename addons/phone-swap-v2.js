/* TRU PHONE SWAP v2 (Dec 10, 2026): v1 plus "Call or text" / "Call/text" next to the toll-free number now reads "Call" (the 844 line may not take texts). Was: TRU PHONE SWAP v1 (Dec 10, 2026): Dan's business phone is now (844) 775-5626. Rewrites any leftover (630) 360-3490 on the page (text, tel: links, aria labels, JSON-LD) to the new number, on load and for 15 seconds after, so content blocks and blog posts that still hold the old number show the new one. Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781 */
(function(){
  var RE=/\(630\)\s*360[\s.\-]?3490|\b630[\s.\-]360[\s.\-]3490\b/g, TEL=/(\+?1)?6303603490/g;
  function fixText(s){return s.replace(RE,'(844) 775-5626').replace(TEL,function(m,p){return (p||'')+'8447755626';});}
  function fixHref(s){return s.replace(/(tel:|sms:)(\+?1)?[\s.\-()]*630[\s.\-()]*360[\s.\-]*3490/gi,function(m,a,p){return a+(p||'')+'8447755626';}).replace(RE,'(844) 775-5626');}
  function walk(root){
    if(!root)return;
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false),n;
    while((n=w.nextNode())){
      var pe=n.parentNode&&n.parentNode.nodeName;
      if(pe==='SCRIPT'&&!(n.parentNode.type&&/ld\+json/.test(n.parentNode.type)))continue;
      if(pe==='STYLE')continue;
      var v=n.nodeValue;
      if(v&&(v.indexOf('3490')>-1)){var nv=fixText(v);if(nv!==v){n.nodeValue=nv;v=nv;}}
      if(v&&/call ?(or|\/) ?text/i.test(v)){
        var ctx=(n.parentNode&&n.parentNode.parentNode?n.parentNode.parentNode.textContent:v)||'';
        if(/775[\s.\-]?5626|775-LOAN/.test(ctx)){var nv2=v.replace(/\b(call) or text\b/gi,'$1').replace(/\b(call)\/text\b/gi,'$1');if(nv2!==v)n.nodeValue=nv2;}
      }
    }
    var els=(root.querySelectorAll?root.querySelectorAll('a[href*="3490"],[aria-label*="3490"],[title*="3490"],[content*="3490"],[value*="3490"],[data-phone]'):[]);
    for(var i=0;i<els.length;i++){
      var e=els[i];
      ['href','aria-label','title','content','value','data-phone'].forEach(function(a){var v=e.getAttribute(a);if(v&&v.indexOf('3490')>-1){var nv=(a==='href')?fixHref(v):fixText(v);if(nv!==v)e.setAttribute(a,nv);}});
    }
  }
  function run(){walk(document.body);var h=document.head;if(h){var s=h.querySelectorAll('script[type*="ld+json"],meta');for(var i=0;i<s.length;i++){if(s[i].nodeName==='META'){var c=s[i].getAttribute('content');if(c&&c.indexOf('3490')>-1)s[i].setAttribute('content',fixText(c));}else if(s[i].textContent.indexOf('3490')>-1){s[i].textContent=fixText(s[i].textContent);}}}}
  function start(){
    run();
    if(window.MutationObserver){
      var t=null,mo=new MutationObserver(function(){if(t)return;t=setTimeout(function(){t=null;run();},120);});
      mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true});
      setTimeout(function(){mo.disconnect();run();},15000);
    }
    window.addEventListener('load',run);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
