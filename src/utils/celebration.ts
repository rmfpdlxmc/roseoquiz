import confetti from 'canvas-confetti';

/**
 * Triggers a vibrant multi-burst fireworks effect when revealing an answer.
 */
export function launchAnswerFireworks(): void {
  const colors = ['#ff3e6c', '#ffd700', '#00e5ff', '#7c4dff', '#00e676', '#ff9100'];

  confetti({
    particleCount: 70,
    spread: 85,
    origin: { y: 0.62 },
    colors,
    startVelocity: 42,
    gravity: 0.9,
    ticks: 180,
  });

  setTimeout(() => {
    confetti({
      particleCount: 45,
      angle: 60,
      spread: 60,
      origin: { x: 0.15, y: 0.65 },
      colors,
      startVelocity: 38,
    });
    confetti({
      particleCount: 45,
      angle: 120,
      spread: 60,
      origin: { x: 0.85, y: 0.65 },
      colors,
      startVelocity: 38,
    });
  }, 160);
}

/**
 * Triggers a grand finale fireworks show when all 20 questions are completed.
 * Returns a cleanup function to stop the interval if the user leaves early.
 */
export function launchGrandFinaleFireworks(): () => void {
  const colors = ['#ff3e6c', '#ffd700', '#00e5ff', '#7c4dff', '#00e676', '#ff9100', '#ffffff'];
  const duration = 4500;
  const end = Date.now() + duration;

  const fire = () => {
    confetti({
      particleCount: 55,
      angle: 60,
      spread: 75,
      origin: { x: Math.random() * 0.35 + 0.05, y: Math.random() * 0.4 + 0.3 },
      colors,
      startVelocity: 45,
      ticks: 220,
    });
    confetti({
      particleCount: 55,
      angle: 120,
      spread: 75,
      origin: { x: Math.random() * 0.35 + 0.6, y: Math.random() * 0.4 + 0.3 },
      colors,
      startVelocity: 45,
      ticks: 220,
    });
  };

  fire();
  const interval = window.setInterval(() => {
    if (Date.now() > end) {
      window.clearInterval(interval);
      return;
    }
    fire();
  }, 550);

  return () => window.clearInterval(interval);
}

/**
 * Plays a cheerful synthesized fanfare using Web Audio API (no external audio file needed).
 */
export function playFanfareSound(): void {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // C5 - E5 - G5 - C6 triumphant fanfare notes
    const notes = [
      { freq: 523.25, start: 0, duration: 0.14 },
      { freq: 659.25, start: 0.14, duration: 0.14 },
      { freq: 783.99, start: 0.28, duration: 0.14 },
      { freq: 1046.5, start: 0.44, duration: 0.55 },
      // Harmony chord at the end
      { freq: 523.25, start: 0.44, duration: 0.55 },
      { freq: 659.25, start: 0.44, duration: 0.55 },
    ];

    notes.forEach(({ freq, start, duration }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + start);

      gain.gain.setValueAtTime(0.001, now + start);
      gain.gain.exponentialRampToValueAtTime(0.18, now + start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now + start);
      osc.stop(now + start + duration + 0.05);
    });
  } catch {
    // Ignore audio errors if blocked by browser autoplay policy
  }
}
