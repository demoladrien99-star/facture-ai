// Deterministic 15 s soundtrack for the Showreel composition (120 BPM, 48 kHz stereo).
// Everything is synthesised from math and a seeded PRNG, so the WAV is identical on every run.
// Usage: node tools/make-showreel-music.mjs public/showreel/music.raw.wav
import fs from "node:fs";

const SR = 48000;
const DUR = 15;
const N = SR * DUR;
const BEAT = 0.5;
const L = new Float32Array(N);
const R = new Float32Array(N);

let seed = 0x9e3779b9;
const rand = () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const noise = () => rand() * 2 - 1;
const add = (i, l, r = l) => { if (i >= 0 && i < N) { L[i] += l; R[i] += r; } };
const at = (sec) => Math.round(sec * SR);

// Scene cuts (seconds) — must match Showreel.tsx: 5,6,5,5,4,5 beats.
const CUTS = [2.5, 5.5, 8.0, 10.5, 12.5];

// --- drums ----------------------------------------------------------------
const kick = (t0, gain = 1) => {
  let ph = 0;
  for (let i = 0; i < 0.42 * SR; i++) {
    const t = i / SR;
    const f = 45 + 110 * Math.exp(-t * 32);
    ph += (2 * Math.PI * f) / SR;
    const env = Math.exp(-t * 7.5) * Math.min(1, i / 40);
    const click = i < 200 ? noise() * 0.25 * (1 - i / 200) : 0;
    add(at(t0) + i, gain * (Math.tanh(Math.sin(ph) * 1.6) * 0.85 * env + click));
  }
};
const clap = (t0, gain = 0.5) => {
  let lp = 0, prev = 0;
  for (let i = 0; i < 0.25 * SR; i++) {
    const t = i / SR;
    const bursts = [0, 0.011, 0.022].reduce((a, o) => a + (t >= o ? Math.exp(-(t - o) * 90) : 0), 0);
    const env = bursts * 0.5 + Math.exp(-t * 18) * 0.6;
    const n = noise();
    const hp = n - prev; prev = n; // crude high-pass
    lp += 0.35 * (hp - lp);
    add(at(t0) + i, gain * lp * env * 1.6, gain * lp * env * 1.4);
  }
};
const hat = (t0, gain = 0.16, open = false) => {
  let prev = 0;
  const len = open ? 0.18 : 0.045;
  for (let i = 0; i < len * SR; i++) {
    const n = noise();
    const hp = n - prev; prev = n;
    const env = Math.exp(-(i / SR) * (open ? 22 : 90));
    add(at(t0) + i, gain * hp * env * 0.8, gain * hp * env);
  }
};

// --- tonal ----------------------------------------------------------------
const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);
// A minor progression, one chord per bar (2 s): Am – F – C – G
const CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
const ROOTS = [33, 29, 36, 31];

// side-chain envelope: ducks bass/pads right after each kick
const duck = (t) => {
  const b = t % BEAT;
  return 0.35 + 0.65 * Math.min(1, b / 0.16);
};

const bass = () => {
  let ph = 0, lp = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    if (t < CUTS[0] - 0.02) continue; // bass enters with the first drop
    const bar = Math.floor(t / 2) % 4;
    const step = Math.floor(t / 0.25) % 8;
    const oct = step === 3 || step === 7 ? 12 : 0;
    const f = midi(ROOTS[bar] + oct);
    ph += f / SR;
    const saw = 2 * (ph % 1) - 1;
    const local = t % 0.25;
    const env = Math.exp(-local * 6) * 0.7 + 0.3;
    lp += 0.06 * (saw - lp);
    const v = Math.tanh(lp * 2.2) * 0.32 * env * duck(t);
    add(i, v);
  }
};

const pad = () => {
  const voices = [];
  for (let k = 0; k < 3; k++) for (const det of [-0.12, 0.1]) voices.push({ k, det, ph: rand() });
  let lpL = 0, lpR = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const bar = Math.floor(t / 2) % 4;
    let sl = 0, sr = 0;
    for (const v of voices) {
      const f = midi(CHORDS[bar][v.k] + v.det);
      v.ph += f / SR;
      const s = 2 * (v.ph % 1) - 1;
      if (v.det < 0) sl += s; else sr += s;
    }
    const cutoff = 0.02 + 0.03 * (0.5 + 0.5 * Math.sin(t * 0.9));
    lpL += cutoff * (sl - lpL);
    lpR += cutoff * (sr - lpR);
    const fadeIn = Math.min(1, t / 1.2);
    const g = 0.09 * fadeIn * (t > CUTS[0] ? duck(t) : 1);
    add(i, lpL * g, lpR * g);
  }
};

