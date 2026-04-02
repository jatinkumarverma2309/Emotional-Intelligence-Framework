/**
 * Fisher-Yates (Knuth) shuffle algorithm
 * Returns a new shuffled array without mutating the original
 */
export function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

/**
 * Get a random subset of items from an array
 */
export function getRandomSubset(array, count) {
  const shuffled = shuffleArray(array)
  return shuffled.slice(0, Math.min(count, shuffled.length))
}
