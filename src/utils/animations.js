/**
 * Shared Framer Motion animation variants
 */

export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
}

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
}

export const slideInLeft = {
  initial: { opacity: 0, x: -50 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 50 },
}

export const slideInRight = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 },
}

// Card stack animations
export const cardStack = {
  // Current card (front)
  current: {
    scale: 1,
    y: 0,
    opacity: 1,
    rotateX: 0,
    zIndex: 30,
  },
  // Next card (behind)
  next: {
    scale: 0.95,
    y: 20,
    opacity: 0.7,
    rotateX: -5,
    zIndex: 20,
  },
  // Third card
  upcoming: {
    scale: 0.9,
    y: 40,
    opacity: 0.4,
    rotateX: -10,
    zIndex: 10,
  },
  // Hidden cards
  hidden: {
    scale: 0.85,
    y: 60,
    opacity: 0,
    rotateX: -15,
    zIndex: 0,
  },
  // Exiting card (slides out)
  exit: {
    x: -300,
    opacity: 0,
    rotateY: -20,
    scale: 0.9,
    zIndex: 40,
  },
}

// Staggered container
export const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
}

// Button hover
export const buttonHover = {
  scale: 1.02,
  transition: { type: 'spring', stiffness: 400, damping: 10 },
}

export const buttonTap = {
  scale: 0.98,
}

// Pulse animation for living elements
export const pulseGlow = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(255, 107, 157, 0.3)',
      '0 0 40px rgba(255, 107, 157, 0.5)',
      '0 0 20px rgba(255, 107, 157, 0.3)',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// Float animation
export const float = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// Transition presets
export const springTransition = {
  type: 'spring',
  stiffness: 300,
  damping: 25,
}

export const smoothTransition = {
  duration: 0.4,
  ease: [0.4, 0, 0.2, 1],
}

export const bounceTransition = {
  type: 'spring',
  stiffness: 400,
  damping: 15,
}
