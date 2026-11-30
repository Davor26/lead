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
out = ["WHY ORCAS FLEE FROM PILOT WHALES — Naturexplore", '', 'FOOTAGE (provider | title | URL | licence)'] + foot
out += ['', 'PHOTOGRAPHS (provider | title — author | URL | licence)'] + photos
out += (['', 'AI IMAGES'] + ai) if ai else []
out += ['', 'MUSIC'] + [f"{music[m]['provider']} | \"{music[m]['title']}\" — {music[m]['author']} | {music[m]['page_url']} | {music[m]['licence']}" for m in used_m]
out += ['', 'NARRATION', 'Piper TTS (rhasspy/piper, MIT) | voice en_GB-cori-high | https://huggingface.co/rhasspy/piper-voices | trained on LibriVox recordings (public domain)',
        '', 'MAP DATA', 'Natural Earth via world-atlas | land 50m / 10m | https://github.com/topojson/world-atlas | Public domain',
        '', 'GRAPHICS', 'Diagrams, maps, text cards and silhouettes (pilot whale and orca silhouettes, the chase, mobbing, playback experiments, maps, size comparison, life timeline): original artwork made for this film (Naturexplore).',
        '', 'SCIENCE',
        'Selbmann, A. et al. (2022). Occurrence of long-finned pilot whales and killer whales in Icelandic coastal waters and their interspecific interactions. Acta Ethologica 25.',
        'de Stephanis, R. et al. (2015). Mobbing-like behavior by pilot whales towards killer whales: a response to resource competition or perceived predation risk? Acta Ethologica 18.',
        'Curé, C. et al. (2012). Pilot whales attracted to killer whale sounds: acoustically-mediated interspecific interactions in cetaceans. PLoS ONE 7(12): e52201.',
        'Curé, C. et al. (2019). Evidence for discrimination between feeding sounds of familiar fish and unfamiliar mammal-eating killer whale ecotypes by long-finned pilot whales. Animal Cognition 22.',
        'Aguilar Soto, N. et al. (2008). Cheetahs of the deep sea: deep foraging sprints in short-finned pilot whales off Tenerife (Canary Islands). Journal of Animal Ecology 77: 936–947.',
        'Mrusczok, M.-T. et al. (2023). First account of apparent alloparental care of a long-finned pilot whale calf by a female killer whale. Canadian Journal of Zoology 101.',
        'Baumgartner, C. D. et al. (2025). Interactions between killer whales and neonate long-finned pilot whales off South Iceland. Ecology and Evolution.',
        'Ellis, S. et al. (2024). The evolution of menopause in toothed whales. Nature 627: 579–585.',
        'Amos, B., Schlötterer, C. & Tautz, D. (1993). Social structure of pilot whales revealed by analytical DNA profiling. Science 260: 670–672.',
        'Stranding figures: New Zealand Department of Conservation (2017); Tasmanian government reports via Reuters/SBS (2020).', '']
(P.parents[1]/'output/pilotwhales/credits.txt').write_text('\n'.join(out), encoding='utf-8')
print(len(foot), 'clips;', len(photos), 'photos;', len(ai), 'AI;', len(used_m), 'music tracks')
