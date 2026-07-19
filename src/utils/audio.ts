// Web Audio API synthesizer for cyberpunk sound effects

let audioCtx: AudioContext | null = null;

const getAudioContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioCtx;
};

export const playSound = (soundType: 'hover' | 'click' | 'success' | 'terminal') => {
  const isAudioEnabled = localStorage.getItem('cyber_audio') === 'true';
  if (!isAudioEnabled) return;

  const ctx = getAudioContext();
  if (!ctx) return;

  // Resume context if suspended (browser security autoplays rules)
  if (ctx.state === 'suspended') {
    ctx.resume();
  }

  try {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;

    if (soundType === 'hover') {
      // Subtle, high-pitched digital blip
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(1500, now + 0.05);
      
      gain.gain.setValueAtTime(0.015, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (soundType === 'click') {
      // Futuristic mechanical latch/neon trigger click
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.setValueAtTime(120, now + 0.02);
      
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.setValueAtTime(0.02, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
      
      osc.start(now);
      osc.stop(now + 0.1);
    } else if (soundType === 'success') {
      // Success chime (arpeggio)
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
      osc.frequency.setValueAtTime(1046.50, now + 0.24); // C6

      gain.gain.setValueAtTime(0.03, now);
      gain.gain.linearRampToValueAtTime(0.03, now + 0.24);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);

      osc.start(now);
      osc.stop(now + 0.4);
    } else if (soundType === 'terminal') {
      // Retro computer key stroke sound
      osc.type = 'sine';
      osc.frequency.setValueAtTime(Math.random() * 200 + 400, now);
      
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
      
      osc.start(now);
      osc.stop(now + 0.03);
    }
  } catch (err) {
    console.warn('Audio feedback failed to play:', err);
  }
};
