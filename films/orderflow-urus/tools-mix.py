#!/usr/bin/env python3
"""Mix: ElevenLabs VO + ElevenLabs SFX placed on picture events. No music (the user adds their own sound on TikTok)."""
import json, subprocess
DUR = 43.3
EV = [  # [t seconds, sfx, gain dB]
 [0.00, 'engine', -9], [2.30, 'whoosh', -10], [4.55, 'tag', -6], [4.95, 'whoosh', -9],
 [7.07, 'hit', -14], [8.62, 'whoosh', -16], [12.88, 'whoosh', -13], [15.40, 'hit', -12],
 [17.86, 'whoosh', -8], [23.48, 'hit', -13], [24.10, 'whoosh', -12],
 [25.24, 'hit', -4], [26.12, 'hit', -4], [26.50, 'hit', -6], [28.78, 'whoosh', -12], [30.44, 'hit', -2],
 [31.86, 'glass', -7], [32.72, 'whoosh', -12], [34.38, 'click', -6], [35.58, 'whoosh', -12],
 [37.05, 'engine', -16], [38.42, 'hit', -9], [38.95, 'whoosh', -12], [41.00, 'whoosh', -13], [42.10, 'click', -4]]
json.dump([{'t': t, 'sfx': s, 'gain': g} for t, s, g in EV], open('events.json', 'w'), indent=1)
inp = ['-i', 'audio/vo.wav', '-f', 'lavfi', '-i', f'anoisesrc=color=brown:amplitude=0.6:seed=7:duration={DUR}']; fil = []; lab = ['[v]', '[amb]']
fil.append('[0:a]volume=0dB[v]')
# room tone of an underground car park: filtered brown noise, very low (not music)
fil.append('[1:a]lowpass=f=320,highpass=f=40,volume=-38dB,aformat=channel_layouts=stereo,afade=t=out:st=42.6:d=0.7[amb]')
for i, (t, s, g) in enumerate(EV):
    inp += ['-i', f'audio/sfx/{s}.wav']; ms = int(t * 1000)
    fil.append(f'[{i+2}:a]volume={g}dB,adelay={ms}|{ms}[s{i}]'); lab.append(f'[s{i}]')
fil.append(''.join(lab) + f'amix=inputs={len(lab)}:normalize=0:duration=longest,atrim=0:{DUR},apad=whole_dur={DUR},loudnorm=I=-14:TP=-1.5:LRA=9[out]')
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *inp, '-filter_complex', ';'.join(fil), '-map', '[out]', '-ar', '48000', '-ac', '2', 'audio/mix.wav'], check=True)
print('ok audio/mix.wav')
