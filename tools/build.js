const fs=require('fs'),crypto=require('crypto');
const B=JSON.parse(fs.readFileSync('base.json','utf8'));
const {pieces,units}=JSON.parse(fs.readFileSync('pieces.json','utf8'));
const {paths,res}=JSON.parse(fs.readFileSync('activity.json','utf8'));
const NP=pieces.length;
const isOn=(i,p)=>{if(i<NP&&pieces[i].kind!=='hscript')return true;return res[i].includes(p)};
const all=[...pieces,...units];
function bundle(sel){const html=pieces.map((x,i)=>sel(i)?x.text:'').join('');
 return [B.header,B.top,B.pre,'document.write('+JSON.stringify(html).replace(/<\/script/gi,'<\\/script')+');',...units.map((u,j)=>sel(NP+j)?u.text+';':'')].filter(Boolean).join('\n')+'\n'}
fs.rmSync('out',{recursive:true,force:true});const VD=process.env.VER||'v22';fs.mkdirSync('out/'+VD,{recursive:true});
const files={};const map={};
const write=(js)=>{const h=crypto.createHash('sha1').update(js).digest('hex').slice(0,10);if(!files[h]){files[h]=js;fs.writeFileSync('out/'+VD+'/'+h+'.js',js)}return h};
const full=bundle(()=>true);fs.writeFileSync('out/'+VD+'/full.js',full);
for(const p of paths){map[p]=write(bundle(i=>isOn(i,p)))}
const blogG=map['/blog/zzz-tru-generic-post'];delete map['/blog/zzz-tru-generic-post'];
for(const p of Object.keys(map))if(p.startsWith('/blog/')&&map[p]===blogG)delete map[p];
fs.writeFileSync('out/map.json',JSON.stringify({map,blogG}));
const sz=Object.values(files).map(s=>s.length);
console.log('bundles',Object.keys(files).length,'full KB',(full.length/1024).toFixed(0),'bundle KB min/median/max',(Math.min(...sz)/1024).toFixed(0),(sz.sort((a,b)=>a-b)[sz.length>>1]/1024).toFixed(0),(Math.max(...sz)/1024).toFixed(0));
for(const p of ['/','/wealth-builder','/book-a-call','/rate-watch','/first-time-home-buyer',"/blog/zzz-tru-generic-post"])console.log(p,((files[p.startsWith('/blog/zzz')?blogG:map[p]]).length/1024).toFixed(0)+'KB');
