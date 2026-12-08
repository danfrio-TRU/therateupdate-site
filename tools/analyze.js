const fs=require('fs'),acorn=require('acorn');
const B=JSON.parse(fs.readFileSync('base.json','utf8'));
// ---- split html into pieces
const pieces=[];const re=/<script([^>]*)>([\s\S]*?)<\/script>|<style([^>]*)>([\s\S]*?)<\/style>|<!--[\s\S]*?-->/gi;let last=0,m;
const pushOther=t=>{if(t.trim())pieces.push({kind:'other',text:t})};
while((m=re.exec(B.html))){pushOther(B.html.slice(last,m.index));last=re.lastIndex;
 if(m[0].startsWith('<!--'))continue;
 if(m[0].toLowerCase().startsWith('<script')){const attrs=m[1];const isJS=!/type\s*=\s*["']?(?!text\/javascript|module)/i.test(attrs)&&!/\bsrc\s*=/.test(attrs);pieces.push({kind:isJS?'hscript':'other',text:m[0],code:m[2]})}
 else pieces.push({kind:'style',text:m[0],css:m[4]})}
pushOther(B.html.slice(last));
// ---- js units from rest
const units=[];const ast=acorn.parse(B.rest,{ecmaVersion:2022});for(const st of ast.body)units.push({kind:'js',text:B.rest.slice(st.start,st.end),code:B.rest.slice(st.start,st.end)});
units.push({kind:'js',text:B.btn,code:B.btn});
if(B.cf)units.push({kind:'js',text:B.cf,code:B.cf});
const others=pieces.filter(p=>p.kind==='other');
console.log('pieces',pieces.length,'hscript',pieces.filter(p=>p.kind==='hscript').length,'style',pieces.filter(p=>p.kind==='style').length,'other',others.length,'jsunits',units.length);
others.forEach(o=>console.log('OTHER:',o.text.slice(0,140).replace(/\n/g,' ')));
fs.writeFileSync('pieces.json',JSON.stringify({pieces,units}));
