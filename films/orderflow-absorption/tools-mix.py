#!/usr/bin/env python3
"""Mix: ElevenLabs VO (Sophia) + soft SFX on picture events. No music."""
import json, subprocess
DUR, VO = 30.0, 0.4
V = lambda t: round(t + VO, 3)
EV = [  # [t seconds (film), sfx, gain dB]
 [0.35, 'whoosh', -13], [V(3.80), 'hit', -10], [V(4.2), 'whoosh', -18],
 *[[V(t) - 0.03, 'hit', g] for t, g in [(5.76, -9), (7.0, -11), (7.44, -11), (7.72, -10), (8.08, -9), (8.8, -8)]],
 [V(10.5), 'whoosh', -18], [V(13.05), 'whoosh', -13], [V(13.85), 'whoosh', -16], [V(17.2), 'click', -12],
 [V(19.15), 'hit', -15], [V(21.7), 'whoosh', -14], [V(23.25), 'whoosh', -18], [V(26.75), 'whoosh', -15], [V(27.7), 'shimmer', -9]]
json.dump([{'t': t, 'sfx': s, 'gain': g} for t, s, g in EV], open('events.json', 'w'), indent=1)
ms = int(VO * 1000)
inp = ['-i', 'audio/vo.wav', '-f', 'lavfi', '-i', f'anoisesrc=color=brown:amplitude=0.6:seed=5:duration={DUR}']
fil = [f'[0:a]adelay={ms}|{ms}[v]', f'[1:a]lowpass=f=260,highpass=f=40,volume=-36dB,aformat=channel_layouts=stereo,afade=t=in:d=0.3,afade=t=out:st={DUR-0.8}:d=0.8[amb]']
lab = ['[v]', '[amb]']
for i, (t, s, g) in enumerate(EV):
    inp += ['-i', f'audio/sfx/{s}.wav']; d = int(t * 1000)
    fil.append(f'[{i+2}:a]volume={g}dB,adelay={d}|{d}[s{i}]'); lab.append(f'[s{i}]')
fil.append(''.join(lab) + f'amix=inputs={len(lab)}:normalize=0:duration=longest,atrim=0:{DUR},apad=whole_dur={DUR},loudnorm=I=-14:TP=-1.5:LRA=9[out]')
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *inp, '-filter_complex', ';'.join(fil), '-map', '[out]', '-ar', '48000', '-ac', '2', 'audio/mix.wav'], check=True)
print('ok audio/mix.wav')
