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
        <span>17° 26' N&nbsp;&nbsp; 78° 33' E</span>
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
