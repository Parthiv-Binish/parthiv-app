let audioContext;

const tones = {
  open: [[560, 0], [760, .045]],
  close: [[720, 0], [480, .055]],
  notification: [[740, 0], [990, .11]],
  trash: [[420, 0], [260, .08]],
  click: [[920, 0]]
};

/* Synthesized tones only. Call from a user gesture; the app never autoplays. */
export async function playSystemSound(name = 'click', options = {}) {
  const { enabled = false, volume = 60 } = options;
  if (!enabled || volume <= 0 || typeof window === 'undefined') return false;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return false;
  try {
    audioContext ||= new AudioContextClass();
    if (audioContext.state === 'suspended') await audioContext.resume();
    const now = audioContext.currentTime;
    const master = Math.max(0, Math.min(1, volume / 100)) * .075;
    (tones[name] || tones.click).forEach(([frequency, offset], index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(frequency, now + offset);
      gain.gain.setValueAtTime(.0001, now + offset);
      gain.gain.exponentialRampToValueAtTime(master / (index ? 1.6 : 1), now + offset + .012);
      gain.gain.exponentialRampToValueAtTime(.0001, now + offset + .105);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now + offset);
      oscillator.stop(now + offset + .11);
    });
    return true;
  } catch {
    return false;
  }
}

export function stopSystemAudio() {
  if (audioContext && audioContext.state !== 'closed') return audioContext.suspend();
}
