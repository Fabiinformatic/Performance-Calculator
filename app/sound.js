// sound.js - shared small sound helper used by both takeoff and landing pages
function playCalculateSound() {
  // Try landing-specific sound first, then generic calc, then WebAudio beep.
  const candidates = ['./assets/sounds/calc.mp3', './assets/sounds/landing_calc.mp3'];
  // Try each candidate in sequence until one plays successfully
  (async function tryPlay() {
    for (const p of candidates) {
      try {
        const a = new Audio(p);
        // If loading fails the play promise may reject; await it and continue on error
        await a.play();
        return; // played successfully
      } catch (err) {
        // continue to next candidate
      }
    }
    // final fallback
    try { playBeep(); } catch(e){}
  })();
}
function playBeep() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(880, ctx.currentTime);
  g.gain.setValueAtTime(0.0001, ctx.currentTime);
  o.connect(g); g.connect(ctx.destination);
  o.start();
  g.gain.exponentialRampToValueAtTime(0.1, ctx.currentTime + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
  setTimeout(() => { try{ o.stop(); ctx.close(); } catch(e){} }, 220);
}
