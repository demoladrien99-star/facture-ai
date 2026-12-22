# facture-ai — motion graphics (Remotion)

Remotion 4.0.551 project for motion graphics and animations.

```bash
npm i            # install
npm run dev      # Remotion Studio (live preview, http://localhost:3000)
npx remotion render <CompositionId> out/<name>.mp4
npm run lint     # eslint + tsc
```

- Compositions are registered in `src/Root.tsx`; entry point is `src/index.ts`.
- Assets go in `public/` and are referenced with `staticFile()`.
- Installed helpers: `@remotion/transitions`, `@remotion/shapes`, `@remotion/paths`,
  `@remotion/noise`, `@remotion/motion-blur`, `@remotion/layout-utils`, `@remotion/fonts`,
  `@remotion/media`, plus local fonts via `@fontsource/*` (Inter, Space Grotesk, JetBrains Mono).
  Add more with `npx remotion add <package>` so versions stay in sync.
- Agent skills for Claude (official Remotion best practices) are in `.claude/skills/`.
- Browser: Remotion downloads Chrome Headless Shell on first render. Where that download is
  blocked, `remotion.config.ts` falls back to `REMOTION_BROWSER_EXECUTABLE` or a preinstalled
  headless shell under `/opt/pw-browsers`.

The older HyperFrames TikTok project lives in `videos/humain-10-10/`.

## Showreel (15 s, 1920×1080, 60 fps)

`src/showreel/` — a motion-design showreel on a 120 BPM grid (1 beat = 30 frames):
intro dive-through, kinetic type (6 treatments), shape morphing with a live easing
graph, a noise-driven 3D grid with odometer counters, a flow field, and an outro.
Global HUD, film grain and cut flashes are overlays. All motion is a pure function of the frame.

```bash
tools/build-showreel-audio.sh        # synth bed + ElevenLabs SFX → public/showreel/music.wav
npx remotion render Showreel out/showreel.mp4 --crf=14              # with camera motion blur (6 samples)
npx remotion render Showreel out/preview.mp4 --props='{"motionBlur":false}'   # ~6× faster
```

Sound effects in `public/showreel/sfx/el-*.wav` were generated with ElevenLabs (text-to-sound).

## motionmaxxing (agent skill)

`.claude/skills/motionmaxxing/` is [motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing)
(Apache-2.0, upstream commit `8c8ec0f`, `docs/media` demo videos left out). It directs and builds
HTML + GSAP motion films and checks the render with scripted gates. Ask Claude with `/motionmaxxing …`.

```bash
export CHROME_PATH=$PWD/tools/chrome-no-sandbox.sh      # Chrome as root in the container needs --no-sandbox
S=.claude/skills/motionmaxxing
bash $S/scripts/providers.sh                            # what is available (chrome, ffmpeg, keys)
node $S/scripts/render.mjs film/index.html film/final.mp4
python3 $S/scripts/look.py film/final.mp4 --out film/look   # gates G0/G2/G3 + contact sheet
node $S/scripts/lint.mjs film/index.html                 # gate G5 (page chrome)
```

Its `voice.py` wants `ELEVENLABS_API_KEY`; without it, voice and SFX can still come from the ElevenLabs connector.
To update: re-clone upstream and copy it over this folder.
