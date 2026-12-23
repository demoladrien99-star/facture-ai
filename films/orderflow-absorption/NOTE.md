# Orderflow — « L'absorption » (TikTok 9:16, 30 s)

`final.mp4` 1080x1920, 30 fps, H.264 + AAC. Editable: `index.html` (motionmaxxing runtime). Mix: `tools-mix.py`.
Same world as `films/orderflow-question` (black, soft breathing light, thin Inter, one white candle), same voice (ElevenLabs « Sophia – Soft & Elegant », fr), no music.

## Beats (what each one makes the viewer understand)
1. 0–4.6 s **Definition.** « absorption » + « le prix devrait bouger… et qu'il ne bouge pas »: the price falls to 1.0845, a dashed ghost shows where it *should* go, the candle lands on the level and stops dead.
2. 4.6–10.1 s **Aggression.** A price ladder; six hatched seller blocks (market orders) hit 1.0845 on the voice's beats, the counter steps 80 → 480 vendus. The level does not break.
3. 10.1–14.2 s **The passive buyer.** A white wall of limit orders appears opposite; « il prend tout »: the stacked sell blocks are swallowed, « 480 absorbés ».
4. 14.2–20.3 s **How it looks on a footprint.** The 1.0845 row's sell bar swells to 480 against 95 bought, delta −385, a line shows the price holding.
5. 20.3–23.6 s **Exhaustion → turn.** Candles stall on the level, then a white up candle and follow-through.
6. 23.6–27.1 s **Context, not magic.** Zoom out: the same zone was defended twice before (« zone déjà défendue »).
7. 27.1–30 s « Écoute le marché. » + wordmark.

## Real vs illustrative
Concept is standard orderflow reading (aggressive market orders absorbed by passive limit orders, high volume + strong negative delta with no price progress, possible reversal, needs context).
All prices, volumes and the delta (95 − 480 = −385) are illustrative and internally consistent. No promise of gains; the film says explicitly it is not a magic signal.

## Gates (look.py on final.mp4, lint.mjs)
G0 PASS (30.00 s = expected, audio present) · G2 PASS · G3 PASS (end hold 1.40 s, final shot 2.83 s = 9 %) · G5 PASS.
Audio −13.8 LUFS, true peak −1.5 dBFS, lead silence 0.32 s. Motion luma 0.4/255: far below the human band (calm, glow-driven, like the reference).
G1/G4 by eye on `look-final/sheet.jpg`: ladder prices 38 px, footprint numbers 38 px, one hero per frame.

## Would still improve
Footprint price labels (22 px) and the « zone déjà défendue » label after the zoom-out are small on a phone; the end hold sits right at the 1.4 s limit.
