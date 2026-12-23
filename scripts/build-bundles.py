#!/usr/bin/env python3
"""Rebuild add-on bundles for a loader.
Usage: python3 scripts/build-bundles.py STAGED_ROUTER.js
STAGED_ROUTER must be a loader whose bundle map is empty (var BS={}), so every page falls back to writing each
add-on; this script simulates it for every path the router names (plus /blog/x and an unknown path), writes one
bundles/b-<hash>.js per distinct add-on list, and prints the JSON list of hashes for the BS map.
Hash: djb2 (x=x*33 ^ char, 32-bit) of "commit:path" items joined with "|", same as the loader."""
import json, re, subprocess, sys, os
src = sys.argv[1]
sim = r"""
const fs=require('fs');const src=fs.readFileSync(process.argv[1],'utf8');
const keys=new Set(['/zzz-unknown','/blog/some-post','/blog','/']);
(src.match(/"\/[a-z0-9\/\-]*"/g)||[]).forEach(x=>keys.add(JSON.parse(x)));
const seqs={};
for(const k of keys){const out=[];global.document={write:s=>out.push(s)};global.location={pathname:k};global.window=global;eval(src);
 seqs[k]=out.map(s=>(s.match(/therateupdate-site@([0-9a-f]+)\/(addons\/[^"']+\.js)/)||[]).slice(1).join(':')).filter(Boolean);}
console.log(JSON.stringify(seqs));
"""
d = json.loads(subprocess.check_output(['node', '-e', sim, src]).decode())
def h(st):
    x = 5381
    for ch in st: x = ((x * 33) ^ ord(ch)) & 0xffffffff
    return format(x, '08x')
sets = {}
for k, v in d.items(): sets.setdefault('|'.join(v), []).append(k)
os.makedirs('bundles', exist_ok=True)
out = []
for key, paths in sets.items():
    if not key: continue
    hh = h(key); parts = []
    for item in key.split('|'):
        c, p = item.split(':')
        code = subprocess.check_output(['git', 'show', c + ':' + p]).decode()
        parts.append("\n;try{\n%s\n}catch(e){try{console.warn('tru addon %s',e)}catch(x){}}\n" % (code, p.split('/')[-1]))
    hdr = "/* TRU add-on bundle %s. Pages: %s%s. The add-ons below are the exact files at the commits the loader names, in loader order, each wrapped so one error cannot stop the rest:\n%s */\n" % (
        hh, ', '.join(sorted(paths)[:8]), ' ...' if len(paths) > 8 else '', '\n'.join(' - ' + i for i in key.split('|')))
    open('bundles/b-%s.js' % hh, 'w').write(hdr + ''.join(parts))
    out.append(hh)
print(json.dumps(sorted(out)))
