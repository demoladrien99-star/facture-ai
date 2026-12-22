#!/usr/bin/env bash
# public/footprint/audio.wav = ElevenLabs voice-over (vo.wav, played at 1.08x) + ElevenLabs SFX on the cuts.
# No music, by request. Loudness-normalised to -14 LUFS / -1.5 dBTP.
set -euo pipefail
cd "$(dirname "$0")/.."
P=public/footprint; S=public/showreel/sfx
inputs=(-i "$P/vo.wav"); filters="[0:a]volume=1.0[v];"; mix="[v]"; n=1
place() { inputs+=(-i "$1"); local ms; ms=$(python3 -c "print(max(0,int(round($2*1000))))")
  filters+="[$n:a]volume=$3,adelay=${ms}|${ms}[s$n];"; mix+="[s$n]"; n=$((n+1)); }
place $P/el-thunder.wav 0.00 0.35    # cold open strike
place $S/el-whoosh.wav 2.25 0.35     # hook -> candle
place $S/el-impact.wav 2.50 0.30
place $S/el-impact.wav 8.07 0.22     # "delta"
place $S/el-impact.wav 10.37 0.30    # "déséquilibre"
place $S/el-whoosh.wav 11.08 0.30    # -> absorption
place $S/el-impact.wav 11.56 0.22    # "frappent"
place $S/el-impact.wav 11.93 0.22    # "fort"
place $P/el-thunder.wav 13.54 0.40   # "absorption"
place $S/el-whoosh.wav 14.25 0.30    # -> CTA
place $S/el-impact.wav 14.50 0.30
ffmpeg -hide_banner -loglevel error -y "${inputs[@]}" \
  -filter_complex "${filters}${mix}amix=inputs=$n:normalize=0,apad,atrim=0:16,afade=t=out:st=15.5:d=0.5,loudnorm=I=-14:TP=-1.5:LRA=11[out]" \
  -map "[out]" -ar 48000 "$P/audio.wav"
ffmpeg -hide_banner -i "$P/audio.wav" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
