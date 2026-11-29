"""credits.txt: one line per visual source actually used (provider | title | URL | licence), plus music, voice, AI image, data."""
import json
from pathlib import Path
P = Path(__file__).resolve().parents[1]
plan = json.load(open(P/'artifacts/plan.json'))
noaa = json.load(open(P/'assets/footage/noaa_meta.json'))
mk = json.load(open(P/'assets/footage/mixkit_meta.json'))
ph = json.load(open(P/'assets/photos/photo_meta.json'))
wm = json.load(open('/home/user/lead/projects/orcas/assets/footage/commons_meta.json'))
used = []
for n in sorted(plan, key=int):
    for s in plan[n]['shots']:
        if s['src'] not in used and not s['src'].startswith(('G:', 'BLACK')): used.append(s['src'])
foot, photos, ai = [], [], []
for k in used:
    if k.startswith('noaa_'):
        v = noaa[k[5:]]; foot.append(f"NOAA Fisheries | {v['title'].split(' - ')[0]} | {v['page_url']} | Public domain (U.S. Government work; credit: NOAA Fisheries)")
    elif k.startswith('wm_'):
        v = wm[k + '.webm']
        foot.append(f"Wikimedia Commons | {v['title']} — {v['author'].split(' Assessment')[0].strip() or 'see file page'} | {v['page_url']} | {v['licence']}")
    elif k.startswith('mk_'):
        v = mk[k + '.mp4']; foot.append(f"Mixkit | {v['title']} | {v['page_url']} | {v['licence']}")
    elif k.startswith('PH:'):
        v = ph[k[3:]]; who = f" — {v['credit']}" if v.get('credit') else ''
        photos.append(f"{v['provider']} | {v['title']}{who} | {v['page_url']} | {v['licence']}")
    elif k.startswith('IMG:'):
        ai.append(f"{k[4:]} | AI-generated image (muapi / Imagen 4 Fast), original for Naturexplore")
music = json.load(open(P/'assets/music/music_meta_all.json'))
mp = json.load(open(P/'artifacts/music_plan.json'))
used_m = []
for seg in mp['segments']:
    if seg[0] not in used_m: used_m.append(seg[0])
out = ["WHY EVEN ORCAS THINK TWICE ABOUT SPERM WHALES — Naturexplore", '', 'FOOTAGE (provider | title | URL | licence)'] + foot
out += ['', 'PHOTOGRAPHS (provider | title — author | URL | licence)'] + photos
out += ['', 'AI IMAGES'] + ai
out += ['', 'MUSIC'] + [f"{music[m]['provider']} | \"{music[m]['title']}\" — {music[m]['author']} | {music[m]['page_url']} | {music[m]['licence']}" for m in used_m]
out += ['', 'NARRATION', 'Piper TTS (rhasspy/piper, MIT) | voice en_GB-cori-high | https://huggingface.co/rhasspy/piper-voices | trained on LibriVox recordings (public domain)',
        '', 'MAP DATA', 'Natural Earth via world-atlas | land 50m / 10m | https://github.com/topojson/world-atlas | Public domain',
        '', 'GRAPHICS', 'Diagrams, maps, text cards and silhouettes (head cutaway, sound path, depth scale, marguerite formation, codas, size comparison): original artwork made for this film (Naturexplore).',
        '', 'SCIENCE',
        'Pitman, R.L. et al. (2001). Killer whale predation on sperm whales: observations and implications. Marine Mammal Science 17(3): 494–507.',
        'Miller, P.J.O. et al. (2008). Stereotypical resting behavior of the sperm whale. Current Biology 18(1): R21–R23.',
        'Sharma, P. et al. (2024). Contextual and combinatorial structure in sperm whale vocalisations. Nature Communications 15: 3617 (Project CETI).',
        'Gero, S., Whitehead, H. & Rendell, L. (2016). Individual, unit and vocal clan level identity cues in sperm whale codas. Royal Society Open Science 3: 150372.', '']
(P.parents[1]/'output/spermwhale/credits.txt').write_text('\n'.join(out), encoding='utf-8')
print(len(foot), 'clips;', len(photos), 'photos;', len(ai), 'AI;', len(used_m), 'music tracks')
