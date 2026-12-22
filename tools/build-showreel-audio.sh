#!/usr/bin/env bash
# Builds public/showreel/music.wav: the synthesised 120 BPM bed (make-showreel-music.mjs)
# layered with ElevenLabs sound effects (public/showreel/sfx/el-*.wav) on the scene cuts,
# then loudness-normalised to -14 LUFS / -1.5 dBTP.
set -euo pipefail
cd "$(dirname "$0")/.."
TMP=$(mktemp -d)
node tools/make-showreel-music.mjs "$TMP/bed.wav"
SFX=public/showreel/sfx
CUTS=(2.5 5.5 8.0 10.5 12.5)   # scene cuts in seconds, must match Showreel.tsx
inputs=(-i "$TMP/bed.wav")
filters=""
mix="[0:a]"
n=1
place() { # file start_seconds gain
  inputs+=(-i "$SFX/$1")
  local ms; ms=$(python3 -c "print(max(0,int(round($2*1000))))")
  filters+="[$n:a]volume=$3,adelay=${ms}|${ms}[s$n];"
  mix+="[s$n]"
  n=$((n+1))
}
place el-impact.wav 0.5 0.55          # intro ring burst
for c in "${CUTS[@]}"; do
  place el-impact.wav "$c" 0.45
  place el-whoosh.wav "$(python3 -c "print($c-0.25)")" 0.6
done
place el-riser.wav 10.55 0.5          # build into the outro
place el-impact.wav 14.5 0.6          # the spark mark lands
ffmpeg -hide_banner -loglevel error -y "${inputs[@]}" \
  -filter_complex "${filters}${mix}amix=inputs=$n:normalize=0,atrim=0:15,afade=t=out:st=14.4:d=0.6,loudnorm=I=-14:TP=-1.5:LRA=11[out]" \
  -map "[out]" -ar 48000 public/showreel/music.wav
rm -rf "$TMP"
ffmpeg -hide_banner -i public/showreel/music.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
