#!/usr/bin/env python3
"""Mix: ElevenLabs VO + ElevenLabs SFX placed on picture events. No music (the user adds their own sound on TikTok)."""
import json, subprocess
import re
_cj = open('captions.js').read()
_A = json.loads(re.search(r'TMAP_OLD=(\[.*?\]);', _cj).group(1)); _B = json.loads(re.search(r'TMAP_NEW=(\[.*?\]);', _cj).group(1))
def TMAP(s):  # same mapping as index.html: original cut -> current voice
    if s <= _A[0]: return s
    for i in range(1, len(_A)):
        if s <= _A[i]: return _B[i-1] + (s - _A[i-1]) * (_B[i] - _B[i-1]) / max(1e-6, _A[i] - _A[i-1])
    return s - _A[-1] + _B[-1]
DUR = round(TMAP(43.3) * 30) / 30
EV = [  # [t seconds, sfx, gain dB]
 [0.00, 'engine', -9], [2.30, 'whoosh', -10], [4.55, 'tag', -6], [4.95, 'whoosh', -9],
 [7.07, 'hit', -14], [8.62, 'whoosh', -16], [12.88, 'whoosh', -13], [15.40, 'hit', -12],
 [17.86, 'whoosh', -8], [23.48, 'hit', -13], [24.10, 'whoosh', -12],
 [25.24, 'hit', -4], [26.12, 'hit', -4], [26.50, 'hit', -6], [28.78, 'whoosh', -12], [30.44, 'hit', -2],
 [31.86, 'glass', -7], [32.72, 'whoosh', -12], [34.38, 'click', -6], [35.58, 'whoosh', -12],
 [37.05, 'engine', -16], [38.42, 'hit', -9], [38.95, 'whoosh', -12], [41.00, 'whoosh', -13], [42.10, 'click', -4]]
json.dump([{'t': round(TMAP(t), 3), 'sfx': s, 'gain': g} for t, s, g in EV], open('events.json', 'w'), indent=1)
inp = ['-i', 'audio/vo.wav', '-f', 'lavfi', '-i', f'anoisesrc=color=brown:amplitude=0.6:seed=7:duration={DUR}']; fil = []; lab = ['[v]', '[amb]']
fil.append('[0:a]volume=0dB[v]')
# room tone of an underground car park: filtered brown noise, very low (not music)
fil.append(f'[1:a]lowpass=f=320,highpass=f=40,volume=-38dB,aformat=channel_layouts=stereo,afade=t=out:st={DUR-0.7}:d=0.7[amb]')
for i, (t, s, g) in enumerate(EV):
    inp += ['-i', f'audio/sfx/{s}.wav']; ms = int(TMAP(t) * 1000)
    fil.append(f'[{i+2}:a]volume={g}dB,adelay={ms}|{ms}[s{i}]'); lab.append(f'[s{i}]')
fil.append(''.join(lab) + f'amix=inputs={len(lab)}:normalize=0:duration=longest,atrim=0:{DUR},apad=whole_dur={DUR},loudnorm=I=-14:TP=-1.5:LRA=9[out]')
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *inp, '-filter_complex', ';'.join(fil), '-map', '[out]', '-ar', '48000', '-ac', '2', 'audio/mix.wav'], check=True)
print('ok audio/mix.wav')
