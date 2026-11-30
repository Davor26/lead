"""Vertical Shorts (1080x1920) cut from the final film: blurred fill, film in the middle, hook title on top, burned captions below."""
import re, subprocess
from pathlib import Path
P = Path(__file__).resolve().parents[1]; O = P.parents[1]/'output/spermwhale/shorts'; O.mkdir(exist_ok=True)
FILM = P.parents[1]/'output/spermwhale/why_orcas_think_twice_sperm_whales.mp4'
SRT = (P.parents[1]/'output/spermwhale/why_orcas_think_twice_sperm_whales.srt').read_text()
FONT = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
SHORTS = [('short_1_35_orcas_vs_9_sperm_whales', 0.0, 43.6, ['35 ORCAS', 'VS 9 WHALES']),
          ('short_2_loudest_animal_on_earth', 194.2, 237.85, ['THE LOUDEST', 'ANIMAL ON EARTH']),
          ('short_3_they_make_a_flower', 613.24, 659.6, ['THEY MAKE', 'A FLOWER'])]
def ts(s): h, m, x = s.split(':'); return int(h) * 3600 + int(m) * 60 + float(x.replace(',', '.'))
def tc(t): t = max(t, 0); return f'{int(t//3600):02d}:{int(t%3600//60):02d}:{int(t%60):02d},{int(round(t%1*1000)) % 1000:03d}'
for name, a, b, hook in SHORTS:
    cues = []
    for blk in SRT.strip().split('\n\n'):
        L = blk.split('\n'); s, e = [ts(x) for x in L[1].split(' --> ')]
        if s >= a - 0.05 and s < b: cues.append((s - a, min(e, b) - a, ' '.join(L[2:])))
    srt = O/f'{name}.srt'
    srt.write_text(''.join(f'{i+1}\n{tc(s)} --> {tc(e)}\n{t}\n\n' for i, (s, e, t) in enumerate(cues)))
    at = lambda t: f'{int(t//3600)}:{int(t%3600//60):02d}:{t%60:05.2f}'
    ass = O/f'{name}.ass'
    ass.write_text('[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 0\n\n[V4+ Styles]\n'
        'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n'
        'Style: C,Inter Display Black,72,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,5,2,8,70,70,0,1\n\n[Events]\n'
        'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n'
        + ''.join(f'Dialogue: 0,{at(s)},{at(e)},C,,0,0,0,,{{\\pos(540,1250)}}{t}\n' for s, e, t in cues))
    d = b - a
    def dt(txt, y, size, col='white'):
        return f"drawtext=fontfile={FONT}:text='{txt}':fontsize={size}:fontcolor={col}:x=(w-text_w)/2:y={y}:shadowcolor=black@0.8:shadowx=4:shadowy=5"
    vf = (f"[0:v]split[a][b];[a]scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,boxblur=30:3,eq=brightness=-0.25[bg];"
          f"[b]scale=1080:-2[fg];[bg][fg]overlay=0:(H-h)/2-80,"
          + dt(hook[0], 330, 104) + ',' + dt(hook[1], 450, 104, '#e42026') + ','
          + f"ass={ass}:fontsdir=/usr/share/fonts/opentype/inter,"
          + dt('Full documentary on Naturexplore', 1700, 46, '#f2b866') + f":enable='gte(t,{d-3.5:.2f})',"
          + f"fade=t=out:st={d-0.6:.2f}:d=0.6[v]")
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', str(a), '-t', str(d), '-i', str(FILM), '-filter_complex', vf, '-map', '[v]', '-map', '0:a',
                    '-af', f'afade=t=out:st={d-0.8:.2f}:d=0.8', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', '30',
                    '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', str(O/f'{name}.mp4')], check=True)
    print(name, round(d, 1), 's', len(cues), 'captions')
