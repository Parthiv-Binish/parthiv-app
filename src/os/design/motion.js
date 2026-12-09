export const springPresets = Object.freeze({
  standard: { duration: 350, easing: 'cubic-bezier(.2,.75,.25,1)' },
  snappy: { duration: 250, easing: 'cubic-bezier(.2,.85,.25,1)' },
  bouncy: { duration: 500, easing: 'cubic-bezier(.22,1.15,.36,1)' }
});

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export function animateElement(element, keyframes, preset = 'standard') {
  if (!element?.animate) return null;
  const timing = springPresets[preset] || springPresets.standard;
  return element.animate(keyframes, {
    duration: prefersReducedMotion() ? 1 : timing.duration,
    easing: prefersReducedMotion() ? 'linear' : timing.easing,
    fill: 'both'
  });
}

export function animateSharedElement(source, destination, preset = 'standard') {
  if (!source?.getBoundingClientRect || !destination?.getBoundingClientRect) return null;
  const from = source.getBoundingClientRect();
  const to = destination.getBoundingClientRect();
  const dx = from.left - to.left;
  const dy = from.top - to.top;
  const sx = from.width / Math.max(to.width, 1);
  const sy = from.height / Math.max(to.height, 1);
  return animateElement(destination, [
    { transformOrigin: 'top left', transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')', opacity: .72 },
    { transformOrigin: 'top left', transform: 'none', opacity: 1 }
  ], preset);
}

export function triggerHaptic(pattern = 8) {
  if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function' || prefersReducedMotion()) return false;
  try { return navigator.vibrate(pattern); } catch { return false; }
}
