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
