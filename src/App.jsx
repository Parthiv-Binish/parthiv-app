import { useEffect, useRef, useState } from 'react';

const SCENE_IMAGE =
  'https://images.pexels.com/photos/30865511/pexels-photo-30865511.jpeg?cs=srgb&dl=pexels-rhys-abel-2233101-30865511.jpg&fm=jpg';

export default function App() {
  const [phase, setPhase] = useState('loading');
  const [progress, setProgress] = useState(0);
  const [assetReady, setAssetReady] = useState(false);
  const [run, setRun] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const startedAt = useRef(0);

  useEffect(() => {
    let active = true;
    const image = new Image();
    image.onload = () => active && setAssetReady(true);
    image.onerror = () => active && setAssetReady(true);
    image.src = SCENE_IMAGE;

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => active && setAssetReady((ready) => ready || image.complete));
    }

    return () => {
      active = false;
      image.onload = null;
      image.onerror = null;
    };
  }, []);

  useEffect(() => {
    if (phase !== 'loading') return undefined;

    let frame = 0;
    let finishTimer;
    let lastProgress = -1;
    startedAt.current = performance.now();

    const tick = (now) => {
      const elapsed = now - startedAt.current;
      const next = Math.min(94, Math.floor((elapsed / 5200) * 94));

      if (next !== lastProgress) {
        lastProgress = next;
        setProgress(next);
      }

      if (elapsed >= 5200 && assetReady) {
        setProgress(100);
        finishTimer = window.setTimeout(() => setPhase('ready'), 560);
        return;
      }

      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(finishTimer);
    };
  }, [phase, assetReady, run]);

  const handlePointerMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 2,
      y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 2,
    });
  };

  const skipIntro = () => {
    setProgress(100);
    setPhase('ready');
  };

  const replayIntro = () => {
    setProgress(0);
    setPhase('loading');
    setRun((value) => value + 1);
  };

  return (
    <main
      className={`experience experience--${phase}`}
      onPointerMove={handlePointerMove}
      style={{
        '--pointer-x': `${pointer.x * 9}px`,
        '--pointer-y': `${pointer.y * 6}px`,
      }}
    >
      <div className="scene-image" aria-hidden="true">
        <img src={SCENE_IMAGE} alt="" fetchPriority="high" />
      </div>
      <div className="scene-wash" aria-hidden="true" />
      <div className="scene-grain" aria-hidden="true" />
      <div className="scene-frame" aria-hidden="true" />

      <header className="topline">
        <a className="brand-lockup" href="#top" aria-label="Parthiv home">
          <span className="brand-mark">P<span>.</span></span>
          <span className="brand-name">PARTHIV<span>.APP</span></span>
        </a>
        <div className="topline-center">INDEPENDENT DIGITAL IDENTITY</div>
        <div className="scene-code"><span className="live-dot" /> SCENE 001 <i>/</i> THE ARRIVAL</div>
      </header>

      <div className="side-note side-note--left" aria-hidden="true">
        <span>AN ORIGINAL DIGITAL EXPERIENCE</span>
        <span className="side-note-line" />
        <span>BUILD / 001 · INDIA</span>
      </div>

      <div className="poster-figure" aria-hidden="true">
        <svg viewBox="0 0 420 640" role="presentation">
          <defs>
            <linearGradient id="figureWarm" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#f3c08b" />
              <stop offset=".48" stopColor="#d77e53" />
              <stop offset="1" stopColor="#6c3930" />
            </linearGradient>
            <linearGradient id="figureShade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#211817" stopOpacity=".2" />
              <stop offset="1" stopColor="#100d0c" stopOpacity=".95" />
            </linearGradient>
          </defs>
          <path d="M209 24c-83 0-139 63-139 151 0 70 31 119 81 143-66 33-105 94-119 181L8 640h404l-24-141c-14-87-53-148-119-181 50-24 81-73 81-143 0-88-56-151-141-151Z" fill="url(#figureShade)" />
          <path d="M209 42c-48 0-82 39-82 94 0 50 29 91 82 111 53-20 82-61 82-111 0-55-34-94-82-94Z" fill="url(#figureWarm)" />
          <path d="M128 122c10-59 41-91 88-91 51 0 80 33 88 94-23-23-52-35-87-35-34 0-64 11-89 32Z" fill="#241918" />
          <path d="M154 235c17 22 36 34 55 34s38-12 55-34l22 37c-16 33-41 51-77 51s-61-18-77-51l22-37Z" fill="#b9684b" />
          <path d="M117 292c28 24 59 37 92 37s64-13 92-37c55 32 89 89 103 171l16 177H-1l16-177c14-82 48-139 102-171Z" fill="url(#figureWarm)" />
          <path d="M209 331c-34 0-63-13-87-39l-26 22c18 52 55 83 113 94 58-11 95-42 113-94l-26-22c-24 26-53 39-87 39Z" fill="#2a1d1a" opacity=".78" />
          <path d="M210 407v233M115 364l-34 276M305 364l34 276" stroke="#f7d1a4" strokeOpacity=".36" strokeWidth="2" />
          <path d="M34 565c79-32 138-42 176-29 39-13 98-3 176 29" fill="none" stroke="#f7d1a4" strokeOpacity=".28" strokeWidth="2" />
          <path d="M154 183c17 12 35 18 55 18s38-6 55-18" fill="none" stroke="#4a2823" strokeOpacity=".65" strokeWidth="5" />
          <path d="M184 220h50" stroke="#f4c391" strokeOpacity=".65" strokeWidth="2" />
        </svg>
      </div>

      <section className="hero-copy" id="top" aria-live="polite">
        <div className="eyebrow">
          <span className="eyebrow-rule" />
          <span>{phase === 'loading' ? 'A NEW SESSION BEGINS' : 'SESSION INITIALIZED'}</span>
        </div>
        <div className="title-stack">
          <span className="title-kicker">THE WORLD IS YOURS TO EXPLORE</span>
          <h1>PARTHIV<span className="title-period">.</span></h1>
          <div className="title-outline" aria-hidden="true">PARTHIV</div>
        </div>
        <div className="hero-meta">
          <span>DEVELOPER</span><b>✳</b><span>BUILDER</span><b>✳</b><span>CREATOR</span>
        </div>
      </section>

      <aside className="art-direction" aria-hidden="true">
        <div className="art-index">01 <span>— 05</span></div>
        <div className="art-stamp">
          <span className="stamp-top">FIELD NOTES</span>
          <span className="stamp-main">NEW<br />PERSPECTIVE</span>
          <span className="stamp-bottom">EST. MMXXVI · INDIA</span>
        </div>
        <div className="art-caption">A PERSONAL WORLD<br />IN MOTION.</div>
      </aside>

      <footer className="loading-footer">
        <div className="loading-message">
          <span className="loading-orbit"><i /></span>
          <div>
            <span className="loading-label">{phase === 'loading' ? 'PREPARING THE WORLD' : 'EXPERIENCE READY'}</span>
            <span className="loading-sub">{phase === 'loading' ? 'COMPOSING SCENE · ESTABLISHING CONNECTION' : 'ALL SYSTEMS NOMINAL · WELCOME IN'}</span>
          </div>
        </div>

        <div className="progress-cluster">
          <div className="progress-topline">
            <span>{phase === 'loading' ? 'LOADING EXPERIENCE' : 'INITIALIZATION COMPLETE'}</span>
            <strong>{String(progress).padStart(2, '0')}<small>%</small></strong>
          </div>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
          {phase === 'loading' ? (
            <button className="skip-button" onClick={skipIntro}>SKIP INTRO <span>↗</span></button>
          ) : (
            <button className="skip-button replay-button" onClick={replayIntro}>REPLAY OPENING <span>↻</span></button>
          )}
        </div>
      </footer>

      <div className="corner-coordinate corner-coordinate--left">P / 001</div>
      <div className="corner-coordinate corner-coordinate--right">SOUND DESIGN <span>—</span> OFF</div>
      <div className="transition-flash" aria-hidden="true" />
    </main>
  );
}
