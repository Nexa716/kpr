/**
 * Rhythm of the entrance animation. Elements that share a parent (cards, photos,
 * buttons) appear one after another; this sets how long each one waits.
 *
 * @param {number} index  position among its animated siblings, starting at 0
 * @returns {number} delay in seconds
 */
export function revealDelay(index) {
  // Phones get a tighter rhythm: content is stacked, so long waits are more noticeable.
  const step = window.innerWidth < 768 ? 0.05 : 0.08;
  // Cap at the 6th item so the end of a long group never feels stuck.
  return Math.min(index, 5) * step;
}
