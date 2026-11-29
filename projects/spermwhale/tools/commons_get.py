"""Download usable Commons photos (PD/CC0/CC BY) into assets/photos as wm_pNN.jpg and record metadata."""
import json, re, requests, sys
from pathlib import Path
from PIL import Image
P = Path(__file__).resolve().parents[1]
d = json.load(open(P/'artifacts/search/commons_files.json'))
mf = P/'assets/photos/photo_meta.json'; meta = json.load(open(mf))
have = {v.get('commons'): k for k, v in meta.items() if v.get('commons')}
n = len([k for k in meta if k.startswith('wm_p')])
for f, v in d.items():
    L = v['licence']
    if not L or any(x in L for x in ('SA', 'NC', 'ND', 'GFDL')) or not v['url'] or f in have or v['w'] < 1000: continue
    n += 1; name = f'wm_p{n:02d}.jpg'
    import time
    for i in range(6):
        r = requests.get(v['url'], headers={'User-Agent': 'Mozilla/5.0'}, timeout=120)
        if r.status_code == 200: break
        print('wait 11 min', r.status_code, flush=True); time.sleep(660)
    time.sleep(12)
    if r.status_code != 200: print('fail', r.status_code, f); n -= 1; continue
    open(P/'assets/photos'/name, 'wb').write(r.content)
    im = Image.open(P/'assets/photos'/name).convert('RGB')
    if max(im.size) > 3840: im.thumbnail((3840, 3840)); 
    im.save(P/'assets/photos'/name, quality=92)
    meta[name] = {'title': re.sub(r'_', ' ', f[5:]), 'credit': v['author'], 'page_url': v['page_url'], 'image_url': v['url'],
                  'provider': 'Wikimedia Commons', 'licence': L, 'size': im.size, 'commons': f}
    json.dump(meta, open(mf, 'w'), indent=1); print(name, L, im.size, f[5:70], flush=True)
