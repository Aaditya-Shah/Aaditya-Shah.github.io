// Every sound is made here in the browser. There are no audio files.
let a, out, eng, wind, music, delay, on = localStorage.getItem('sound') !== 'off', root = 0, step = 0, timer
export const isOn = () => on
export function start() {
  if (a) return a.resume()
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return
  a = new C(); out = a.createGain(); out.gain.value = on ? .8 : 0
  const comp = a.createDynamicsCompressor(); out.connect(comp).connect(a.destination)
  const lp = a.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 220
  const eg = a.createGain(); eg.gain.value = 0; lp.connect(eg).connect(out)
  const o = [58, 58.7, 116].map((f, i) => { const s = a.createOscillator(); s.type = i < 2 ? 'sawtooth' : 'triangle'; s.frequency.value = f; s.connect(lp); s.start(); return s })
  eng = { o, eg, lp }
  const nb = a.createBufferSource(); nb.buffer = noise(3); nb.loop = true
  const bp = a.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 500; bp.Q.value = .6
  const wg = a.createGain(); wg.gain.value = 0; nb.connect(bp).connect(wg).connect(out); nb.start(); wind = { wg, bp }
  delay = a.createDelay(1); delay.delayTime.value = .42; const fb = a.createGain(); fb.gain.value = .42; delay.connect(fb).connect(delay)
  music = a.createGain(); music.gain.value = .3; music.connect(out); music.connect(delay); delay.connect(out)
  timer = setInterval(beat, 420)
}
function noise(s) { const b = a.createBuffer(1, a.sampleRate * s, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b }
function note(f, len = .5, type = 'triangle', v = .2, to = out, at = 0, slide) {
  if (!a) return; const t = a.currentTime + at, s = a.createOscillator(), g = a.createGain(); s.type = type; s.frequency.setValueAtTime(f, t); if (slide) s.frequency.exponentialRampToValueAtTime(slide, t + len)
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + len); s.connect(g).connect(to); s.start(t); s.stop(t + len + .05)
}
function hiss(len, v, f0, f1, q = 1) { if (!a) return; const t = a.currentTime, n = a.createBufferSource(), b = a.createBiquadFilter(), g = a.createGain(); n.buffer = noise(len); b.type = 'bandpass'; b.Q.value = q; b.frequency.setValueAtTime(f0, t); b.frequency.exponentialRampToValueAtTime(f1, t + len); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + len * .3); g.gain.linearRampToValueAtTime(0, t + len); n.connect(b).connect(g).connect(out); n.start() }
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19], hz = n => 220 * 2 ** ((n + root) / 12)
function beat() {
  if (!on || document.hidden) return
  const s = step++ % 16
  if (s % 8 === 0) { note(hz(s ? -5 : -12), 3.6, 'sine', .34, music); note(hz(s ? 2 : 4), 3.6, 'sine', .13, music) }
  if (Math.random() < (s % 2 ? .34 : .62)) note(hz(PENTA[Math.random() * PENTA.length | 0]), 1.1, 'triangle', .17, music)
}
export const setRoot = r => { root = r }
export function fly(speed, up) { if (!a) return; const t = a.currentTime; eng.eg.gain.setTargetAtTime(.05 + speed * .13, t, .15); eng.o.forEach((s, i) => s.frequency.setTargetAtTime([58, 58.7, 116][i] * (1 + speed * .7 + up * .08), t, .12)); eng.lp.frequency.setTargetAtTime(200 + speed * 420, t, .1); wind.wg.gain.setTargetAtTime(.02 + speed * .13, t, .3); wind.bp.frequency.setTargetAtTime(350 + speed * 900, t, .3) }
export function toggle() { on = !on; localStorage.setItem('sound', on ? 'on' : 'off'); start(); if (out) out.gain.setTargetAtTime(on ? .8 : 0, a.currentTime, .05); return on }
export const sfx = {
  click: () => note(620, .09, 'square', .05, out, 0, 880),
  open: () => [0, 4, 7].forEach((n, i) => note(hz(n + 12), .4, 'triangle', .16, out, i * .06)),
  letter: () => [0, 7, 12, 19].forEach((n, i) => note(hz(n + 12), .6, 'triangle', .2, out, i * .07)),
  ring: n => note(hz(PENTA[n % 9] + 12), .5, 'square', .09),
  warp: () => { hiss(1.5, .5, 200, 5200, 1.4); note(90, 1.4, 'sawtooth', .13, out, 0, 900) },
  land: () => { hiss(.5, .25, 1800, 200); note(hz(0), .9, 'sine', .3) },
  thunder: () => { hiss(2.2, .6, 160, 45, .5) },
  key: () => note(1500 + Math.random() * 500, .03, 'square', .025),
  win: () => [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => note(hz(n + 12), 1.1, 'triangle', .2, out, i * .11)),
}
