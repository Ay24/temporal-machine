/**
 * Sound Engine
 * Web Audio API based SFX for knob ticks, rewind, static.
 */

let audioCtx = null;

function getCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playTone({ frequency = 440, type = 'sine', duration = 0.05, gain = 0.15, detune = 0 }) {
  try {
    const ctx = getCtx();
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    osc.type = type;
    osc.frequency.value = frequency;
    osc.detune.value = detune;
    gainNode.gain.setValueAtTime(gain, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch (_) {}
}

function playNoise({ duration = 0.1, gain = 0.08 }) {
  try {
    const ctx = getCtx();
    const bufSize = ctx.sampleRate * duration;
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const gainNode = ctx.createGain();
    src.connect(gainNode);
    gainNode.connect(ctx.destination);
    gainNode.gain.setValueAtTime(gain, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    src.start();
    src.stop(ctx.currentTime + duration);
  } catch (_) {}
}

let lastTickTime = 0;

export const soundEngine = {
  /** Click on each year tick */
  playTick(era) {
    const now = Date.now();
    if (now - lastTickTime < 60) return; // debounce
    lastTickTime = now;

    switch (era?.id) {
      case 'analog':
        playTone({ frequency: 280, type: 'triangle', duration: 0.08, gain: 0.12 });
        break;
      case 'psychedelic':
        playTone({ frequency: 660, type: 'sine', duration: 0.06, gain: 0.1, detune: 200 });
        break;
      case 'crt':
        playNoise({ duration: 0.04, gain: 0.06 });
        playTone({ frequency: 800, type: 'square', duration: 0.04, gain: 0.08 });
        break;
      case 'skeuomorphic':
        playTone({ frequency: 400, type: 'sine', duration: 0.07, gain: 0.1 });
        break;
      case 'flat':
        playTone({ frequency: 520, type: 'sine', duration: 0.05, gain: 0.08 });
        break;
      case 'minimalist':
        playTone({ frequency: 600, type: 'sine', duration: 0.06, gain: 0.07 });
        break;
      case 'glass':
        playTone({ frequency: 880, type: 'sine', duration: 0.08, gain: 0.06 });
        break;
      default:
        playTone({ frequency: 440, type: 'sine', duration: 0.05, gain: 0.1 });
    }
  },

  /** VHS rewind sound */
  playRewind() {
    playNoise({ duration: 0.35, gain: 0.12 });
    playTone({ frequency: 120, type: 'sawtooth', duration: 0.35, gain: 0.08 });
  },

  /** Decade glitch */
  playGlitch() {
    playNoise({ duration: 0.15, gain: 0.15 });
    setTimeout(() => playNoise({ duration: 0.1, gain: 0.1 }), 80);
    setTimeout(() => playTone({ frequency: 1000, type: 'square', duration: 0.08, gain: 0.06 }), 160);
  },

  /** Film burn */
  playFilmBurn() {
    playNoise({ duration: 0.5, gain: 0.08 });
  },

  /** CRT click */
  playCRT() {
    playNoise({ duration: 0.06, gain: 0.1 });
    playTone({ frequency: 300, type: 'square', duration: 0.06, gain: 0.07 });
  },

  /** Resume AudioContext on user gesture */
  resume() {
    try { getCtx().resume(); } catch (_) {}
  },
};
