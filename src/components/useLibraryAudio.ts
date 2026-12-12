import { useEffect, useRef, useState } from 'react';

// Local synthesis: no audio downloads, speech services, or autoplay.
function createLibraryAudio() {
  const context = new AudioContext();
  const master = context.createGain();
  master.gain.value = 0.38;
  master.connect(context.destination);
  const noise = context.createBuffer(1, context.sampleRate * 4, context.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const room = context.createBufferSource();
  room.buffer = noise;
  room.loop = true;
  const roomFilter = context.createBiquadFilter();
  roomFilter.type = 'lowpass';
  roomFilter.frequency.value = 260;
  const roomGain = context.createGain();
  roomGain.gain.value = 0.025;
  room.connect(roomFilter).connect(roomGain).connect(master);
  room.start();
  let timer = 0;
  let disposed = false;
  let lastRustle = 0;

  function burst(whisper: boolean) {
    if (disposed || context.state !== 'running' || document.hidden) return;
    const now = context.currentTime;
    const duration = whisper ? 2.8 : 0.65;
    const source = context.createBufferSource();
    source.buffer = noise;
    const filter = context.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(whisper ? 850 : 2900, now);
    filter.frequency.linearRampToValueAtTime(whisper ? 1450 : 1700, now + duration);
    filter.Q.value = whisper ? 0.8 : 0.65;
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0, now);
    if (whisper) {
      // Airy, irregular syllables evoke distant whispers without intelligible speech.
      for (let i = 1; i <= 8; i++) {
        envelope.gain.linearRampToValueAtTime(i % 2 ? 0.022 : 0.004, now + i * 0.28);
      }
    } else {
      envelope.gain.linearRampToValueAtTime(0.12, now + 0.06);
      envelope.gain.linearRampToValueAtTime(0.025, now + 0.19);
      envelope.gain.linearRampToValueAtTime(0.07, now + 0.28);
    }
    envelope.gain.linearRampToValueAtTime(0, now + duration);
    const pan = context.createStereoPanner();
    pan.pan.value = (Math.random() - 0.5) * (whisper ? 1.5 : 0.7);
    source.connect(filter).connect(envelope).connect(pan).connect(master);
    source.onended = () => { source.disconnect(); filter.disconnect(); envelope.disconnect(); pan.disconnect(); };
    source.start(now, Math.random() * 0.7, duration);
  }

  function rustle() {
    if (performance.now() - lastRustle < 900) return;
    lastRustle = performance.now();
    burst(false);
  }
  function schedule() {
    timer = window.setTimeout(() => {
      if (disposed) return;
      burst(Math.random() > 0.45);
      schedule();
    }, 4000 + Math.random() * 5000);
  }
  const click = (event: PointerEvent) => {
    if ((event.target as HTMLElement).closest('button, a, nav')) return;
    rustle();
  };
  const move = (event: PointerEvent) => {
    if (Math.hypot(event.movementX, event.movementY) > 22) rustle();
  };
  const visibility = () => {
    if (document.hidden) void context.suspend().catch(() => {});
    else if (!disposed) void context.resume().catch(() => {});
  };
  window.addEventListener('pointerdown', click);
  window.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('visibilitychange', visibility);
  schedule();
  return {
    async start() { await context.resume(); rustle(); },
    dispose() {
      disposed = true;
      clearTimeout(timer);
      window.removeEventListener('pointerdown', click);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', visibility);
      room.stop();
      void context.close().catch(() => {});
    },
  };
}

export function useLibraryAudio() {
  const audio = useRef<ReturnType<typeof createLibraryAudio> | null>(null);
  const pending = useRef(false);
  const mounted = useRef(true);
  const [soundOn, setSoundOn] = useState(false);
  const [audioError, setAudioError] = useState('');
  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; audio.current?.dispose(); audio.current = null; };
  }, []);
  async function toggleSound() {
    if (pending.current) return;
    if (audio.current) {
      audio.current.dispose(); audio.current = null; setSoundOn(false); return;
    }
    pending.current = true;
    setAudioError('');
    try {
      audio.current = createLibraryAudio();
      await audio.current.start();
      if (mounted.current) setSoundOn(true);
    } catch {
      audio.current?.dispose(); audio.current = null;
      if (mounted.current) setAudioError('Audio could not start. Tap to try again.');
    } finally { pending.current = false; }
  }
  return { soundOn, toggleSound, audioError };
}
