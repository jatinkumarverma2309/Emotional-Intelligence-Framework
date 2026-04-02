/**
 * Dynamic import of canvas-confetti for code splitting
 * Confetti is only loaded when actually needed (on results screen)
 */

let confettiModule = null

async function getConfetti() {
  if (!confettiModule) {
    confettiModule = (await import('canvas-confetti')).default
  }
  return confettiModule
}

const colors = ['#ff6b9d', '#805ad5', '#54e6af', '#ffd60a', '#ff9f43']

/**
 * Trigger celebration confetti effect
 */
export async function triggerCelebration() {
  const confetti = await getConfetti()
  const duration = 3000
  const end = Date.now() + duration

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors,
    })
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors,
    })

    if (Date.now() < end) {
      requestAnimationFrame(frame)
    }
  }

  frame()
}

/**
 * Trigger a burst of confetti from a specific point
 */
export async function triggerBurst(x = 0.5, y = 0.5) {
  const confetti = await getConfetti()
  
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { x, y },
    colors,
  })
}

/**
 * Trigger fireworks effect
 */
export async function triggerFireworks() {
  const confetti = await getConfetti()
  const duration = 5000
  const animationEnd = Date.now() + duration
  const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 }

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min
  }

  const interval = setInterval(() => {
    const timeLeft = animationEnd - Date.now()

    if (timeLeft <= 0) {
      return clearInterval(interval)
    }

    const particleCount = 50 * (timeLeft / duration)

    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      colors,
    })
    confetti({
      ...defaults,
      particleCount,
      origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      colors,
    })
  }, 250)
}

/**
 * Trigger star shower effect
 */
export async function triggerStarShower() {
  const confetti = await getConfetti()
  const defaults = {
    spread: 360,
    ticks: 100,
    gravity: 0,
    decay: 0.94,
    startVelocity: 30,
    shapes: ['star'],
    colors,
  }

  function shoot() {
    confetti({
      ...defaults,
      particleCount: 40,
      scalar: 1.2,
      shapes: ['star'],
    })

    confetti({
      ...defaults,
      particleCount: 10,
      scalar: 0.75,
      shapes: ['circle'],
    })
  }

  setTimeout(shoot, 0)
  setTimeout(shoot, 100)
  setTimeout(shoot, 200)
}
