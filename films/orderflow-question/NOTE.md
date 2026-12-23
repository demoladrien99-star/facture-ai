# Orderflow — « Écoute le marché » (TikTok 9:16, 12.2 s)

`final.mp4` 1080x1920, 30 fps, H.264 + AAC. Editable: `index.html` (motionmaxxing runtime). Mix: `tools-mix.py`.

## Idea
The user's reference (soft-glow AI-assistant teaser: one question, a prompt bar, an answer, a wordmark) rebuilt for orderflow in black and white:
one white candle travels through every shot like the reference's star. It is the market moving, then the hero candle of a chart, then it hovers over the question,
becomes the icon of the answer, and finally the mark above « orderflow ».

## Beats
1. 0–2.5 s « Le marché bouge en permanence. » A price line draws itself; the candle flies in. Buys: this is about the market.
2. 2.5–4.5 s « Chaque bougie raconte une histoire. » The candle lands in a chart as its hero candle.
3. 4.5–7.1 s « Mais qui achète vraiment… et qui vend ? » A prompt bar types « montre-moi l'orderflow », send is pressed, whip.
4. 7.1–9.4 s « L'orderflow te montre ce qu'il y a dedans. » A footprint (sellers left, buyers right) rises; the biggest buying level lights on « dedans ».
5. 9.4–12.2 s « Écoute le marché. » The candle crowns the wordmark « orderflow ».

## Real vs illustrative
Footprint numbers and prices are illustrative (same set as the Urus film). « orderflow » is a generic wordmark, not a brand.
Voice: ElevenLabs « Sophia – Soft & Elegant » (fr), chosen to match the reference's calm female narrator (measured pitch ~200 Hz). No music; SFX: 2 reused whooshes/click + 1 generated shimmer.

## Gates (look.py on final.mp4, lint.mjs)
G0 PASS (12.20 s = expected, audio present) · G2 PASS · G3 PASS (end hold 1.23 s, final shot 2.77 s = 23 %) · G5 PASS (1 WARN: grey text).
Audio −14.3 LUFS, true peak −1.5 dBFS, lead silence 0.43 s. Motion luma 0.7/255: far below the human band (a deliberately calm, glow-driven film, like the reference).
G1/G4 by eye on `look-final/sheet.jpg`: footprint text ≥ 38 px, one hero per frame.

## Would still improve
Seller bars read faint at phone size; the candle briefly crosses text during two flights (2.6 s, 9.5 s).
