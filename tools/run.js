const fs=require('fs');const {test}=require('./sandbox');
const {pieces,units}=JSON.parse(fs.readFileSync('pieces.json','utf8'));
const all=[...pieces.map(p=>({...p,src:'html'})),...units.map(u=>({...u,src:'rest'}))];
let paths=fs.readFileSync('paths.txt','utf8').split(/\s+/).filter(Boolean);
const codeText=all.map(x=>x.code||'').join('\n').replace(/\\\//g,'/');
const lit=[...codeText.matchAll(/["'](\/[a-z0-9][a-z0-9\-\/]*)["']/g)].map(m=>m[1].replace(/\/+$/,'')).filter(p=>p&&!/\.(js|css|png|jpg|svg|webp|html)$/.test(p));
paths=[...new Set([...paths,...lit,'/index','/blog','/blog/zzz-tru-generic-post'])].filter(p=>!/^\/(gh|npm|video|embed|api|wp-|images?)\b/.test(p));
// sanity: a JS piece that does nothing is inactive; ensure gating works
const res=all.map((x,i)=>{if(x.kind!=='hscript'&&x.kind!=='js')return null;const act=paths.filter(p=>test(x.code,p));return act});
fs.writeFileSync('activity.json',JSON.stringify({paths,res}));
all.forEach((x,i)=>{if(res[i])console.log(i,x.src,x.kind,(x.text.length/1024).toFixed(1)+'KB','active on',res[i].length===paths.length?'ALL':res[i].length+': '+res[i].slice(0,5).join(' '))});
console.log('paths',paths.length);
