import { useSyncExternalStore } from 'react';

const subscribers = new Set();
let preference = 'auto';
let initialized = false;

function readPreference() {
  if (typeof window === 'undefined') return 'auto';
  try {
    const saved = window.localStorage.getItem('parthiv-os-device-view');
    return ['auto', 'macbook', 'iphone'].includes(saved) ? saved : 'auto';
  } catch { return 'auto'; }
}
function pointerKind() {
  if (typeof window === 'undefined') return 'fine';
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches ? 'fine' : 'coarse';
}
function detectedMode() {
  if (typeof window === 'undefined') return 'macbook';
  const coarse = pointerKind() === 'coarse';
  const compact = window.matchMedia('(max-width: 760px)').matches;
  return coarse && compact ? 'iphone' : 'macbook';
}
function snapshot() {
  if (!initialized) { preference = readPreference(); initialized = true; }
  const mode = preference === 'auto' ? detectedMode() : preference;
  return mode + '|' + pointerKind();
}
function emit() { subscribers.forEach(listener => listener()); }
function subscribe(listener) {
  subscribers.add(listener);
  if (typeof window === 'undefined') return () => subscribers.delete(listener);
  const queries = [
    window.matchMedia('(hover: hover) and (pointer: fine)'),
    window.matchMedia('(pointer: coarse)'),
    window.matchMedia('(max-width: 760px)')
  ];
  queries.forEach(query => query.addEventListener?.('change', emit));
  window.addEventListener('storage', emit);
  return () => {
    subscribers.delete(listener);
    queries.forEach(query => query.removeEventListener?.('change', emit));
    window.removeEventListener('storage', emit);
  };
}
export function setDeviceMode(mode) {
  if (!['auto', 'macbook', 'iphone'].includes(mode)) return;
  preference = mode;
  initialized = true;
  try { window.localStorage.setItem('parthiv-os-device-view', mode); } catch {}
  emit();
}
export function useDeviceMode() {
  const value = useSyncExternalStore(subscribe, snapshot, () => 'macbook|fine');
  const [mode, pointer] = value.split('|');
  return { mode, pointer, setMode: setDeviceMode };
}
