# NOTE — Orderflow « Tu veux un Urus dans 2 ans ? » (motionmaxxing)

**Deliverables:** `final.mp4` (1080x1920, 30 fps, 44.3 s, H.264 + AAC), `index.html` (editable source, seek-safe runtime), `tools-mix.py` (sound mix), `STORYBOARD.md`.
Copy for posting: `renders/orderflow-urus.mp4` at the repo root.

## The idea
The whole film lives in the underground car park from the photo. The car's light becomes a candle, and the **candle opens like a car door** to show who is inside (sellers vs buyers). The dream (the car) and the tool (the opened candle) share one picture, so you go from one to the other without changing worlds. The photo is used **only for mood** (car park, ceiling lights, matte black, light bar): it shows the Lamborghini logo, design and a number plate, which the brief rules out. Every SUV is generic and drawn in code.

## Beats (cuts on the voice, ElevenLabs word timestamps)
| # | time | buys | picture |
|---|---|---|---|
| 1 | 0-2.6 s | you recognise yourself in the dream | headlights cut the black on frame 0, URUS crashes in from 3.4x, push into the headlight → glare |
| 2 | 2.6-5.4 s | the dream is a product being sold | the glare becomes the poster « URUS EN 2 ANS GARANTI* », the €€€ tag drops on "vendre" (the film's one spring) |
| 3 | 5.4-11 s | reality is measured | 10 white figures, 9 fall over and go grey on "perdu", AMF source line, push onto the survivor |
| 4 | 11-16.4 s | a candle doesn't say who pushed | live chart, dive onto one candle, a dot walks open→low→high→close, "OÙ" then "QUI ?" |
| 5 | 16.4-24.1 s | **hero:** order flow shows who is attacking | the candle widens then opens like two doors; price ladder, white buyers, hatched sellers, 941 − 733, DELTA +208 |
| 6 | 24.1-31.2 s | absorption can be seen | hatched blocks hit the white wall 3 times (shake), the price stays flat, the blocks sink in, the wall thickens, ABSORPTION |
| 7 | 31.2-37 s | it's a skill, not magic | crystal ball struck out, COMPÉTENCE, RÉEL→DÉMO switch, 0 €, trade journal written line by line |
| 8 | 37-43.3 s | nobody guarantees the result | callback to the car park (small far-off SUV, light bar), GARANTI struck out, LIRE LE MARCHÉ, the « Abonne-toi » button pressed |

## Real vs illustrative
- **Voice text:** exactly as supplied by the user. "U russe" sent to ElevenLabs, "Urus" on screen.
- **AMF source** (on screen, as requested): AMF study (July 2014) of 14,799 active retail clients, 2009-2012, Forex/CFD/binary options: 89 % losing.
- **Illustrative (invented for teaching):** the footprint ladder (EUR/USD-style prices 1.0842-1.0849, volumes, totals 941/733, delta +208, all consistent with each other); the trade journal (3 entries, no profit amounts); the €€€ price tag; « *parole de vendeur ». No promised gain anywhere.
- **Sound:** voice **"Bass – Warm, Deep Storytelling"** (ElevenLabs eleven_v4, v2 on request: deeper, less "ad"; v1 was "Hugo – Punchy French Creator", kept in `audio/vo-hugo.mp3`); 6 ElevenLabs SFX (engine, impact, whoosh, glass, tag, click) placed on picture events (`events.json`); car-park room tone at −38 dB (filtered brown noise). **No music.**

## Constraints met
Black and white only (grey for depth), black ground in every scene. Buyers = solid white blocks; sellers = black, white outline, 45° hatching. Anton for display, Archivo Black for subtitles. Word-by-word subtitles (the current word is white, the previous ones settle grey) at y 1318-1408. Text kept in x 60-900, y ≥ 310 (top band left empty for the user's on-screen mentions; nothing on the right edge; nothing under y 1410). No on-screen disclaimers.

## Gates (quoted from the scripts, on `final.mp4`)
- `look.py`: **G0 PASS** (43.30 s = expected, audio present) · **G2 PASS** (no run of > 3 flat frames) · **G3 PASS** (end hold 0.33 s = ends mid-motion, intended: the button press; final shot 1.13 s = 3 % of the film).
- Audio: integrated **−14.4 LUFS**, true peak **−1.4 dBFS**, LRA 3.0 LU. FLAG kept: silent tail 1.03 s (the voice ends at 42.27 s, the picture ends on the button press; the room tone is too quiet to count). Fixed: the digital dropout at 10.74-11.01 s (room tone added).
- `lint.mjs`: **GATE G5 PASS** (after fixing: ceiling beams in the top band, a "kicker" above the subtraction, OÙ anchored left). Remaining WARNs: C5 (price labels 22 px in the ladder), T1 (the "?" of QUI ? read as a caret).
- G1 / G4 (by eye on `look-final/sheet.jpg`): one hero per frame across the 16 thumbnails. The ladder numbers are 38 px (2 % H), below the skill's 0.04 H; the camera doesn't magnify the ladder (to improve).
- Motion: mean luma change 3.2/255, below the human band (4.4-9.8): a black ground with white objects changes little per frame; the cuts follow the voice (mean shot 0.31 s with the subtitles).
- Fixed after review: an empty frame at 39.2 s ("Mais"), clipped seller blocks, LIRE overlapping GARANTI, title/label overlaps in the footprint.

## Sheet frames (look-final/sheet.jpg), one sentence each
1. Car park, headlights lit, URUS / DANS 2 ANS ?, hero = URUS. 2. White poster URUS EN 2 ANS GARANTI*, hero = poster. 3. FOREX · above 10 white figures. 4. 9 SUR 10, 9 grey figures fallen, one standing. 5. Live chart of grey candles, one white. 6. Big candle, dot at the top, OÙ written on it. 7. ORDERFLOW above the widened candle (doors closed). 8. Ladder opening, buyers coming out. 9. 941 − 733 above the complete ladder. 10. ILS TAPENT, a hatched block on the white wall. 11. LE PRIX BOUGE PLUS, 3 blocks on the wall. 12. ABSORPTION, the thickened wall. 13. COMPÉTENCE alone (0.8 s). 14. White trade journal page, 3 entries. 15. Transition to LIRE LE MARCHÉ (fixed, see above). 16. Button + ABONNE-TOI with the cursor pressing.

## What I would still improve
A camera push onto one ladder row to make the numbers more readable; hatching on the closed doors (sellers) for an even clearer reveal; a real shutter blur (`--shutter 180`, ~4x render time).

## v2: deep voice (Bass)
The edit was cut on the first voice. Rather than re-placing every beat by hand, `index.html` applies a **time map** (`TMAP`, piecewise-linear over the 145 word onsets of the old and new voice, arrays in `captions.js`): every `F(t)` and every original frame number `R(f)` is moved onto the new voice; captions use the new timestamps directly (`Fv`); `tools-mix.py` moves the SFX with the same map.
Gates v2 (`look.py` on `final.mp4`): **G0 PASS** (44.33 s = expected, audio present) · **G2 PASS** · **G3 PASS** (end hold 0.30 s, final shot 1.23 s = 3 %). Audio −14.9 LUFS, true peak −1.5 dBFS, silent tail 0.56 s (FLAG, voice ends at 43.5 s). `lint.mjs`: **G5 PASS**.
