"""Download a curated list of Commons files (PD / CC BY only) and fetch the author for attribution."""
import json, re, time, requests, html
from pathlib import Path
from PIL import Image
P = Path(__file__).resolve().parents[1]
d = json.load(open(P/'artifacts/search/commons_files.json'))
PICK = ['Destination_Kaikoura-513966-sperm-whale-diving.jpg', 'Destination_Kaikoura-514081-sperm-whale.jpg', 'Sperm_whale_12.jpg', 'Sperm_whale_123.jpg',
 'Sperm_whale_Tim_Cole_NMFS_crop.jpg', 'Sperm_whale_blowhole_Vincze.jpg', 'Sperm_whale_blowing.jpg', 'Sperm_whale_surfacing.jpg',
 'Sperm_whale_swimming_in_water_close_up_physeter_catodon.jpg', 'Surface_Feeding_-_Sperm_Whale_Kaikoura_NZ.jpg', 'The_blow_of_the_spermwhale.jpg',
 'Zoomed_image_of_a_Sperm_Whale_(Physeter_macrocephalus).jpg', 'Anim1753_-_Flickr_-_NOAA_Photo_Library.jpg', 'Thomas_Beale_-_Boats_attacking_whales.jpg',
 'Sperm_whaling_-_The_capture.jpg', 'FMIB_35759_Sperm_Whaling_--_the_Chase.jpeg', 'Sperm_Whale_blowhole.jpg', 'Charles_Nordhoff,_Whaling_and_fishing,_1856.JPG']
H = {'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64)'}
mf = P/'assets/photos/photo_meta.json'; meta = json.load(open(mf))
have = {v.get('commons') for v in meta.values()}
def get(u):
    for i in range(8):
        try: r = requests.get(u, headers=H, timeout=120)
        except Exception as e: print('err', e, flush=True); time.sleep(30); continue
        if r.status_code == 200 and b'Wikimedia Error' not in r.content[:3000]: time.sleep(15); return r
        print('wait', r.status_code, u, flush=True); time.sleep(120)
n = max([int(k[4:6]) for k in meta if k.startswith('wm_p')] + [0])
for f in PICK:
    k = 'File:' + f
    if k in have: continue
    v = d[k]; url = html.unescape(v['url']).split('?')[0]
    tw = 1920 if v['w'] > 1920 else (1280 if v['w'] > 1280 else 0)
    r = get(url.replace('/commons/', '/commons/thumb/') + f'/{tw}px-' + url.rsplit('/', 1)[1] if tw else url)
    if not r: print('fail', f); continue
    n += 1; name = f'wm_p{n:02d}.jpg'
    open(P/'assets/photos'/name, 'wb').write(r.content)
    im = Image.open(P/'assets/photos'/name).convert('RGB')
    if max(im.size) > 3840: im.thumbnail((3840, 3840))
    im.save(P/'assets/photos'/name, quality=92)
    author = ''
    if 'BY' in v['licence'] and 'Public domain' not in v['licence']:
        pg = get(v['page_url'])
        if pg:
            m = re.search(r'id="fileinfotpl_aut"[^>]*>.*?</td>\s*<td[^>]*>(.*?)</td>', pg.text, re.S)
            if m: author = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', m.group(1)))).strip()
    meta[name] = {'title': f.rsplit('.', 1)[0].replace('_', ' '), 'credit': author, 'page_url': v['page_url'], 'image_url': url,
                  'provider': 'Wikimedia Commons', 'licence': v['licence'], 'size': im.size, 'commons': k}
    json.dump(meta, open(mf, 'w'), indent=1); print(name, v['licence'], im.size, author, f, flush=True)
print('done')
