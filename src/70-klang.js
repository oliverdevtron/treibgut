// ── Klang: Wind, Wasser, Holz. Alles wird im Augenblick erzeugt, es gibt keine Musik und keine Dateien. ──
const Klang = (() => {
  let c = null, aus = null, an = true, rausch = null, bett = {}, ort = 'wasser', ofen = false, uhr = 0, still = 0, zu = false;
  const LAGE = { wasser: { wind: .34, meer: .5 }, wind: { wind: .62, meer: .2 }, haus: { wind: .13, meer: .05 }, hoehle: { wind: .05, meer: .12 } };
  const zuf = (a, b) => a + Math.random() * (b - a);
  function start() {
    if (globalThis.navigator && navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
    if (c || !an) { if (c && c.state === 'suspended') c.resume(); return; }
    const K = globalThis.AudioContext || globalThis.webkitAudioContext; if (!K) return;
    try { c = new K(); } catch { return; }
    aus = c.createGain(); aus.gain.value = 0; const b = c.createDynamicsCompressor(); aus.connect(b); b.connect(c.destination);
    rausch = c.createBuffer(1, c.sampleRate * 6, c.sampleRate); const d = rausch.getChannelData(0); let l = 0;
    for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; l = (l + .03 * w) / 1.03; d[i] = l * 2.6 + w * .12; }
    // weicher Übergang, damit die Schleife nicht knackt
    const n = c.sampleRate / 4; for (let i = 0; i < n; i++) { const k = i / n; d[i] = d[i] * k + d[d.length - n + i | 0] * (1 - k); }
    const spur = (typ, f, q) => { const s = c.createBufferSource(); s.buffer = rausch; s.loop = true; s.loopEnd = 6 - .25; const fi = c.createBiquadFilter(); fi.type = typ; fi.frequency.value = f; fi.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fi); fi.connect(g); g.connect(aus); s.start(0, Math.random() * 5); return { fi, g }; };
    bett = { wind: spur('bandpass', 380, .9), pfeif: spur('bandpass', 900, 9), meer: spur('lowpass', 520, .4), kies: spur('highpass', 2600, .3) };
    aus.gain.setTargetAtTime(.8, c.currentTime, 1.4); uhr = setInterval(takt, 1000); takt(); stelle();
  }
  const nach = (p, w, t) => p.setTargetAtTime(w, c.currentTime, t);
  let welle = 0, boe = 0;
  function takt() {   // einmal pro Sekunde wird das Wetter neu gewürfelt
    if (!c || c.state !== 'running') return; if (zu) { for (const k in bett) { bett[k].g.gain.cancelScheduledValues(c.currentTime); bett[k].g.gain.value = 0; } return; } const L = LAGE[ort], s = still > c.currentTime ? .12 : 1;
    if (--boe <= 0) { boe = zuf(3, 9); const k = zuf(.35, 1); nach(bett.wind.g.gain, L.wind * k * s, 2.4); nach(bett.wind.fi.frequency, 240 + 420 * k, 2.6); nach(bett.pfeif.g.gain, ort === 'haus' || ort === 'wind' ? L.wind * k * k * .22 * s : 0, 2); nach(bett.pfeif.fi.frequency, 620 + 500 * k, 3); }
    if (--welle <= 0) { welle = zuf(5, 9); const h = L.meer * zuf(.6, 1) * s, t = c.currentTime, g = bett.meer.g.gain, k = bett.kies.g.gain; g.cancelScheduledValues(t); g.setTargetAtTime(h, t, 1.1); g.setTargetAtTime(h * .28, t + 2.3, 1.5); k.cancelScheduledValues(t); k.setTargetAtTime(ort === 'wasser' ? h * .16 : 0, t + 1.2, .5); k.setTargetAtTime(0, t + 2.6, 1.1); }
    if (ort === 'haus' && Math.random() < .07) knarr(); if (ort === 'hoehle' && Math.random() < .3) tropf(); if (ofen && Math.random() < .5) knister();
    if (ort === 'wasser' && Math.random() < .025) knarr(.5);
  }
  function stoss(f, q, dauer, laut, wann = 0, typ = 'bandpass') { const t = c.currentTime + wann, s = c.createBufferSource(), fi = c.createBiquadFilter(), g = c.createGain(); s.buffer = rausch; fi.type = typ; fi.frequency.value = f; fi.Q.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + .004); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); s.connect(fi); fi.connect(g); g.connect(aus); s.start(t, Math.random() * 5, dauer + .05); }
  function toene(f, dauer, laut, wann = 0, typ = 'sine', ziel = null, an = .005) { const t = c.currentTime + wann, o = c.createOscillator(), g = c.createGain(); o.type = typ; o.frequency.setValueAtTime(f, t); if (ziel) o.frequency.exponentialRampToValueAtTime(ziel, t + dauer * .8); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(laut, t + an); g.gain.exponentialRampToValueAtTime(.0004, t + dauer); o.connect(g); g.connect(aus); o.start(t); o.stop(t + dauer + .05); return { o, g }; }
  const knarr = (l = 1) => { let t = 0; const f = zuf(170, 300), n = zuf(5, 13); for (let i = 0; i < n; i++) { t += zuf(.025, .075) * (1 + i / n); stoss(f * (1 + i * .02), 14, .06, .5 * l * Math.sin(Math.PI * (i + .5) / n), t); } };
  const tropf = () => { const f = zuf(900, 1700), l = zuf(.02, .06); toene(f, .12, l, 0, 'sine', f * 1.5); toene(f, .12, l * .35, .19, 'sine', f * 1.5); toene(f, .12, l * .14, .37, 'sine', f * 1.5); };
  const knister = () => { for (let i = 0, n = zuf(1, 4); i < n; i++) stoss(zuf(1800, 4200), 2, .03, zuf(.05, .22), zuf(0, .8)); };
  const poch = (wann, l = 1, f = 105) => { stoss(260, 3, .13, 1.7 * l, wann); toene(f, .17, .5 * l, wann, 'sine', f * .7); };
  const dreimal = (l, f) => [0, .42, .84].forEach((t) => poch(t, l, f));
  const glocke = (wann) => [[212, 5, .22], [424, 3.6, .16], [508, 2.8, .13], [636, 2.2, .1], [851, 1.4, .08], [1130, .8, .05]].forEach(([f, d, l]) => toene(f, d, l, wann));
  const pfiff = () => { const { o } = toene(2050, 1.5, .11, 0, 'sine', null, .03); const m = c.createOscillator(), g = c.createGain(); m.frequency.value = 24; g.gain.value = 90; m.connect(g); g.connect(o.frequency); m.start(); m.stop(c.currentTime + 1.6); toene(2050, 1.2, .02, .5); };
  const EREIGNIS = {
    klopf: () => dreimal(.34), antwort: () => { dreimal(.6, 150); [1.9, 2.32, 2.74].forEach((t) => poch(t, .4)); }, stille: () => { still = c.currentTime + 14; boe = welle = 0; takt(); },
    pfiff, glocke1: () => glocke(0), glocke2: () => { glocke(0); glocke(1.5); }, glocke3: () => { glocke(0); glocke(1.5); glocke(3); }, fern: () => [0, 2.2].forEach((t) => { toene(147, 1.7, .07, t + 1.2, 'triangle', null, .2); toene(220, 1.7, .03, t + 1.2, 'sine', null, .2); }), nichts: () => {},
  };
  function stelle() { if (c) { boe = welle = 0; } }
  return {
    start, get an() { return an; },
    schalte(x) { an = x; if (!an && c) { clearInterval(uhr); c.close(); c = null; } else if (an) start(); },
    ort(o, of) { const neu = o !== ort; ort = LAGE[o] ? o : 'wind'; ofen = of; if (neu) stelle(); },
    spiele(n) { if (c && an && EREIGNIS[n]) EREIGNIS[n](); },
    vorhang(x) { zu = x; stelle(); if (c) { takt(); aus.gain.cancelScheduledValues(c.currentTime); aus.gain.setTargetAtTime(.8, c.currentTime, x ? .01 : 1); } },   // im Vorspann schweigt das Wetter
    leiser(x) { if (c) nach(aus.gain, x, .02); },
    // Der Vorspann hat als Einziges ein paar Töne, danach nie wieder
    piep(f, d, l, w) { if (c && an) toene(f, d, l, w, 'square'); },
    get bereit() { return !!c; }, schliesse() { if (c) c.suspend(); }, wach() { if (c && an) c.resume(); },
  };
})();
