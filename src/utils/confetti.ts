import confetti from 'canvas-confetti';

/**
 * Fires an epic, multi-cannon birthday confetti storm
 * with gold, rose, lavender, and champagne tones
 */
export function fireGrandBirthdayConfetti() {
  const duration = 3.5 * 1000;
  const animationEnd = Date.now() + duration;

  const defaults = {
    startVelocity: 35,
    spread: 360,
    ticks: 80,
    zIndex: 99999,
    colors: ['#f43f5e', '#ec4899', '#f59e0b', '#fbbf24', '#8b5cf6', '#38bdf8', '#ffffff'],
  };

  const interval: ReturnType<typeof setInterval> = setInterval(function () {
    const timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    const particleCount = 60 * (timeLeft / duration);

    // Left cannon
    confetti({
      ...defaults,
      particleCount,
      origin: { x: 0.15, y: 0.7 },
      angle: 60,
      spread: 75,
    });

    // Right cannon
    confetti({
      ...defaults,
      particleCount,
      origin: { x: 0.85, y: 0.7 },
      angle: 120,
      spread: 75,
    });

    // Center burst
    confetti({
      ...defaults,
      particleCount: Math.floor(particleCount * 0.7),
      origin: { x: 0.5, y: 0.5 },
      spread: 100,
    });
  }, 250);
}

/**
 * Quick burst for slicing the wrapping paper or opening an envelope
 */
export function firePaperTearParticles(xNorm: number = 0.5, yNorm: number = 0.5) {
  confetti({
    particleCount: 18,
    spread: 55,
    origin: { x: xNorm, y: yNorm },
    startVelocity: 18,
    ticks: 45,
    gravity: 1.2,
    colors: ['#fbbf24', '#fbcfe8', '#fed7aa', '#ffffff', '#e0e7ff'],
    shapes: ['square'],
    scalar: 0.6,
    zIndex: 9999,
  });
}

/**
 * Heart-shaped burst when opening love messages
 */
export function fireHeartBurst(xNorm: number = 0.5, yNorm: number = 0.5) {
  confetti({
    particleCount: 25,
    spread: 80,
    origin: { x: xNorm, y: yNorm },
    startVelocity: 22,
    ticks: 60,
    colors: ['#e11d48', '#f43f5e', '#fb7185', '#fda4af', '#fef08a'],
    scalar: 0.8,
    zIndex: 9999,
  });
}
