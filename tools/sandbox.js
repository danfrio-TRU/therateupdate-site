const SAFE=new Set(['Math','JSON','Array','Object','String','Number','Boolean','RegExp','Error','TypeError','Symbol','parseInt','parseFloat','isNaN','isFinite','encodeURIComponent','decodeURIComponent','encodeURI','decodeURI','undefined','NaN','Infinity','Map','Set','WeakMap','WeakSet','Promise','arguments','eval']);
function anything(onTouch){const f=function(){};let p;p=new Proxy(f,{get(t,k){if(k===Symbol.toPrimitive)return()=>'';if(k==='then')return undefined;onTouch();return p},apply(){onTouch();return p},construct(){onTouch();return p},set(){onTouch();return true},has(){return true}});return p}
function test(code,path,nowMs){
 let active=false;const touch=()=>{active=true};const q=[];
 const loc={pathname:path,href:'https://www.therateupdate.com'+path,hash:'',search:'',hostname:'www.therateupdate.com',host:'www.therateupdate.com',origin:'https://www.therateupdate.com',protocol:'https:'};
 const sched=(fn)=>{if(typeof fn==='function')q.push(fn);else touch();return 1};
 const evt={addEventListener:(t,fn)=>sched(fn),removeEventListener:()=>{}};
 const soft=(extra)=>new Proxy({},{get(t,k){if(k==='location')return loc;if(k in extra)return extra[k];if(k===Symbol.toPrimitive||k==='then')return undefined;touch();return anything(touch)},set(){touch();return true},has(){return true}});
 const timers={setTimeout:sched,setInterval:sched,requestAnimationFrame:sched,queueMicrotask:sched,clearTimeout:()=>{},clearInterval:()=>{}};
 const RD=Date;const FakeDate=function(...a){if(!new.target)return new RD(nowMs).toString();return a.length?new RD(...a):new RD(nowMs)};FakeDate.now=()=>nowMs;FakeDate.UTC=RD.UTC;FakeDate.parse=RD.parse;
 const win=soft({...evt,...timers,Date:FakeDate});const doc=soft({...evt,readyState:'complete'});
 const env=new Proxy({},{has(t,k){return typeof k==='string'&&!SAFE.has(k)},get(t,k){if(k===Symbol.unscopables)return undefined;if(k==='location')return loc;if(k==='Date')return FakeDate;if(k in timers)return timers[k];if(k==='window'||k==='self'||k==='globalThis'||k==='top'||k==='parent')return win;if(k==='document')return doc;if(k==='addEventListener')return evt.addEventListener;touch();return anything(touch)},set(t,k,v){touch();return true}});
 try{new Function('__env','with(__env){'+code+'\n}')(env);let n=0;while(q.length&&!active){if(++n>300){active=true;break}q.shift()()}}catch(e){active=true}
 return active}
const NOW=Date.now(),FUT=Date.UTC(2030,0,1);
module.exports={test:(c,p)=>test(c,p,NOW)||test(c,p,FUT)};
