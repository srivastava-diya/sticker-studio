import { useRef, useState } from 'react';

// ASMR sounds, synthesised with Web Audio. The methods below are copied from the original
// component unchanged; they live on one engine object so `this.` still refers to the same state.
function createEngine() {
  return {
    state: { sound: true },

    ac() {
      if (this.state.sound === false) { return null; }
      try {
        if (!this.actx) {
          const C = window.AudioContext || window.webkitAudioContext;
          if (!C) { return null; }
          this.actx = new C();
          const sr = this.actx.sampleRate;
          const len = Math.floor(sr * 2);
          const buf = this.actx.createBuffer(1, len, sr);
          const d = buf.getChannelData(0);
          let tail = 0;
          for (let i = 0; i < len; i++) {
            if (Math.random() < 0.0016) { tail = (0.12 + Math.random() * 0.22) * (Math.random() < 0.5 ? -1 : 1); }
            d[i] = (Math.random() * 2 - 1) * 0.035 + tail;
            tail *= 0.94;
          }
          this.crackleBuf = buf;
          const nb = this.actx.createBuffer(1, Math.floor(sr * 0.4), sr);
          const nd = nb.getChannelData(0);
          for (let i = 0; i < nd.length; i++) { nd[i] = Math.random() * 2 - 1; }
          this.noiseBuf = nb;
        }
        if (this.actx.state === 'suspended') { this.actx.resume(); }
        return this.actx;
      } catch (err) { return null; }
    },

    grain(t, amp, f, q, len) {
      const c = this.actx;
      const src = c.createBufferSource();
      src.buffer = this.noiseBuf;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = f;
      bp.Q.value = q;
      const g = c.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(amp, t + 0.0015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      src.connect(bp); bp.connect(g); g.connect(this.sfxBus());
      src.start(t, Math.random() * 0.3);
      src.stop(t + len + 0.02);
    },

    sfxBus() {
      const c = this.actx;
      if (!this.bus) {
        const lp = c.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 5200;
        lp.Q.value = 0.4;
        const comp = c.createDynamicsCompressor();
        comp.threshold.value = -20;
        comp.ratio.value = 3;
        lp.connect(comp); comp.connect(c.destination);
        this.bus = lp;
      }
      return this.bus;
    },

    peelStart() {
      const c = this.ac();
      if (!c) { return; }
      this.peelStop();
      this.grainRate = 6;
      this.grainNext = c.currentTime;
      this.grainTimer = setInterval(() => {
        const cc = this.actx;
        if (!cc) { return; }
        const now = cc.currentTime;
        const until = now + 0.05;
        if (this.grainNext < now) { this.grainNext = now; }
        while (this.grainNext < until) {
          const r = this.grainRate;
          const t = this.grainNext;
          const lvl = Math.min(1, r / 90);
          this.grain(t, (0.05 + Math.random() * 0.07) * (0.5 + lvl * 0.7), 1500 + Math.random() * 2300, 3 + Math.random() * 4, 0.006 + Math.random() * 0.016);
          if (Math.random() < 0.35) { this.grain(t + 0.002, 0.03 + lvl * 0.04, 650 + Math.random() * 350, 2.5, 0.02 + Math.random() * 0.02); }
          this.grainNext += (-Math.log(1 - Math.random())) / Math.max(4, r);
        }
      }, 20);
    },

    peelLevel(x) {
      const v = Math.max(0, Math.min(1, x));
      this.grainRate = 6 + v * v * 130;
    },

    peelStop() {
      if (this.grainTimer) { clearInterval(this.grainTimer); this.grainTimer = null; }
    },
    popSound() {
      this.peelStop();
      const c = this.ac();
      if (!c) { return; }
      const t = c.currentTime;
      for (let i = 0; i < 9; i++) {
        const tt = t + i * 0.006 + Math.random() * 0.004;
        this.grain(tt, 0.09 + Math.random() * 0.06 - i * 0.007, 1700 + Math.random() * 2200, 4 + Math.random() * 3, 0.008 + Math.random() * 0.012);
      }
      this.grain(t + 0.05, 0.06, 520, 1.5, 0.07);
    },

    stickSound() {
      const c = this.ac();
      if (!c) { return; }
      const t = c.currentTime;
      this.grain(t, 0.22, 240, 0.9, 0.07);
      this.grain(t + 0.004, 0.08, 900, 1.2, 0.04);
      for (let i = 0; i < 5; i++) {
        const tt = t + 0.06 + i * 0.028 + Math.random() * 0.012;
        this.grain(tt, 0.025 + Math.random() * 0.02, 1300 + Math.random() * 1200, 3, 0.01 + Math.random() * 0.01);
      }
    },
  };
}

export default function useAsmr() {
  const [sound, setSound] = useState(true);
  const engine = useRef(null);
  if (!engine.current) { engine.current = createEngine(); }
  const e = engine.current;

  const toggleSound = () => {
    const on = e.state.sound === false;
    if (!on) { e.peelStop(); }
    e.state.sound = on;
    setSound(on);
    if (on) { e.stickSound(); }
  };

  return {
    sound,
    toggleSound,
    peelStart: () => e.peelStart(),
    peelLevel: (x) => e.peelLevel(x),
    peelStop: () => e.peelStop(),
    popSound: () => e.popSound(),
    stickSound: () => e.stickSound(),
  };
}
