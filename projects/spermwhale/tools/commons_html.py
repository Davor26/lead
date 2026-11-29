"""Scrape Commons category + file pages (HTML) for licence and original URL; keep PD / CC0 / CC BY (no SA/NC/ND)."""
import re, json, sys, time, html, requests, urllib.parse
from pathlib import Path
P = Path(__file__).resolve().parents[1]
H = {'User-Agent': 'Mozilla/5.0'}
out_f = P/'artifacts/search/commons_files.json'
res = json.load(open(out_f)) if out_f.exists() else {}
def get(u):
    for i in range(8):
        r = requests.get(u, headers=H, timeout=60)
        if r.status_code == 200 and 'Wikimedia Error' not in r.text[:400]: time.sleep(22); return r.text
        print('  rate-limited, waiting 11 min', r.status_code, flush=True); time.sleep(660)
    return ''
skip = re.compile(r'\.(svg|ogg|wav|oga|mp3|png)$|range|map|skelet|squelette|distribution|catches|museum|dead|strand|Kaskelot|Revelation|Whippomorpha|Winter_Sperm|Redcar|tag_|marca|blauwal', re.I)
WANT = re.compile(r'Mother|mother|calf|Two_sperm|Four_sperm|pod|Sequence|diving|blow|surfacing|from_above|Tim_Cole|Anim1753|Zoomed|close_up|Strait|Oban|Physeter_macrocephalus_2009|Sperm_whale_12|Sperm_whale\.jpg|Pottwal|vitaly_sokol-dbw(3|4|10|12|14|15)sol\.jpg|about_to_Dive|Surface_Feeding|engrav|Engrav|whaling|Whaling|harpoon|Beale|Moby|Essex|Kaikoura-514081')
for cat in sys.argv[1:]:
    h = get('https://commons.wikimedia.org/wiki/' + cat)
    files = sorted(f for f in set(re.findall(r'href="/wiki/(File:[^"]+)"', h)) if WANT.search(f))
    print(cat, len(files), flush=True)
    for f in files:
        if (f in res and res[f]['licence']) or skip.search(f): continue
        fh = get('https://commons.wikimedia.org/wiki/' + f); time.sleep(1.2)
        lic = [x[1] for x in re.findall(r'class="[^"]*licensetpl(&#95;|_)short[^"]*"[^>]*>([^<]+)<', fh)]
        orig = re.search(r'href="(https://upload\.wikimedia\.org/wikipedia/commons/[^"]+)"[^>]*>Original file', fh) or re.search(r'class="fullImageLink"[^>]*><a href="(https://upload[^"]+)"', fh)
        size = re.search(r'\(([\d,]+) × ([\d,]+) pixels', fh)
        auth = re.search(r'id="fileinfotpl_aut"[^>]*>.*?</td>\s*<td[^>]*>(.*?)</td>', fh, re.S)
        L = ' / '.join(dict.fromkeys(html.unescape(x).strip() for x in lic))
        res[f] = {'licence': L, 'url': orig.group(1) if orig else None,
                  'w': int(size.group(1).replace(',', '')) if size else 0, 'h': int(size.group(2).replace(',', '')) if size else 0,
                  'author': re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', '', auth.group(1)))).strip()[:120] if auth else '',
                  'page_url': 'https://commons.wikimedia.org/wiki/' + f, 'cat': cat}
        json.dump(res, open(out_f, 'w'), indent=1)
        print(' ', L, res[f]['w'], f[:90], flush=True)
