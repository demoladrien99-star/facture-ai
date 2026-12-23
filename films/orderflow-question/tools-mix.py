#!/usr/bin/env python3
"""Mix: ElevenLabs VO (Sophia) + a few soft SFX on picture events. No music."""
import json, subprocess
DUR, VO = 12.2, 0.45
EV = [  # [t seconds, sfx, gain dB]
 [0.30, 'whoosh', -12], [2.38, 'whoosh', -19], [4.53, 'whoosh', -21],
 [6.85, 'click', -11], [7.02, 'whoosh', -13], [9.38, 'whoosh', -16], [10.45, 'shimmer', -9]]
json.dump([{'t': t, 'sfx': s, 'gain': g} for t, s, g in EV], open('events.json', 'w'), indent=1)
ms = int(VO * 1000)
inp = ['-i', 'audio/vo.wav', '-f', 'lavfi', '-i', f'anoisesrc=color=brown:amplitude=0.6:seed=3:duration={DUR}']
fil = [f'[0:a]adelay={ms}|{ms}[v]', f'[1:a]lowpass=f=260,highpass=f=40,volume=-36dB,aformat=channel_layouts=stereo,afade=t=in:d=0.4,afade=t=out:st={DUR-0.8}:d=0.8[amb]']
lab = ['[v]', '[amb]']
for i, (t, s, g) in enumerate(EV):
    inp += ['-i', f'audio/sfx/{s}.wav']; d = int(t * 1000)
    fil.append(f'[{i+2}:a]volume={g}dB,adelay={d}|{d}[s{i}]'); lab.append(f'[s{i}]')
fil.append(''.join(lab) + f'amix=inputs={len(lab)}:normalize=0:duration=longest,atrim=0:{DUR},apad=whole_dur={DUR},loudnorm=I=-14:TP=-1.5:LRA=9[out]')
subprocess.run(['ffmpeg', '-hide_banner', '-loglevel', 'error', '-y', *inp, '-filter_complex', ';'.join(fil), '-map', '[out]', '-ar', '48000', '-ac', '2', 'audio/mix.wav'], check=True)
print('ok audio/mix.wav')