// arpeggio pluck in 16ths during the morph / grid scenes
const arp = () => {
  for (let s = 0; s < DUR / 0.125; s++) {
    const t0 = s * 0.125;
    if (t0 < CUTS[1] || t0 >= CUTS[4]) continue;
    const bar = Math.floor(t0 / 2) % 4;
    const note = CHORDS[bar][s % 3] + 12 + (s % 8 >= 6 ? 12 : 0);
    const f = midi(note);
    const pan = 0.5 + 0.4 * Math.sin(s * 1.3);
    for (let i = 0; i < 0.16 * SR; i++) {
      const t = i / SR;
      const v = (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(4 * Math.PI * f * t)) * Math.exp(-t * 26) * 0.09;
      add(at(t0) + i, v * (1 - pan), v * pan);
    }
  }
};

// --- fx -------------------------------------------------------------------
const riser = (t0, dur, gain = 0.35) => {
  let lp = 0;
  for (let i = 0; i < dur * SR; i++) {
    const p = i / (dur * SR);
    lp += (0.01 + p * p * 0.5) * (noise() - lp);
    const v = lp * gain * p * p;
    add(at(t0) + i, v, v * 0.9);
  }
};
const impact = (t0, gain = 0.8) => {
  let ph = 0, lp = 0;
  for (let i = 0; i < 1.6 * SR; i++) {
    const t = i / SR;
    ph += (2 * Math.PI * (38 + 60 * Math.exp(-t * 10))) / SR;
    lp += 0.08 * (noise() - lp);
    const v = Math.sin(ph) * Math.exp(-t * 2.6) * 0.8 + lp * Math.exp(-t * 4) * 0.9;
    add(at(t0) + i, v * gain);
  }
};
const whoosh = (t0, dur = 0.45, gain = 0.3) => {
  let lp = 0;
  for (let i = 0; i < dur * SR; i++) {
    const p = i / (dur * SR);
    const env = Math.sin(Math.PI * p) ** 2;
    lp += (0.03 + 0.25 * env) * (noise() - lp);
    add(at(t0) + i, lp * env * gain * (1 - p), lp * env * gain * p);
  }
};

// --- arrangement ------------------------------------------------------------
// Intro: dot thump, ring burst, letter slams, dive-in riser.
kick(0.03, 0.8);
impact(BEAT, 0.7);
for (let k = 0; k < 6; k++) clap((56 + k * 3) / 60, 0.12);
whoosh((88 / 60), 0.4, 0.25);
riser(1.75, 0.75, 0.5);

const drumsEnd = 14.0;
for (let b = 5; b < 30; b++) {
  const t = b * BEAT;
  if (t >= drumsEnd) break;
  const breakdown = t >= CUTS[3] && t < CUTS[4] - 0.01; // flow scene: half-time feel
  if (!breakdown || b % 2 === 1) kick(t, 1);
  if (b % 2 === 1) clap(t, breakdown ? 0.3 : 0.5);
  hat(t + BEAT / 2, 0.17, b % 4 === 3);
  if (!breakdown) { hat(t + BEAT / 4, 0.07); hat(t + (3 * BEAT) / 4, 0.07); }
}
for (const c of CUTS) { impact(c, 0.55); whoosh(c - 0.32, 0.36, 0.22); }
riser(CUTS[4] - 2, 2, 0.45);
// outro: final hit when the spark lands, then the room rings out
impact(12.5 + 120 / 60, 0.9);
bass();
pad();
arp();

// --- master: soft clip + fade, 16-bit PCM --------------------------------------
const out = Buffer.alloc(44 + N * 4);
let peak = 0;
for (let i = 0; i < N; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
const norm = 0.95 / Math.tanh(peak * 0.9);
let o = 44;
for (let i = 0; i < N; i++) {
  const t = i / SR;
  const fade = Math.min(1, (DUR - t) / 0.6);
  for (const ch of [L, R]) {
    const v = Math.tanh(ch[i] * 0.9) * norm * fade;
    out.writeInt16LE(Math.max(-32767, Math.min(32767, Math.round(v * 32767))), o);
    o += 2;
  }
}
const h = (s, off) => out.write(s, off, "ascii");
h("RIFF", 0); out.writeUInt32LE(36 + N * 4, 4); h("WAVE", 8); h("fmt ", 12);
out.writeUInt32LE(16, 16); out.writeUInt16LE(1, 20); out.writeUInt16LE(2, 22);
out.writeUInt32LE(SR, 24); out.writeUInt32LE(SR * 4, 28); out.writeUInt16LE(4, 32);
out.writeUInt16LE(16, 34); h("data", 36); out.writeUInt32LE(N * 4, 40);
fs.writeFileSync(process.argv[2] ?? "music.wav", out);
console.log("wrote", process.argv[2], (out.length / 1e6).toFixed(1), "MB");
