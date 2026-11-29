"""Collect free-licence (PD / CC0 / CC BY, never SA) sperm whale media from Wikimedia Commons, with retries on 429."""
import json, time, sys, re, requests
from pathlib import Path
P = Path(__file__).resolve().parents[1]
UA = {'User-Agent': 'NaturexploreDocResearch/1.0 (non-commercial research script)'}
API = 'https://commons.wikimedia.org/w/api.php'
def get(params):
    for i in range(30):
        r = requests.get(API, params=dict(params, format='json'), headers=UA, timeout=60)
        if r.status_code == 200:
            try: return r.json()
            except Exception: pass
        wait = int(r.headers.get('retry-after', '0') or 0) or 120
        print('wait', r.status_code, max(wait, 60), flush=True); time.sleep(max(wait, 60))
    raise SystemExit('gave up')
ok = lambda L: L and 'SA' not in L and 'NC' not in L and 'ND' not in L and (L.startswith('CC BY') or L.startswith('CC0') or 'ublic domain' in L or L == 'PD' or L.startswith('PD'))
cats = ['Category:Physeter macrocephalus'] ; seen = set(); files = set()
while cats and len(seen) < 60:
    c = cats.pop(0)
    if c in seen: continue
    seen.add(c); cont = {}
    while True:
        d = get(dict(action='query', list='categorymembers', cmtitle=c, cmlimit=500, cmtype='file|subcat', **cont)); time.sleep(2)
        for m in d['query']['categorymembers']:
            if m['ns'] == 14 and not re.search(r'skelet|skull|strand|dead|museum|stamp|art|whaling|tooth|teeth|ambergris|carcass|map|bone|jaw', m['title'], re.I): cats.append(m['title'])
            elif m['ns'] == 6: files.add(m['title'])
        if 'continue' not in d: break
        cont = {'cmcontinue': d['continue']['cmcontinue']}
    print(c, len(files), flush=True)
files = sorted(files); out = {}
for i in range(0, len(files), 40):
    d = get(dict(action='query', titles='|'.join(files[i:i+40]), prop='imageinfo', iiprop='url|size|mime|extmetadata', iiextmetadatafilter='LicenseShortName|Artist|ImageDescription')); time.sleep(2)
    for p in d['query']['pages'].values():
        ii = (p.get('imageinfo') or [{}])[0]; m = ii.get('extmetadata', {})
        L = m.get('LicenseShortName', {}).get('value', '')
        if not ok(L): continue
        out[p['title']] = {'url': ii.get('url'), 'w': ii.get('width'), 'h': ii.get('height'), 'mime': ii.get('mime'), 'licence': L,
                           'author': re.sub('<[^>]+>', '', m.get('Artist', {}).get('value', '')).strip()[:120],
                           'desc': re.sub('<[^>]+>', '', m.get('ImageDescription', {}).get('value', '')).strip()[:200],
                           'page_url': 'https://commons.wikimedia.org/wiki/' + p['title'].replace(' ', '_')}
json.dump(out, open(P/'artifacts/search/commons_sperm.json', 'w'), indent=1)
print('done', len(files), 'files,', len(out), 'free-licence;', sum(1 for v in out.values() if v['mime'] and v['mime'].startswith('video')), 'videos')
