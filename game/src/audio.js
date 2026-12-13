"use strict";
/* audio.js — tiny WebAudio synth for card snaps, hits, coins and fanfares.
   No audio files; every sound is a few oscillators with an envelope. */
window.BB = window.BB || {};
BB.audioCtx = null;

BB.ensureAudio = function ensureAudioContext() {
  if (!BB.audioCtx) {
    try { BB.audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch (e) { BB.audioCtx = null; }
  }
  if (BB.audioCtx && BB.audioCtx.state === "suspended") BB.audioCtx.resume();
  return BB.audioCtx;
};

/* One enveloped tone; the building block for every effect below. */
BB.playTone = function playSynthTone(freq, dur, type, vol, slideTo, delay) {
  const ctx = BB.ensureAudio();
  if (!ctx) return;
  const t0 = ctx.currentTime + (delay || 0);
  const osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type || "sine";
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
  gain.gain.setValueAtTime(vol || 0.12, t0);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.02);
};

BB.sfx = {
  cardPlay() { BB.playTone(520, 0.09, "triangle", 0.10, 880); BB.playTone(1040, 0.07, "sine", 0.06, 1320, 0.03); },
  hit() { BB.playTone(180, 0.16, "square", 0.10, 70); BB.playTone(90, 0.2, "sine", 0.16, 45); },
  bigHit() { BB.playTone(140, 0.3, "sawtooth", 0.12, 50); BB.playTone(70, 0.36, "sine", 0.2, 36); },
  block() { BB.playTone(340, 0.12, "triangle", 0.12, 260); BB.playTone(680, 0.1, "sine", 0.07); },
  brine() { BB.playTone(300, 0.22, "sine", 0.1, 140); BB.playTone(430, 0.18, "sine", 0.07, 200, 0.06); },
  bloom() { [523, 659, 784].forEach((f, i) => BB.playTone(f, 0.16, "sine", 0.09, null, i * 0.07)); },
  coin() { BB.playTone(988, 0.09, "square", 0.05); BB.playTone(1319, 0.16, "square", 0.05, null, 0.07); },
  heal() { [392, 523, 659].forEach((f, i) => BB.playTone(f, 0.2, "sine", 0.08, null, i * 0.09)); },
  hurt() { BB.playTone(220, 0.22, "sawtooth", 0.11, 110); },
  victory() { [523, 659, 784, 1047].forEach((f, i) => BB.playTone(f, 0.26, "triangle", 0.12, null, i * 0.13)); },
  defeat() { [392, 330, 262, 196].forEach((f, i) => BB.playTone(f, 0.34, "triangle", 0.11, null, i * 0.18)); },
  click() { BB.playTone(700, 0.05, "triangle", 0.06, 900); },
  draw() { BB.playTone(620, 0.06, "triangle", 0.045, 840); },
  turnEnd() { BB.playTone(440, 0.12, "triangle", 0.09, 330); }
};
